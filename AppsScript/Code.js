// Drive requires every chunk except the last to be a multiple of 256 KB.
var CHUNK_SIZE = 32 * 256 * 1024;
var SINGLE_FETCH_LIMIT = 50 * 1024 * 1024;
var DRIVE_UPLOAD_PREFIX = "https://www.googleapis.com/upload/drive/";
var DRIVE_UPLOAD_URL =
  "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,size,webViewLink";
var FILE_EXTENSION_PATTERN =
  /\.(jpg|jpeg|png|gif|pdf|mp4|mp3|zip|doc|docx|xls|xlsx|ppt|pptx|txt)$/i;
var NO_RANGE_TOO_LARGE_ERROR =
  "This file is larger than 50 MB and the source server does not support partial downloads, so it cannot be transferred.";
var SESSION_EXPIRED_ERROR =
  "The upload session has expired. Please start the download again.";
var SOURCE_CHANGED_ERROR =
  "The source file changed during the transfer. Please start the download again.";
var DRIVE_INCOMPLETE_ERROR =
  "Google Drive did not finish storing the file. Please try again.";

function doGet() {
  return HtmlService.createHtmlOutputFromFile("Sidebar")
    .setTitle("URL to Drive Downloader")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function getPickerConfig() {
  var properties = PropertiesService.getScriptProperties();
  var apiKey = properties.getProperty("PICKER_API_KEY");
  var appId = properties.getProperty("PICKER_APP_ID");
  if (!apiKey || !appId) {
    return { enabled: false };
  }
  return {
    enabled: true,
    apiKey: apiKey,
    appId: appId,
    oauthToken: ScriptApp.getOAuthToken(),
  };
}

/**
 * Returns either a finished file (small files from servers without Range
 * support) or an open upload session the client drives with uploadChunk.
 */
function startUpload(url, fileName, folderId) {
  try {
    if (!url || url.trim() === "") {
      return { success: false, error: "Please provide a valid URL" };
    }
    url = url.trim();
    if (!isHttpUrl_(url)) {
      return {
        success: false,
        error: "Only http and https URLs are supported",
      };
    }

    var probe = fetchSource_(url, "bytes=0-0");
    var totalSize =
      probe.getResponseCode() === 206
        ? parseContentRangeTotal_(getHeader_(probe, "Content-Range"))
        : null;
    if (totalSize === null) {
      return uploadWithoutRanges_(url, fileName, folderId, probe);
    }

    var contentType = probe.getBlob().getContentType() || "";
    var htmlError = checkNotWebpage_(url, contentType);
    if (htmlError) {
      return htmlError;
    }

    var name = deriveFileName_(url, fileName, probe, contentType);
    var mimeType = contentType || "application/octet-stream";
    var sessionUri = createUploadSession_(name, folderId, mimeType, totalSize);
    return {
      success: true,
      done: false,
      sessionUri: sessionUri,
      totalSize: totalSize,
      chunkSize: CHUNK_SIZE,
      nextOffset: 0,
      validator: getSourceValidator_(probe),
    };
  } catch (error) {
    return {
      success: false,
      error: "Error downloading file: " + error.toString(),
    };
  }
}

/**
 * validator is the {etag, lastModified} object startUpload returned. A
 * result with fatal: true must not be retried.
 */
function uploadChunk(url, sessionUri, start, totalSize, validator) {
  try {
    var inputError = checkChunkInputs_(
      url,
      sessionUri,
      start,
      totalSize,
      validator
    );
    if (inputError) {
      return inputError;
    }

    var end = Math.min(start + CHUNK_SIZE, totalSize) - 1;
    var expectedLength = end - start + 1;
    var source = fetchSource_(url, "bytes=" + start + "-" + end);
    var code = source.getResponseCode();
    if (code === 416) {
      return sourceChanged_();
    }
    var contentRange = getHeader_(source, "Content-Range");
    var rangeTotal = parseContentRangeTotal_(contentRange);
    if (
      code === 206 &&
      ((rangeTotal !== null && rangeTotal !== totalSize) ||
        hasSourceChanged_(validator, source))
    ) {
      return sourceChanged_();
    }
    var bytes = source.getContent();
    var rangeStart = parseContentRangeStart_(contentRange);
    if (
      code !== 206 ||
      rangeStart !== start ||
      rangeTotal !== totalSize ||
      bytes.length !== expectedLength
    ) {
      return {
        success: false,
        error:
          "The source server returned an unexpected response for part of the file (HTTP " +
          code +
          ").",
      };
    }

    var response = UrlFetchApp.fetch(sessionUri, {
      method: "put",
      muteHttpExceptions: true,
      contentType: "application/octet-stream",
      headers: {
        Authorization: "Bearer " + ScriptApp.getOAuthToken(),
        "Content-Range": "bytes " + start + "-" + end + "/" + totalSize,
      },
      payload: bytes,
    });
    return interpretSessionResponse_(response, totalSize);
  } catch (error) {
    return {
      success: false,
      error: "Error uploading file: " + error.toString(),
    };
  }
}

function getUploadStatus(sessionUri, totalSize) {
  try {
    if (!isDriveSessionUri_(sessionUri)) {
      return { success: false, error: "Invalid upload session" };
    }
    var response = UrlFetchApp.fetch(sessionUri, {
      method: "put",
      muteHttpExceptions: true,
      headers: {
        Authorization: "Bearer " + ScriptApp.getOAuthToken(),
        "Content-Range": "bytes */" + totalSize,
      },
      payload: "",
    });
    return interpretSessionResponse_(response, totalSize);
  } catch (error) {
    return {
      success: false,
      error: "Error checking upload status: " + error.toString(),
    };
  }
}

function uploadWithoutRanges_(url, fileName, folderId, probe) {
  var response = probe.getResponseCode() === 200 ? probe : fetchSource_(url);
  if (response.getResponseCode() >= 400) {
    return {
      success: false,
      error:
        "Failed to fetch content. HTTP status: " + response.getResponseCode(),
    };
  }

  var declaredLength = Number(getHeader_(response, "Content-Length"));
  var bytes = response.getContent();
  if (
    declaredLength > SINGLE_FETCH_LIMIT ||
    (bytes.length >= SINGLE_FETCH_LIMIT && declaredLength !== bytes.length) ||
    (declaredLength > 0 && bytes.length < declaredLength)
  ) {
    return { success: false, error: NO_RANGE_TOO_LARGE_ERROR };
  }

  var contentType = response.getBlob().getContentType() || "";
  var htmlError = checkNotWebpage_(url, contentType);
  if (htmlError) {
    return htmlError;
  }

  var name = deriveFileName_(url, fileName, response, contentType);
  var mimeType = contentType || "application/octet-stream";
  var sessionUri = createUploadSession_(name, folderId, mimeType, bytes.length);
  var headers = { Authorization: "Bearer " + ScriptApp.getOAuthToken() };
  if (bytes.length > 0) {
    headers["Content-Range"] =
      "bytes 0-" + (bytes.length - 1) + "/" + bytes.length;
  }
  var upload = UrlFetchApp.fetch(sessionUri, {
    method: "put",
    muteHttpExceptions: true,
    contentType: "application/octet-stream",
    headers: headers,
    payload: bytes,
  });
  if (upload.getResponseCode() === 308) {
    return { success: false, error: DRIVE_INCOMPLETE_ERROR };
  }
  return interpretSessionResponse_(upload, bytes.length);
}

function createUploadSession_(name, folderId, mimeType, totalSize) {
  var metadata = { name: name, mimeType: mimeType };
  if (folderId && folderId.trim() !== "") {
    metadata.parents = [folderId.trim()];
  }
  var response = UrlFetchApp.fetch(DRIVE_UPLOAD_URL, {
    method: "post",
    muteHttpExceptions: true,
    contentType: "application/json; charset=UTF-8",
    headers: {
      Authorization: "Bearer " + ScriptApp.getOAuthToken(),
      "X-Upload-Content-Type": mimeType,
      "X-Upload-Content-Length": String(totalSize),
    },
    payload: JSON.stringify(metadata),
  });
  var location = getHeader_(response, "Location");
  if (response.getResponseCode() !== 200 || !location) {
    throw new Error(
      "Google Drive did not accept the upload (HTTP " +
        response.getResponseCode() +
        ")"
    );
  }
  return location;
}

function interpretSessionResponse_(response, totalSize) {
  var code = response.getResponseCode();
  if (code === 308) {
    return {
      success: true,
      done: false,
      nextOffset: parseReceivedRangeEnd_(getHeader_(response, "Range")) + 1,
    };
  }
  if (code === 200 || code === 201) {
    var file = JSON.parse(response.getContentText());
    return {
      success: true,
      done: true,
      fileId: file.id,
      fileName: file.name,
      fileUrl:
        file.webViewLink || "https://drive.google.com/file/d/" + file.id + "/view",
      fileSize: file.size ? Number(file.size) : totalSize,
      mimeType: file.mimeType,
    };
  }
  if (code === 404 || code === 410) {
    return { success: false, error: SESSION_EXPIRED_ERROR };
  }
  return {
    success: false,
    error: "Google Drive rejected the upload (HTTP " + code + ")",
  };
}

function sourceChanged_() {
  return { success: false, fatal: true, error: SOURCE_CHANGED_ERROR };
}

function getSourceValidator_(response) {
  var etag = getHeader_(response, "ETag").trim();
  return {
    etag: etag.indexOf("W/") === 0 ? "" : etag,
    lastModified: getHeader_(response, "Last-Modified").trim(),
  };
}

function isValidValidator_(validator) {
  return (
    typeof validator === "object" &&
    !Array.isArray(validator) &&
    (validator.etag === undefined || typeof validator.etag === "string") &&
    (validator.lastModified === undefined ||
      typeof validator.lastModified === "string")
  );
}

function hasSourceChanged_(expected, response) {
  var actual = getSourceValidator_(response);
  var expectedEtag = (expected && expected.etag) || "";
  var expectedLastModified = (expected && expected.lastModified) || "";
  var comparisons = [];
  if (expectedEtag && actual.etag) {
    comparisons.push(expectedEtag === actual.etag);
  }
  if (expectedLastModified && actual.lastModified) {
    comparisons.push(expectedLastModified === actual.lastModified);
  }
  return comparisons.length > 0 && comparisons.indexOf(true) === -1;
}

function checkChunkInputs_(url, sessionUri, start, totalSize, validator) {
  if (!isDriveSessionUri_(sessionUri)) {
    return { success: false, error: "Invalid upload session" };
  }
  if (!isHttpUrl_(url)) {
    return { success: false, error: "Only http and https URLs are supported" };
  }
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(totalSize) ||
    start < 0 ||
    start >= totalSize
  ) {
    return { success: false, error: "Invalid upload position" };
  }
  if (validator !== undefined && validator !== null && !isValidValidator_(validator)) {
    return { success: false, error: "Invalid source validator" };
  }
  return null;
}

function checkNotWebpage_(url, contentType) {
  if (contentType.includes("html") && FILE_EXTENSION_PATTERN.test(url)) {
    return {
      success: false,
      error:
        "The URL appears to be a webpage, not a direct file link. Please find the direct download link for the file.",
    };
  }
  return null;
}

function fetchSource_(url, range) {
  var headers = { Accept: "*/*" };
  if (range) {
    // No If-Range: when a validator mismatches, servers answer 200 with the entire file.
    headers.Range = range;
  }
  return UrlFetchApp.fetch(url, {
    muteHttpExceptions: true,
    followRedirects: true,
    headers: headers,
  });
}

function deriveFileName_(url, fileName, response, contentType) {
  if (!fileName || fileName.trim() === "") {
    var contentDisposition = getHeader_(response, "Content-Disposition");
    if (contentDisposition) {
      var filenameMatch = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(
        contentDisposition
      );
      if (filenameMatch && filenameMatch[1]) {
        fileName = filenameMatch[1].replace(/['"]/g, "");
      }
    }

    if (!fileName || fileName.trim() === "") {
      fileName = getFileNameFromUrl_(url) || "downloaded_file";
    }
  }

  if (!fileName.includes(".")) {
    var extension = getExtensionFromContentType_(contentType);
    if (extension) {
      fileName += "." + extension;
    }
  }
  return fileName;
}

function getFileNameFromUrl_(url) {
  try {
    var urlObj = new URL(url);
    var segments = urlObj.pathname.split("/");
    var lastSegment = segments[segments.length - 1];

    if (lastSegment.includes("?")) {
      lastSegment = lastSegment.split("?")[0];
    }

    lastSegment = decodeURIComponent(lastSegment);
    return lastSegment && lastSegment.trim() !== "" ? lastSegment : null;
  } catch (e) {
    var matches = url.match(/\/([^\/?#]+)[^\/]*$/);
    if (matches && matches.length > 1) {
      return decodeURIComponent(matches[1]);
    }
    return null;
  }
}

function getExtensionFromContentType_(contentType) {
  var extensionMap = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
    "application/pdf": "pdf",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "audio/mpeg": "mp3",
    "text/plain": "txt",
    "text/html": "html",
    "application/json": "json",
    "application/zip": "zip",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      "docx",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      "pptx",
  };

  return extensionMap[contentType] || "";
}

function getHeader_(response, name) {
  var headers = response.getHeaders();
  var wanted = name.toLowerCase();
  for (var key in headers) {
    if (key.toLowerCase() === wanted) {
      return String(headers[key]);
    }
  }
  return "";
}

function parseContentRangeTotal_(contentRange) {
  var match = /^bytes\s+\d+-\d+\/(\d+)$/i.exec(contentRange.trim());
  return match ? Number(match[1]) : null;
}

function parseContentRangeStart_(contentRange) {
  var match = /^bytes\s+(\d+)-\d+\//i.exec(contentRange.trim());
  return match ? Number(match[1]) : null;
}

// A 308 without a Range header means Drive has stored no bytes yet.
function parseReceivedRangeEnd_(range) {
  var match = /bytes=\d+-(\d+)/i.exec(range);
  return match ? Number(match[1]) : -1;
}

function isHttpUrl_(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

function isDriveSessionUri_(sessionUri) {
  return (
    typeof sessionUri === "string" && sessionUri.indexOf(DRIVE_UPLOAD_PREFIX) === 0
  );
}
