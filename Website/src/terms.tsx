import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PolicyLayout, { type PolicySection } from './components/PolicyLayout.tsx';
import './index.css';

const sections: PolicySection[] = [
  {
    heading: 'Agreement to terms',
    content: (
      <p>
        By using URL to Drive Downloader (&quot;the app&quot;), you agree to these Terms. If you disagree with any part
        of them, do not use the app. The app is operated by Muhammad Matloob Altaf.
      </p>
    ),
  },
  {
    heading: 'Description of service',
    content: (
      <p>
        URL to Drive Downloader is a web app, built on Google Apps Script, that saves content from a URL you provide
        into your own Google Drive.
      </p>
    ),
  },
  {
    heading: 'Acceptable use',
    content: (
      <>
        <p>You agree to use the app only for lawful purposes. You agree not to:</p>
        <ul>
          <li>Download or distribute illegal, copyrighted, or unauthorized content</li>
          <li>Violate any applicable local, state, national, or international law or regulation</li>
          <li>Interfere with, compromise the security of, or attempt to decipher transmissions to or from the app</li>
          <li>Download malicious content or content that could harm Google&apos;s systems</li>
          <li>Use automated methods or scripts to access or use the app</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Google account and limits',
    content: (
      <>
        <p>
          The app needs access to your Google Drive through Google APIs, and your use of it is subject to
          Google&apos;s Terms of Service and Privacy Policy. In addition:
        </p>
        <ul>
          <li>You must have a valid Google account</li>
          <li>The app is subject to Google Drive and Google Apps Script quotas and limits</li>
          <li>Maximum file size and availability depend on Google&apos;s quotas and on the source server</li>
          <li>Google may limit, suspend, or terminate your access to the APIs the app uses</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Your responsibility',
    content: (
      <>
        <p>You are solely responsible for:</p>
        <ul>
          <li>The content you download with the app</li>
          <li>Making sure you have the right to download and use that content</li>
          <li>Complying with applicable copyright and intellectual property laws</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Intellectual property',
    content: (
      <p>
        The app and its original content, excluding content downloaded by users, remain the property of the developer.
        Content you download stays subject to the rights of its owners.
      </p>
    ),
  },
  {
    heading: 'Disclaimer',
    content: (
      <p>
        Your use of the app is at your own risk. The app is provided &quot;as is&quot; and &quot;as available&quot;,
        without warranties of any kind, express or implied.
      </p>
    ),
  },
  {
    heading: 'Limitation of liability',
    content: (
      <p>
        To the extent permitted by law, the developer is not liable for any indirect, incidental, special,
        consequential, or punitive damages resulting from your use of the app.
      </p>
    ),
  },
  {
    heading: 'Termination',
    content: (
      <p>
        We may suspend or end your access to the app at any time, without prior notice or liability, for any reason,
        including a breach of these Terms.
      </p>
    ),
  },
  {
    heading: 'Changes to these terms',
    content: (
      <p>
        We may modify these Terms at any time. The updated version will be posted on this page with a new &quot;Last
        updated&quot; date, and it is your responsibility to review it periodically.
      </p>
    ),
  },
  {
    heading: 'Contact',
    content: (
      <p>
        Questions about these Terms can be sent to <a href="mailto:hi@matloob.pk">hi@matloob.pk</a>.
      </p>
    ),
  },
];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PolicyLayout title="Terms of Service" lastUpdated="December 1, 2026" sections={sections} />
  </StrictMode>
);
