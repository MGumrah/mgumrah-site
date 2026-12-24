import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/games/arena2d/terms",
  title: "Baron’s City Terms of Use",
  description:
    "Terms of use for Baron’s City: nickname rules, fair play, purchases and promo codes."
});

// Source: Release/15-KULLANIM-KOSULLARI-TASLAK.md in the game repo. The game's JOIN screen links to the English page.
export default function EnglishArena2dTermsPage() {
  return (
    <PrivacyDocument locale="en" app="arena2d-terms">
      <h2>In short</h2>
      <p>These terms are for the game Baron’s City, published by Mehmet Gümrah. By joining the online features you accept them. If you do not accept them, do not join; you can play without going online.</p>
      <p>The game is meant for ages 13 and up. If you are under 18, ask a parent before you buy anything.</p>

      <h2>Nickname rules</h2>
      <p>Other players see your nickname. A nickname must not contain:</p>
      <ul>
        <li>insults, profanity, harassment or threats;</li>
        <li>hate speech (demeaning people for race, religion, language, gender, sexual orientation, disability and the like);</li>
        <li>sexual content;</li>
        <li>someone else’s name, or anything that pretends to be another person (or to speak for us);</li>
        <li>personal information such as a real name, phone number, address or email, yours or anyone’s;</li>
        <li>advertising, links or sales offers;</li>
        <li>praise of, or calls to, anything illegal.</li>
      </ul>

      <h2>Fair play</h2>
      <p>Do not cheat, modify the game or its save, play it with bots or automation tools, profit from a bug, send requests to the server from outside the game or stop others from playing.</p>

      <h2>Blocking and reporting</h2>
      <ul>
        <li>You can hide a player in the ranking and in the market.</li>
        <li>You can block a player from friend requests and your friend list.</li>
        <li>Report an offensive name with the “Report” button in the game or by writing to <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>.</li>
      </ul>

      <h2>If the rules are broken</h2>
      <p>Without warning we may do one or more of these: change the nickname, delete scores, close the online account. Closing an account deletes its data on the server (ranking, cloud save, friends, market listings, gift box, trade money). If you think we made a mistake, write to us.</p>

      <h2>Game money and items</h2>
      <p>Coins, trade money, materials and items are for use in the game only. They have no real-world value, cannot be cashed out, and must not be bought or sold for real money or for anything outside the game. The market in the game works with trade money only.</p>

      <h2>Purchases and refunds</h2>
      <p>Real-money purchases are handled by Google Play (the App Store on iPhone); payment and refunds follow that store’s rules. Your legal rights as a consumer are not affected. Purchased coins and chest items are added to the game save on your device; back up your save before deleting the game or changing phones, or they may be lost.</p>

      <h2>Promo codes (Android)</h2>
      <p>Codes must not be sold. A code works once per account. Each code has a limited total number of uses, may expire, and we may close it. Items from a code cannot be traded.</p>

      <h2>The online service</h2>
      <p>The online features are free and we cannot promise they will always work. We may change, pause or close them; if we close them, data on the server may be deleted too. Your legal rights are not affected.</p>

      <h2>Changes</h2>
      <p>If we change these terms we will update this page and its date.</p>

      <h2>Privacy and contact</h2>
      <p>What we store is described in the <a href="/en/games/arena2d/privacy/">privacy policy</a>.</p>
      <p><strong>Developer:</strong> Mehmet Gümrah · <strong>Email:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a></p>
    </PrivacyDocument>
  );
}
