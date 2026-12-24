import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/games/arena2d/delete-account",
  title: "Baron’s City account and data deletion",
  description:
    "How to delete your Baron’s City online account and data, in the game or by email."
});

// The account deletion page Google Play requires (Play Console > Data safety). Source: Release/12-HESAP-SILME-SAYFASI-TASLAK.md
export default function EnglishArena2dDeleteAccountPage() {
  return (
    <PrivacyDocument locale="en" app="arena2d-delete-account">
      <p><strong>Game:</strong> Baron’s City (formerly ARENA 2D) · <strong>Developer:</strong> Mehmet Gümrah</p>
      <p>Online accounts exist only in the Android version.</p>

      <h2>In the game (immediately)</h2>
      <ol>
        <li>Open the game with an internet connection.</li>
        <li>Go to <strong>ONLINE</strong> › <strong>BACKUP</strong>.</li>
        <li>Tap <strong>DELETE MY ONLINE DATA</strong> and confirm.</li>
      </ol>
      <p>Deletion happens immediately. Uninstalling the game does not delete the account on the server.</p>

      <h2>Without the game installed (by email)</h2>
      <ol>
        <li>Email <a href="mailto:support@mgumrah.com?subject=Baron%E2%80%99s%20City%20account%20deletion">support@mgumrah.com</a> with the subject “Baron’s City account deletion”.</li>
        <li>Include your in-game <strong>nickname</strong>.</li>
        <li>Because nicknames are visible to everyone, we may ask a few questions to confirm the account is yours (for example your level or furthest room).</li>
      </ol>
      <p>Do not send your recovery code or your Google password. Requests are completed within 30 days and we will tell you.</p>

      <h2>What is deleted</h2>
      <p>Player ID, nickname, character look and strength, ranking scores, save backups, friend and block lists, Google sign-in link, trade items, market listings, gift box, trade money, action counters and the record of promo codes you used.</p>

      <h2>What is kept, and for how long</h2>
      <ul>
        <li><strong>The save on your device:</strong> until you uninstall the game (it may stay in a device backup if that is on).</li>
        <li><strong>Items another player bought or accepted as a gift:</strong> they stay with that player, without your name. A gift you sent that has not been accepted yet also stays with the recipient.</li>
        <li><strong>Database backups:</strong> up to 30 days.</li>
        <li><strong>Records that stop an action being applied twice</strong> (another player’s record may contain your nickname): about 7 days.</li>
        <li><strong>The hash of a verified purchase:</strong> indefinitely, not linked to your account (so it cannot be used twice).</li>
        <li><strong>The order record at the store:</strong> under Google Play’s own rules.</li>
        <li><strong>Your email to us:</strong> kept to answer your request; we delete it if you ask.</li>
      </ul>
      <p>To have some data (for example your save backup) deleted while keeping the account, write to us.</p>
    </PrivacyDocument>
  );
}
