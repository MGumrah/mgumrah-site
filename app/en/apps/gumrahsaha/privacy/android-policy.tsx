/** Android (com.gumrah.saha). Metnin kaynağı: GumrahSaha-Android docs/yayin-gumrahsaha/gizlilik.md */
export default function AndroidPolicy() {
  return (
    <>
      <p><strong>In short:</strong> Gümrah Saha is a business field sales app and connects only to the installation of the company you use it with. Your business data stays on your company&apos;s server. For notifications, card collection and (if your company enabled it) the AI assistant, some information passes through the services named below. The app contains no advertising and no third-party analytics or tracking component, and your data is not sold.</p>
      <h3>1. Who is responsible for your data</h3>
      <p>The controller of the data is <strong>your company</strong> (your employer or business partner), which creates your user account. Mehmet Gümrah supplies the software. Your company&apos;s business data is not kept on Mehmet Gümrah&apos;s servers; the only exception is that notifications sent to your phone pass through Gümrah&apos;s notification service (see section 3).</p>
      <h3>2. What data the app processes</h3>
      <p>Your company and your role decide which screens are available, so not everything below may apply to you.</p>
      <ul>
        <li><strong>Username and password</strong><br />Purpose: Signing in and keeping you signed in<br />Where it goes: Your company&apos;s server; stored encrypted on your device</li>
        <li><strong>Company code, server address and connection key</strong><br />Purpose: Connecting to the right installation<br />Where it goes: The key is sent only to your company&apos;s server; stored encrypted on your device</li>
        <li><strong>Name, role, sales representative code</strong><br />Purpose: Showing screens according to your role<br />Where it goes: Comes from your company&apos;s server; stored encrypted on your device</li>
        <li><strong>Business data (customer account, phone, address, tax/national ID number, balance, stock, quotes, orders, invoices, collections)</strong><br />Purpose: Displaying it and creating the records you enter<br />Where it goes: Your company&apos;s server</li>
        <li><strong>Payment card details for a collection (cardholder, card number, expiry date, security code)</strong><br />Purpose: Collecting a payment by card from your company&apos;s customer<br />Where it goes: Your company&apos;s server and the bank that processes the payment; not written to the device</li>
        <li><strong>Cheque and promissory note photos</strong><br />Purpose: Attaching the image to its record<br />Where it goes: Only the photo you take or choose goes to your company&apos;s server</li>
        <li><strong>Messages and feedback</strong><br />Purpose: In-company messaging and support<br />Where it goes: Your company&apos;s server. Device and version information is added to feedback</li>
        <li><strong>Message and person reports, people you blocked</strong><br />Purpose: Reviewing inappropriate content, stopping someone from writing to you<br />Where it goes: Your company&apos;s server. The text of the message you report, the sender&apos;s name and your explanation are seen by the app&apos;s support team</li>
        <li><strong>Notification identifier (FCM token), device manufacturer/model, Android version</strong><br />Purpose: Sending work notifications to your phone<br />Where it goes: Google Firebase Cloud Messaging and your company&apos;s server</li>
        <li><strong>Usage records: session start/end, name of the screen opened, online status</strong><br />Purpose: Letting your company monitor usage and showing online status<br />Where it goes: Only your company&apos;s server</li>
        <li><strong>Crash summary</strong><br />Purpose: Finding the fault<br />Where it goes: Not sent automatically; goes to your company&apos;s server only if you approve it in Feedback</li>
        <li><strong>What you write to the assistant and the photos/PDFs you attach</strong><br />Purpose: Answers from the AI assistant (if your company enabled it)<br />Where it goes: Anthropic, through your company&apos;s server (see section 3)</li>
        <li><strong>Staff account details (name, username, password, role)</strong><br />Purpose: Letting a manager create accounts for employees<br />Where it goes: Your company&apos;s server; available only to managers</li>
      </ul>
      <p><strong>Location:</strong> The app does not read your device&apos;s location. When you open a customer address on a map, the address is handed to the map app on your phone.</p>
      <p><strong>Voice:</strong> The app does not listen to the microphone itself. If you choose voice typing in the assistant, your phone&apos;s own speech recognition screen opens; that service processes the audio and the app receives only the text.</p>
      <p><strong>Code scanning:</strong> Where enabled, barcodes are scanned with the Google Play services scanner screen; the app receives only the code.</p>
      <p><strong>App lock:</strong> If you turn on the app lock, your phone&apos;s own lock is used; your fingerprint, face or PIN never reaches the app.</p>
      <p>The app does not read your contacts and does not use the advertising ID.</p>
      <h3>3. Where data goes</h3>
      <ul>
        <li><strong>Your company&apos;s server.</strong> This is the home of the business data. Connections over the internet are encrypted with HTTPS. If your company has defined a local connection, the app may also connect to the server directly over the office network; this local connection is made only to a verified server address and may be unencrypted (HTTP).</li>
        <li><strong>Google Firebase Cloud Messaging.</strong> If your company enabled notifications, it creates the notification identifier and delivers notifications to your phone.</li>
        <li><strong>Gümrah&apos;s notification service (lisans.gumrah.app, on Cloudflare infrastructure).</strong> When your company&apos;s server sends a notification, it passes the notification identifier, title, text and the information needed to open the related record to this service, which forwards them to Google.</li>
        <li><strong>The bank.</strong> For a card collection, details go to the bank through your company&apos;s server; 3D Secure approval takes place on the bank&apos;s own page opened inside the app. What is entered there is subject to the bank&apos;s own rules.</li>
        <li><strong>Anthropic (USA), only if the assistant is enabled.</strong> You are asked for separate consent on first use, and nothing is sent without it. What you write, the photos and PDFs you attach and the company data needed for the answer (customer, balance, cheque, stock, price, quote) are sent to the Claude AI service through your company&apos;s server. When the assistant works on a screen, what is visible on that screen (including phone, address and amounts) is also sent; password and card payment screens are not read. Answers may be wrong, and you can report an objectionable answer in the app.</li>
        <li><strong>Apps you choose.</strong> When you tap call, e-mail, WhatsApp, map or share, the related information or document is handed to the app you choose.</li>
      </ul>
      <h3>4. What is stored on your device</h3>
      <ul>
        <li><strong>Username, password, name, role, session token</strong><br />How: Encrypted (EncryptedSharedPreferences)<br />When it is deleted: When you sign out</li>
        <li><strong>Company code, server address (and local address, if any), connection key, company settings</strong><br />How: Encrypted<br />When it is deleted: When you choose &quot;Change company&quot;; kept when you sign out</li>
        <li><strong>Last copy of the customer list and balances</strong><br />How: A file in the app&apos;s private area<br />When it is deleted: When you sign out</li>
        <li><strong>Copy of the stock list, product images, PDF and Excel documents you opened</strong><br />How: In the app&apos;s cache<br />When it is deleted: Android may delete it to free space; deleted when you clear the cache. <strong>May remain after you sign out</strong></li>
        <li><strong>Unsaved quote draft, tracking data of unfinished records, screen preferences</strong><br />How: In the app&apos;s private area<br />When it is deleted: <strong>Kept when you sign out</strong>; deleted when you clear the app&apos;s data</li>
        <li><strong>Numbers shown in the home screen widget</strong><br />How: In the app&apos;s private area; counts only, no amounts or customer names<br />When it is deleted: When you sign out</li>
        <li><strong>Photos, reports and shared files used with the assistant</strong><br />How: Cache<br />When it is deleted: When you sign out</li>
        <li><strong>Record of the last crash</strong><br />How: A single file<br />When it is deleted: When you clear the app&apos;s data; a new crash replaces the old one</li>
      </ul>
      <p>This data is not included in Android cloud backup. Uninstalling the app deletes everything in its private area and cache. Documents you saved to &quot;Downloads&quot; or shared must be deleted by you.</p>
      <h3>5. App permissions</h3>
      <ul>
        <li><strong>Internet</strong> and <strong>network state</strong>: to connect to your company&apos;s server and tell you when the connection is lost.</li>
        <li><strong>Notifications</strong>: for work notifications. Android 13 and later asks for your permission; you can use the app without it and turn it off later in your phone&apos;s settings.</li>
        <li><strong>Run at startup, keep awake and foreground service</strong>: belong to the system components used to refresh the home screen widget and receive notifications.</li>
      </ul>
      <p>Camera, microphone, location, contacts and access to all photos are <strong>not requested</strong>. Your phone&apos;s camera app opens to take a photo, and Android&apos;s picker opens to choose a photo or file; the app sees only what you take or choose.</p>
      <h3>6. Third parties</h3>
      <p>The app contains no third-party advertising, analytics or tracking component. The external services used are those listed in section 3: Google (notifications, code scanner, Play updates), Cloudflare (infrastructure of Gümrah&apos;s notification service), the bank that processes the collection and, if your company enabled it, Anthropic. Google, Cloudflare and Anthropic may process data abroad. Your data is not sold or given to third parties for marketing.</p>
      <h3>7. Retention</h3>
      <p>Section 4 explains when data on the device is deleted. <strong>Your company</strong> decides how long records on its server (business data, messages, cheque images, usage records) are kept. Assistant conversations stay on your company&apos;s server until you delete them. When you sign out, the app asks your company&apos;s server to delete your notification identifier; if there is no connection at that moment, the deletion may not happen.</p>
      <h3>8. Your account and your rights</h3>
      <p>Accounts are opened and closed by your company; you cannot register yourself. <strong>To have your account or data deleted, contact your company</strong>; a manager can close or delete the account on the Users screen of the app. Commercial records such as invoices and collections may remain because of legal retention obligations.</p>
      <p>You can delete these yourself:</p>
      <ul>
        <li>The session on the device: <strong>sign out</strong> from the user menu.</li>
        <li>Everything on the device: clear the app&apos;s data in your phone&apos;s settings or uninstall the app.</li>
        <li>Messages you sent, cheque images (if you are authorised) and assistant conversations: delete them on the related screen.</li>
      </ul>
      <p>You can address your rights of access, correction, deletion and objection under the Turkish Personal Data Protection Law No. 6698 (KVKK) to <strong>your company</strong> as the controller. For questions about the software, or if you cannot reach your company: <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>.</p>
      <h3>9. Children&apos;s privacy</h3>
      <p>The app is not directed at people under 13 and is intended only for business users.</p>
      <h3>10. Changes</h3>
      <p>If this policy is updated, the &quot;last updated&quot; date on this page changes. Important changes are also announced in the app.</p>
      <h3>11. Contact</h3>
      <p>Mehmet Gümrah<br /><a href="mailto:support@mgumrah.com">support@mgumrah.com</a></p>
    </>
  );
}
