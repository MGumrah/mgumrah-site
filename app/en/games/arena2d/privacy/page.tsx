import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/games/arena2d/privacy",
  title: "Baron’s City Privacy Policy",
  description:
    "Privacy policy for Baron’s City: playable without an account, no ads or tracking; what the optional Android online features store and for how long."
});

// Source text: Release/09-GIZLILIK-TASLAK.md in the game repo. Update together with the Turkish page BEFORE a release
// that collects anything new. The game's PRIVACY POLICY button opens this address (AppLinks.PrivacyPolicyUrl).
export default function EnglishArena2dPrivacyPage() {
  return (
    <PrivacyDocument locale="en" app="arena2d">
      <h2>In short</h2>
      <p>Baron’s City (formerly ARENA 2D) can be played without an account. It has no ads and we do not track you. It has optional purchases.</p>
      <ul>
        <li><strong>iPhone and iPad:</strong> there are no online features; your game progress is not sent to us.</li>
        <li><strong>Android:</strong> you join the online features only if you want to (nickname, friends, ranking, cloud save, gifts, market). If you join, what is listed below is stored on our server. Nothing is sent to our server until you tap JOIN or choose to sign in with Google.</li>
      </ul>
      <p>We do not ask for your real name, address, phone number or location, and the game does not record your email address.</p>

      <h2>What is stored on your device</h2>
      <p>Your progress, gear and settings are stored on your device. Deleting the game deletes them. If device backup (Google or iCloud) is on, they may stay in your backup and come back when you reinstall the game.</p>
      <p>The game reads your device’s language setting to choose a language. It does not ask for your camera, microphone, location, contacts or photos.</p>

      <h2>What we store for online features (Android only)</h2>
      <ul>
        <li>a randomly generated player ID, and only a hash of your sign-in key and recovery code (not the codes themselves);</li>
        <li>the nickname you type, and when the account was created and last updated;</li>
        <li>your character’s look and strength (level, health, damage, fire rate);</li>
        <li>your best run of each week (room, time, difficulty) and a record of how far you have progressed (against cheating);</li>
        <li>a backup of your game save and the previous backup (progress, coins, gear, missions, chosen character);</li>
        <li>your friends, friend requests sent and received, and players you blocked;</li>
        <li>trading: items made by our server, your market listings, gift box, trade money and daily action counts;</li>
        <li>the promo codes you used and when;</li>
        <li>if you turn on notifications: the device token used to send them to your phone, the notification language and a short-lived sending record (type, time, and which player it came from);</li>
        <li>when you were last online in the main menu and the game’s network version (so a friend can invite you to a team);</li>
        <li>your team invites, your team and the temporary room you play in together (both players’ IDs and nicknames).</li>
      </ul>

      <h2>What other players see</h2>
      <ul>
        <li><strong>Everyone:</strong> your nickname, room, difficulty and time in the weekly ranking.</li>
        <li><strong>In the market:</strong> your nickname next to the items you list.</li>
        <li><strong>Someone you send a friend request to:</strong> your nickname.</li>
        <li><strong>Friends you accept:</strong> also your character’s look and strength, your furthest room and your weekly rank. They can call you as a companion.</li>
        <li><strong>Your teammate:</strong> whether you are in the main menu and, while you play together, your character, your movements and the effect of your gear.</li>
      </ul>
      <p>Do not use your real name as a nickname. If you see an offensive name you can hide or block the player, or report it to us. “Report” opens your mail app; it is up to you whether to send the message.</p>

      <h2>Sign in with Google (optional)</h2>
      <p>Signing in lets you bring your save to another Android device, and it is required to send gifts. The sign-in window is opened by Google; we never see your password. The identity token Google gives us may include your name and email address. Our server verifies the token and stores only a one-way hash of your Google user number; it does not record your name, email or photo.</p>

      <h2>Notifications (optional, Android only)</h2>
      <p>We send notifications only if you turn them on: friend requests and acceptances, gifts, sold items, invitations to play or team up, and at most one reminder a day.</p>
      <p>Notifications are delivered by Google’s Firebase Cloud Messaging. Google gives your device a token for this, and the text of the notification (which may include the nickname of the player who invited you or sent you a gift) passes through Google.</p>
      <p>You can turn them off at any time in the game under <strong>SETTINGS › NOTIFICATIONS</strong> or in your phone’s settings. If you turn them off in the game, we delete the token from our server; if you turn them off in your phone’s settings, it is deleted the next time you open the game.</p>

      <h2>Playing together (optional, Android only)</h2>
      <p>When you play with a friend, game data between the two phones (such as movement, shots and health) is passed on through our server; we do not record this stream. The game has no voice or text chat.</p>

      <h2>Purchases</h2>
      <p>Payment is handled by Google Play (the App Store on iPhone); we never receive your card details. The store shows us order information in the developer console (order number, product, amount, country).</p>
      <p>On Android, if you buy a chest while you have an online account, the store’s signed receipt is sent to our server to be verified. The server keeps only a hash of the purchase token, your account, what came out of the chest and the date.</p>

      <h2>IP address and technical data</h2>
      <p>We do not record your IP address itself. To prevent abuse we count requests using a short hash made from it; these counters are usually deleted within an hour.</p>

      <h2>Service providers</h2>
      <ul>
        <li><strong>Cloudflare:</strong> runs the server and database for the online features. Data may be held on servers outside your country.</li>
        <li><strong>Google and Apple:</strong> app store and payment; on Android also Sign in with Google and notifications (Firebase Cloud Messaging). We may see crash reports the stores share.</li>
        <li><strong>Unity:</strong> game engine and purchasing library. According to Unity, the purchasing library may send technical diagnostics and performance data.</li>
      </ul>
      <p>We do not sell your data and we do not share it with anyone for advertising.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Nickname, save backup, friends, scores (including past weeks), trading data: until you delete your account.</li>
        <li>Run IDs about 14 days; records that stop an action being applied twice about 7 days.</li>
        <li>Request counters with the IP hash: usually no more than an hour.</li>
        <li>In database backups after you delete your account: up to 30 days.</li>
        <li>The hash of a verified purchase: indefinitely (its link to your account is removed).</li>
        <li>Notification token: until you turn notifications off, delete your account, or Google reports the token as no longer valid. Sending records about 2 days.</li>
        <li>Last online time: until you delete your account (each visit replaces the previous one).</li>
        <li>Team invites, team and room details: usually within a day once they are no longer in use.</li>
      </ul>

      <h2>Deletion and your rights</h2>
      <p>In the game: <strong>ONLINE › BACKUP › “DELETE MY ONLINE DATA”</strong>. Without the game installed, use the <a href="/en/games/arena2d/delete-account/">account deletion page</a>.</p>
      <p>To access, correct or delete your data (for example under GDPR or the Turkish KVKK), write to us.</p>

      <h2>Test versions and email</h2>
      <p>If you join a test version (TestFlight or Google Play testing) we see the feedback you send, and your email address if you join the Google test group; we use them only to run the test. If you email us, we use your address and message to reply to you, and delete them if you ask.</p>

      <h2>Children</h2>
      <p>The game is meant for ages 13 and up. If your child plays, tell them not to use their real name as a nickname. Write to us to have a child’s data deleted.</p>

      <h2>Changes</h2>
      <p>If we add a feature that collects new data, or ads, we will update this page before that version is released.</p>

      <h2>Contact</h2>
      <p><strong>Developer:</strong> Mehmet Gümrah · <strong>Email:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a> · <strong>Website:</strong> <a href="https://mgumrah.com">mgumrah.com</a></p>
    </PrivacyDocument>
  );
}
