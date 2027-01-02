import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/apps/tomar/privacy",
  title: "Tomar Privacy Policy",
  description: "Privacy policy for the Tomar PDF app on Windows, Mac, iPhone, iPad and Android: what stays on your device and how the optional AI feature works."
});

export default function EnglishTomarPrivacyPage() {
  return (
    <PrivacyDocument locale="en" app="tomar">
      <h2>Summary</h2>
      <p>
        Tomar has{" "}<strong>no</strong>{" "}accounts, advertising, tracking, analytics or telemetry.
        The developer runs no server that receives your documents or usage information. Your PDFs are
        opened, edited and saved on your device.
      </p>
      <p>
        The only exception is the{" "}<strong>optional AI feature</strong>{" "}in the iPhone, iPad and
        Android versions. It does nothing until you set it up and give consent. When you use it, the
        document text and your request are sent to the service you chose. The Windows and Mac versions
        do not have this feature.
      </p>

      <h2>Internet use by platform</h2>
      <ul>
        <li>
          <strong>Windows and Mac:</strong>{" "}The app makes no internet connections. It has no update
          check, version query or analytics endpoint.
        </li>
        <li>
          <strong>iPhone and iPad:</strong>{" "}The app connects to Anthropic&rsquo;s Claude service,
          only when you use the optional AI feature.
        </li>
        <li>
          <strong>Android:</strong>{" "}The app connects only when you use the optional AI feature: to
          the Claude service, or to your own server at the address you enter. The &ldquo;Test
          connection&rdquo; button also asks that server for its list of models; no document is sent.
          The internet permission is requested only for this.
        </li>
      </ul>
      <p>
        If you tap the privacy policy link in the app, this page opens in your browser.
      </p>

      <h2>Data that stays on your device</h2>
      <h3>All versions</h3>
      <ul>
        <li>
          <strong>Your documents.</strong>{" "}They are used only for actions you start. Files you save
          go to the location you choose; a file you share is given to the app you choose.
        </li>
        <li>
          <strong>Text recognition.</strong>{" "}Text on scanned pages is recognized on your device;
          neither the image nor the text is sent to the internet.
        </li>
        <li>
          <strong>App settings.</strong>{" "}For example, your appearance preference.
        </li>
      </ul>
      <h3>iPhone, iPad and Android</h3>
      <ul>
        <li>
          <strong>Recent files list.</strong>{" "}The name, location and opening time of up to 20
          files. If the source does not allow lasting access (for example, a file from a message), a
          copy may be kept in the app&rsquo;s private storage.
        </li>
        <li>
          <strong>Unsaved work.</strong>{" "}Kept in the app&rsquo;s private storage so that you can
          continue where you left off.
        </li>
        <li>
          <strong>Your signatures.</strong>{" "}Signatures you draw are kept in the app&rsquo;s private
          storage.
        </li>
        <li>
          <strong>AI settings.</strong>{" "}Your Claude API key is stored in the Keychain on iPhone and
          iPad, and encrypted with Android Keystore on Android. On Android, your own server&rsquo;s
          address, the model name and the consent you gave are also kept on the device.
        </li>
      </ul>
      <p>
        Recent files, file copies, unsaved work and signatures are not included in device backups.
      </p>
      <h3>Windows and Mac</h3>
      <ul>
        <li>
          <strong>Last page viewed.</strong>{" "}The file path and last viewed page of up to 40
          documents are kept in your user account&rsquo;s settings.
        </li>
        <li>
          <strong>Memory log.</strong>{" "}A size-limited log file of the app&rsquo;s memory use stays
          on your computer. It contains no document content and is not sent anywhere.
        </li>
        <li>
          <strong>Passwords.</strong>{" "}The password of a document you open is not written to disk or
          to the settings.
        </li>
      </ul>

      <h2>Optional AI feature</h2>
      <p>
        This feature suggests corrections based on a request you type. Before anything is sent for the
        first time, a window explains what goes where; if you do not agree, nothing is sent. Suggestions
        do not change your document until you select and apply them.
      </p>
      <h3>Claude (iPhone, iPad and Android)</h3>
      <ul>
        <li>
          <strong>What is sent:</strong>{" "}The document text, the request you type, and your own API
          key for authentication. For long documents, only the text around your current page is sent.
          The PDF file itself and the file name are not sent. As with any internet connection, the
          recipient can see your IP address.
        </li>
        <li>
          <strong>Who receives it:</strong>{" "}Anthropic, directly, over an encrypted connection
          (HTTPS). It does not pass through any server of the developer. This may mean that data is
          transferred to another country.
        </li>
        <li>
          <strong>How long it is kept:</strong>{" "}According to Anthropic, inputs and outputs are
          generally kept for up to 30 days; this can be longer in cases such as a breach of its usage
          policy or a legal obligation. Anthropic&rsquo;s own terms apply:{" "}<a
          href="https://www.anthropic.com/legal/privacy">Anthropic privacy policy</a>.
        </li>
      </ul>
      <h3>Your own server (Android only)</h3>
      <ul>
        <li>
          <strong>What is sent:</strong>{" "}The document text (for long documents, the text around
          your current page) and the request you type.
        </li>
        <li>
          <strong>Who receives it:</strong>{" "}Only the server address you enter. Nothing goes to
          Anthropic or the developer. Whoever runs the server decides how long data is kept.
        </li>
        <li>
          <strong>Security:</strong>{" "}If the address starts with &ldquo;http://&rdquo;, the
          connection is not encrypted and others on the same network may be able to see the text. Use it
          only over a network you trust.
        </li>
      </ul>
      <p>
        Think before using this feature with documents that contain confidential information or other
        people&rsquo;s personal data.
      </p>

      <h2>Withdrawing consent</h2>
      <ul>
        <li>
          <strong>Android:</strong>{" "}Tap{" "}<strong>Withdraw consent</strong>{" "}under
          {" "}<strong>Settings &gt; AI assistant</strong>. Claude and your own server have separate
          buttons, shown only if you have given consent. Deleting the Claude key also removes the Claude
          consent.
        </li>
        <li>
          <strong>iPhone and iPad:</strong>{" "}Tap{" "}<strong>Delete key</strong>{" "}in the AI
          section of{" "}<strong>Settings</strong>. Without a key, nothing can be sent.
        </li>
      </ul>
      <p>
        Withdrawing consent does not affect data that has already been sent. All other features work
        without consent.
      </p>

      <h2>Deleting your data</h2>
      <ul>
        <li>
          <strong>Recent files:</strong>{" "}Tap the cross next to the file in the list (on iPhone and
          iPad, remove it from the list). Any copy inside the app is deleted too; your original file is
          not touched.
        </li>
        <li>
          <strong>Signatures:</strong>{" "}Use the delete button next to the signature in the signature
          window.
        </li>
        <li>
          <strong>API key:</strong>{" "}{" "}<strong>Delete key</strong>{" "}in Settings. On iPhone
          and iPad, do this before removing the app; the system may keep the Keychain entry.
        </li>
        <li>
          <strong>Everything on Android:</strong>{" "}Uninstall the app, or clear its data in the
          system settings. PDFs you saved to a location you chose are not deleted.
        </li>
        <li>
          <strong>Data sent to Anthropic:</strong>{" "}Contact Anthropic through your own account.
        </li>
        <li>
          <strong>Data sent to your own server:</strong>{" "}Delete it on that server.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        Depending on the law that applies to you, you may have the right to access, correct, delete or
        move your personal data, to object to its processing, and to complain to a supervisory
        authority. Data in the app never reaches us, so you view and delete it yourself in the ways
        described above. For any email correspondence with us, or for any other question, write to
        {" "}<a href="mailto:support@mgumrah.com">support@mgumrah.com</a>.
      </p>
      <p>
        If you write to us for support, your email address and message are used only to reply to you.
      </p>

      <h2>Microsoft Store edition</h2>
      <p>
        The Windows version is published on the Microsoft Store as &ldquo;Tomar PDF&rdquo;. This edition
        makes{" "}<strong>no</strong>{" "}system-wide registry changes:
      </p>
      <ul>
        <li>
          <strong>The .pdf file association</strong>{" "}is declared in the application package
          manifest; Windows manages installing and removing it.
        </li>
        <li>
          <strong>Start-up on sign-in</strong>{" "}does not exist in the Store edition; the
          corresponding option in Settings is disabled and points you to Windows Startup settings.
        </li>
        <li>
          <strong>Updates</strong>{" "}are delivered by the Store&rsquo;s own mechanism.
        </li>
      </ul>

      <h2>Third parties</h2>
      <p>
        Tomar contains no third-party analytics, advertising or tracking service, and we do not sell
        your data. The only third party that receives document text is Anthropic, and only when you set
        up Claude and give consent. The store you download the app from is subject to its own privacy
        policy.
      </p>

      <h2>Children&rsquo;s privacy</h2>
      <p>
        Tomar is not directed at children and does not knowingly collect personal data from children.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, the updated version is published on this page and the effective date is
        updated.
      </p>

      <h2>Contact</h2>
      <p>
        <strong>Developer / data controller:</strong> Mehmet Gümrah<br />
        <strong>Email:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>
        <br />
        <strong>Website:</strong> <a href="https://mgumrah.com">mgumrah.com</a>
      </p>
    </PrivacyDocument>
  );
}
