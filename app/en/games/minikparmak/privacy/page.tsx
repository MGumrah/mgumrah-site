import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/games/minikparmak/privacy",
  title: "MinikParmak Privacy Policy",
  description:
    "Privacy policy for the MinikParmak children’s app. No account, no ads, no purchases, no analytics; nothing about you or your child is collected."
});

// The privacy address given to Google Play and the App Store. It must match the Data safety form and App Privacy
// answers ("no data collected"): if the app ever adds a network call, an SDK or a new permission, update this text, its
// Turkish twin and both store forms together. Source copy: the MinikParmak repo, magaza/site/.
export default function EnglishMinikParmakPrivacyPage() {
  return (
    <PrivacyDocument locale="en" app="minikparmak">
      <h2>Summary</h2>
      <p>
        MinikParmak <strong>does not collect or share any personal data</strong> about you or your child. There is no
        account, no advertising, no in-app purchase, no analytics and no tracking. The app has no server of ours to
        send anything to.
      </p>

      <h2>Information stored only on your device</h2>
      <ul>
        <li>
          <strong>Settings:</strong> language, age group, daily play time, sound choices, hidden games, how much play
          time has been used and the difficulty step of each game.
        </li>
        <li>
          <strong>Family album (optional):</strong> if a parent adds photos and records names in their own voice, the
          app keeps a smaller copy of the photo and the recording in its own storage. They are never sent to us or to
          anyone else.
        </li>
      </ul>
      <p>
        You can delete a photo and its recording at any time in the parent settings. Deleting the app deletes
        everything above. If you have turned on your device’s own backup, a copy may remain in that backup under your
        control.
      </p>

      <h2>Permissions</h2>
      <p>
        <strong>Microphone:</strong> requested only when a parent taps the record button in the family album. The app
        works fully if you decline. <strong>Photos:</strong> you choose individual pictures with the system’s own
        picker; the app cannot see the rest of your library. The app does not use your location, contacts, camera or
        advertising identifier.
      </p>

      <h2>Internet use</h2>
      <p>
        The games work offline. In the Google Play version, the narration for languages other than Turkish and
        English is downloaded once, when the language is chosen or when the device is already set to it. Google Play
        performs this download as part of delivering the app, under the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>; we receive no information about it.
        Google and Apple may also give us aggregate store figures, such as the number of installs, which do not
        identify anyone.
      </p>

      <h2>Children’s privacy</h2>
      <p>
        MinikParmak is made for children aged 1 to 5 and is used together with a parent. Because no personal data is
        collected, there is nothing for a child to submit. Settings and the family album are behind a parental gate.
        The app contains no links to other apps or websites and no way to communicate with other people.
      </p>

      <h2>Your rights</h2>
      <p>
        Laws such as KVKK in Türkiye, the GDPR in Europe and COPPA in the United States give you rights over personal
        data. We hold no data about you or your child, so there is nothing for us to show, correct or delete; you
        control everything on your own device. If you write to us, we use your email address and message only to reply,
        and we delete them on request.
      </p>

      <h2>Changes</h2>
      <p>
        If the way the app handles data changes, this page is updated before that version is released and the effective
        date above is changed.
      </p>

      <h2>Contact</h2>
      <p>
        <strong>Developer / data controller:</strong> Mehmet Gümrah
        <br />
        <strong>Email:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>
        <br />
        <strong>Website:</strong> <a href="https://mgumrah.com">mgumrah.com</a>
      </p>
    </PrivacyDocument>
  );
}
