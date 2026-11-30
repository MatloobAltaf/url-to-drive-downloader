# URL to Drive Downloader

A web app that downloads content from URLs directly to Google Drive.

[![Netlify Status](https://api.netlify.com/api/v1/badges/6a33ea26-9c34-4234-909c-c645f520fa9f/deploy-status)](https://app.netlify.com/sites/url-to-drive-downloader/deploys)

## App Link

Visit the app: [URL to Drive Downloader](https://url-to-drive.matloob.pk/)

- [Privacy Policy](https://url-to-drive.matloob.pk/privacy)
- [Terms of Service](https://url-to-drive.matloob.pk/terms)

## Features

- Download content from any public URL directly to your Google Drive
- Support for various file types (images, PDFs, videos, documents, etc.)
- Custom file naming
- Choose destination folder in your Drive
- Standalone web app, no install needed

## How It Works

1. Open the web app and sign in with your Google account
2. Enter the URL of the content you want to download
3. Optionally, specify a custom filename and pick a destination folder
4. Click the "Download to Drive" button
5. The content is fetched and saved to your Drive

## Supported File Types

The app supports downloading any file type that can be accessed via a public URL, including but not limited to:

- Images (JPG, PNG, GIF, WEBP, etc.)
- Documents (PDF, DOCX, XLSX, PPTX, etc.)
- Videos (MP4, WEBM, etc.)
- Audio files (MP3, etc.)
- Text files
- Archives (ZIP, etc.)

## Setup Instructions

### Deployment via Google Apps Script

1. Go to [Google Apps Script](https://script.google.com/) and create a new project
2. Delete any existing code in the editor
3. Copy the files from the `AppsScript` folder in this repository into the project
4. Save the project (give it a name like "URL to Drive Downloader")
5. Click Deploy > New deployment
6. Select "Web app" as the deployment type
7. Set the following options:
   - Execute as: "User accessing the web app"
   - Who has access: "Anyone with Google account"
8. Click Deploy
9. Authorize the app when prompted

The folder picker needs two Script Properties (Project Settings > Script properties):

- `PICKER_API_KEY`: a Google API key with the Picker API enabled
- `PICKER_APP_ID`: the number of the Google Cloud project linked to the script (the Cloud project number)

## Permissions

This app requests exactly two permissions:

- `https://www.googleapis.com/auth/drive.file`: create files, and use folders you pick
- `https://www.googleapis.com/auth/script.external_request`: fetch the URL you supply

## Limitations

- Can only download files from public URLs (no authentication support)
- Subject to Google Apps Script quotas and limitations
- Maximum file size is limited by Google Drive and Google Apps Script quotas

## Contributing

Feel free to modify and extend this app for your specific needs.
