import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/games/arena2d/privacy",
  title: "Baron’s City Privacy Policy",
  description:
    "Privacy policy for the Baron’s City game. Baron’s City does not collect your data: no account, no ads, no purchases and no tracking; your progress stays on your device."
});

// The privacy address given to the App Store (the game's PRIVACY POLICY button opens it too: AppLinks.PrivacyPolicyUrl in
// the game repo). This text describes the first (simple) release: no account, ads, purchases or online features, so the
// App Privacy answer in App Store Connect must be "Data Not Collected". If ads, purchases or online features are added
// (ReleaseScope.cs in the game repo), update this text, its Turkish twin, the intro in privacy-content.tsx, the support
// page and the App Privacy answers together BEFORE that version is released.
export default function EnglishArena2dPrivacyPage() {
  return (
    <PrivacyDocument locale="en" app="arena2d">
      <h2>Summary</h2>
      <p>
        <strong>Baron’s City does not collect your data.</strong> You do not need an account, the game has no ads and
        no purchases, and we do not track you. The game works without an internet connection.
      </p>

      <h2>What is stored on your device</h2>
      <p>
        Your game progress, gear, scores and settings are stored only on your own device and are never sent to us.
        Deleting the app deletes them. If device backup (for example iCloud or Google backup) is turned on, they may
        be included in your backup, which is covered by Apple’s or Google’s privacy policy.
      </p>
      <p>
        The game reads your device’s language setting to choose which language to show. This never leaves your
        device.
      </p>

      <h2>Permissions</h2>
      <p>The game does not ask for access to your camera, microphone, location, contacts or photos.</p>

      <h2>Apple and Google</h2>
      <p>
        You download the app from the App Store or Google Play. Download information and crash reports that Apple or
        Google Play share with developers (if you allowed this in your device settings) are covered by Apple’s or
        Google’s privacy policy.
      </p>
      <p>
        If you join a test version (TestFlight or Google Play closed testing), we see the feedback you send through
        those tools, and your email address if you join the Google test group. We use them only to run the test.
      </p>

      <h2>If you write to us</h2>
      <p>
        If you email <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>, we use your email address and
        message only to reply to you. We delete them if you ask.
      </p>

      <h2>Children</h2>
      <p>We do not collect personal data from anyone of any age.</p>

      <h2>Changes</h2>
      <p>
        If we add ads, purchases or online features in the future, we will update this page before that version is
        released.
      </p>

      <h2>Contact</h2>
      <p>
        <strong>Developer:</strong> Mehmet Gümrah<br />
        <strong>Email:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>
        <br />
        <strong>Website:</strong> <a href="https://mgumrah.com">mgumrah.com</a>
      </p>
    </PrivacyDocument>
  );
}
