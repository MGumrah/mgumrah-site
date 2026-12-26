import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/minikparmak/privacy",
  title: "MinikParmak Gizlilik Politikası",
  description:
    "MinikParmak çocuk uygulaması için gizlilik politikası. Hesap, reklam, satın alma ve analitik yok; sizin ve çocuğunuzun hiçbir bilgisi toplanmaz."
});

// Google Play ve App Store'a bildirilen gizlilik adresi. Veri güvenliği formu ve App Privacy cevaplarıyla ("veri
// toplanmıyor") AYNI olmalıdır: uygulamaya ağ erişimi, SDK ya da yeni izin eklenirse bu metni, İngilizce karşılığını ve
// iki mağazanın formlarını birlikte güncelleyin. Kaynak kopya: MinikParmak deposu, magaza/site/.
export default function TurkishMinikParmakPrivacyPage() {
  return (
    <PrivacyDocument locale="tr" app="minikparmak">
      <h2>Özet</h2>
      <p>
        MinikParmak sizin ya da çocuğunuz hakkında <strong>hiçbir kişisel veri toplamaz ve paylaşmaz</strong>. Hesap,
        reklam, uygulama içi satın alma, analitik ve izleme yoktur. Uygulamanın bilgi göndereceği, bize ait bir sunucu
        da yoktur.
      </p>

      <h2>Yalnızca cihazınızda saklanan bilgiler</h2>
      <ul>
        <li>
          <strong>Ayarlar:</strong> dil, yaş grubu, günlük oyun süresi, ses tercihleri, gizlenen oyunlar, kullanılan
          oyun süresi ve her oyunun zorluk basamağı.
        </li>
        <li>
          <strong>Aile albümü (isteğe bağlı):</strong> ebeveyn fotoğraf ekler ve isimleri kendi sesiyle kaydederse
          uygulama, fotoğrafın küçültülmüş bir kopyasını ve ses kaydını kendi alanında tutar. Bunlar bize ya da başka
          birine asla gönderilmez.
        </li>
      </ul>
      <p>
        Bir fotoğrafı ve kaydını ebeveyn ayarlarından istediğiniz zaman silebilirsiniz. Uygulamayı silerseniz
        yukarıdakilerin hepsi silinir. Cihazınızın kendi yedeklemesi açıksa bir kopya, sizin denetiminizdeki o yedekte
        kalabilir.
      </p>

      <h2>İzinler</h2>
      <p>
        <strong>Mikrofon:</strong> yalnızca ebeveyn aile albümünde kayıt düğmesine dokunduğunda istenir. İzin
        vermezseniz uygulama eksiksiz çalışmaya devam eder. <strong>Fotoğraflar:</strong> resimleri sistemin kendi
        seçicisiyle tek tek siz seçersiniz; uygulama arşivinizin geri kalanını göremez. Uygulama konumunuzu,
        kişilerinizi, kameranızı ve reklam kimliğinizi kullanmaz.
      </p>

      <h2>İnternet kullanımı</h2>
      <p>
        Oyunlar internetsiz çalışır. Google Play sürümünde Türkçe ve İngilizce dışındaki dillerin seslendirmesi, dil
        seçildiğinde ya da cihaz zaten o dildeyse bir kez indirilir. İndirmeyi, uygulamayı dağıtan Google Play{" "}
        <a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a>’na göre yapar; bize bununla ilgili
        bilgi gelmez. Google ve Apple bize yükleme sayısı gibi, kimseyi tanıtmayan toplu mağaza rakamları gösterebilir.
      </p>

      <h2>Çocukların gizliliği</h2>
      <p>
        MinikParmak 1-5 yaş arası çocuklar için yapılmıştır ve ebeveynle birlikte kullanılır. Kişisel veri
        toplanmadığı için çocuğun verebileceği bir bilgi yoktur. Ayarlar ve aile albümü ebeveyn kapısının arkasındadır.
        Uygulamada başka uygulamalara ya da sitelere bağlantı ve başkalarıyla iletişim kurma yolu yoktur.
      </p>

      <h2>Haklarınız</h2>
      <p>
        Türkiye’de KVKK, Avrupa’da GDPR ve ABD’de COPPA gibi yasalar kişisel verileriniz üzerinde size haklar tanır.
        Sizinle ya da çocuğunuzla ilgili hiçbir veri tutmadığımız için gösterecek, düzeltecek ya da silecek bir
        kaydımız yoktur; her şey kendi cihazınızda, sizin denetiminizdedir. Bize yazarsanız e-posta adresinizi ve
        iletinizi yalnızca yanıt vermek için kullanır, isterseniz sileriz.
      </p>

      <h2>Değişiklikler</h2>
      <p>
        Uygulamanın verilerle ilgili çalışma şekli değişirse bu sayfa o sürüm yayımlanmadan önce güncellenir ve
        yukarıdaki yürürlük tarihi değişir.
      </p>

      <h2>İletişim</h2>
      <p>
        <strong>Geliştirici / Veri sorumlusu:</strong> Mehmet Gümrah
        <br />
        <strong>E-posta:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>
        <br />
        <strong>Web:</strong> <a href="https://mgumrah.com">mgumrah.com</a>
      </p>
    </PrivacyDocument>
  );
}
