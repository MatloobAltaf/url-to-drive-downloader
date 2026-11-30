import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PolicyLayout, { type PolicySection } from './components/PolicyLayout.tsx';
import './index.css';

const sections: PolicySection[] = [
  {
    heading: 'Who we are',
    content: (
      <p>
        URL to Drive Downloader is operated by Muhammad Matloob Altaf. It is a Google Apps Script web app that saves a
        file from a URL you provide into your own Google Drive. You can reach us at{' '}
        <a href="mailto:hi@matloob.pk">hi@matloob.pk</a>.
      </p>
    ),
  },
  {
    heading: 'How the app runs',
    content: (
      <p>
        The app runs as a Google Apps Script web app under your own Google account. We do not operate a server or a
        database for it, and we do not keep copies of your files, URLs, or Drive contents.
      </p>
    ),
  },
  {
    heading: 'Google permissions we request',
    content: (
      <>
        <p>When you first use the app, Google asks you to approve two permissions:</p>
        <ul>
          <li>
            Drive (<code>drive.file</code>): lets the app access only the files it creates and the folders you
            explicitly pick. The app cannot see the rest of your Drive.
          </li>
          <li>Connect to external services: lets the app fetch the URL you supply.</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Information the app handles',
    content: (
      <>
        <p>To perform a transfer, the app uses:</p>
        <ul>
          <li>The URL you enter</li>
          <li>The file name, if you provide one</li>
          <li>The Drive folder you choose</li>
        </ul>
        <p>
          We use this information only to carry out the transfer, and we do not store it. File contents pass from the
          source server through Google&apos;s Apps Script infrastructure into your Drive.
        </p>
      </>
    ),
  },
  {
    heading: 'Error logs',
    content: (
      <p>
        If the app hits an unhandled error, Google may record it in Google Cloud error logs that the developer can see
        for debugging. These logs contain error messages, not file contents.
      </p>
    ),
  },
  {
    heading: 'No analytics, advertising, or sharing',
    content: (
      <p>
        The app and this website do not use analytics or advertising, and we do not set cookies. We do not sell or share
        your data with anyone. The only transfers are between the source server you name and Google&apos;s
        infrastructure, and between Google&apos;s infrastructure and your Drive.
      </p>
    ),
  },
  {
    heading: 'This website',
    content: (
      <p>
        The marketing site at url-to-drive.matloob.pk is a static site hosted on Netlify. Netlify may keep standard
        server access logs, such as IP addresses and requested pages, under its own policies. If you switch between the
        light and dark theme, that choice is saved in your browser's local storage and stays on your device.
      </p>
    ),
  },
  {
    heading: 'Google API Services User Data Policy',
    content: (
      <p>
        URL to Drive Downloader&apos;s use and transfer to any other app of information received from Google APIs will
        adhere to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
    ),
  },
  {
    heading: 'Revoking access and deleting files',
    content: (
      <p>
        You can revoke the app&apos;s access to your Google account at any time at{' '}
        <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
          myaccount.google.com/permissions
        </a>
        . Files the app saved are in your own Drive, and you delete them there.
      </p>
    ),
  },
  {
    heading: 'Changes to this policy',
    content: (
      <p>
        We may update this policy from time to time. The updated version will be posted on this page with a new
        &quot;Last updated&quot; date.
      </p>
    ),
  },
  {
    heading: 'Contact',
    content: (
      <p>
        Questions about this policy can be sent to <a href="mailto:hi@matloob.pk">hi@matloob.pk</a>.
      </p>
    ),
  },
];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PolicyLayout
      title="Privacy Policy"
      lastUpdated="December 1, 2026"
      intro={<p>This policy explains what URL to Drive Downloader does with your information.</p>}
      sections={sections}
    />
  </StrictMode>
);
