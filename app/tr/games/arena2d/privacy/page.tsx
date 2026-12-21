import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/arena2d/privacy",
  title: "Baron’s City Gizlilik Politikası",
  description:
    "Baron’s City oyunu için gizlilik politikası. Baron’s City sizden veri toplamaz: hesap, reklam, satın alma ve takip yoktur; ilerlemeniz cihazınızda kalır."
});

// App Store'a bildirilen gizlilik adresi (oyundaki GİZLİLİK POLİTİKASI düğmesi de buraya açılır: oyun deposunda
// AppLinks.PrivacyPolicyUrl). Bu metin ilk (sade) sürümü anlatır: hesap, reklam, satın alma ve çevrimiçi özellik yok;
// App Store Connect'teki App Privacy cevabı da "veri toplanmıyor" olmalıdır. Oyuna reklam, satın alma ya da çevrimiçi
// özellik eklenirse (oyun deposunda ReleaseScope.cs) bu metni, İngilizce karşılığını, privacy-content.tsx'teki girişi,
// destek sayfasını ve App Privacy cevaplarını o sürüm yayınlanmadan ÖNCE birlikte güncelleyin.
export default function TurkishArena2dPrivacyPage() {
  return (
    <PrivacyDocument locale="tr" app="arena2d">
      <h2>Özet</h2>
      <p>
        <strong>Baron’s City sizden veri toplamaz.</strong> Hesap açmanız gerekmez, oyunda reklam ve satın alma yoktur,
        sizi takip etmeyiz. Oyun internet bağlantısı olmadan çalışır.
      </p>

      <h2>Cihazınızda saklananlar</h2>
      <p>
        Oyun ilerlemeniz, eşyalarınız, skorlarınız ve ayarlarınız yalnızca kendi cihazınızda saklanır; bize
        gönderilmez. Uygulamayı silince bu bilgiler de silinir. Cihaz yedeklemesi (örneğin iCloud ya da Google
        yedeklemesi) açıksa yedeğinize girebilir; o yedek Apple’ın ya da Google’ın gizlilik politikasına tabidir.
      </p>
      <p>
        Oyun, hangi dilde açılacağını seçmek için cihazınızın dil ayarını okur. Bu bilgi cihazınızdan çıkmaz.
      </p>

      <h2>İzinler</h2>
      <p>Oyun kamera, mikrofon, konum, rehber ya da fotoğraf izni istemez.</p>

      <h2>Apple ve Google</h2>
      <p>
        Uygulamayı App Store’dan ya da Google Play’den indirirsiniz. İndirme bilgileri ve (cihaz ayarlarınızda izin
        verdiyseniz) Apple’ın ya da Google Play’in geliştiricilerle paylaştığı çökme raporları Apple’ın ya da
        Google’ın gizlilik politikasına tabidir.
      </p>
      <p>
        Test sürümüne (TestFlight ya da Google Play kapalı testi) katılırsanız bu araçlardan gönderdiğiniz geri
        bildirimi, Google test grubuna katılırsanız e-posta adresinizi görürüz. Bunları yalnızca testi yürütmek için
        kullanırız.
      </p>

      <h2>Bize yazarsanız</h2>
      <p>
        <a href="mailto:support@mgumrah.com">support@mgumrah.com</a> adresine yazarsanız e-posta adresinizi ve
        yazdıklarınızı yalnızca size cevap vermek için kullanırız. İsterseniz sileriz.
      </p>

      <h2>Çocuklar</h2>
      <p>Hiçbir yaş grubundan kişisel veri toplamayız.</p>

      <h2>Değişiklikler</h2>
      <p>
        İleride oyuna reklam, satın alma ya da çevrimiçi özellik eklersek, bu sayfayı o sürüm yayınlanmadan önce
        güncelleriz.
      </p>

      <h2>İletişim</h2>
      <p>
        <strong>Geliştirici:</strong> Mehmet Gümrah<br />
        <strong>E-posta:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>
        <br />
        <strong>Web:</strong> <a href="https://mgumrah.com">mgumrah.com</a>
      </p>
    </PrivacyDocument>
  );
}
