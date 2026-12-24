import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/arena2d/terms",
  title: "Baron’s City Kullanım Koşulları",
  description:
    "Baron’s City kullanım koşulları: takma ad kuralları, adil oyun, satın alma ve promosyon kodları."
});

// Source: Release/15-KULLANIM-KOSULLARI-TASLAK.md in the game repo. The game's JOIN screen links to the English page.
export default function TurkishArena2dTermsPage() {
  return (
    <PrivacyDocument locale="tr" app="arena2d-terms">
      <h2>Kısaca</h2>
      <p>Bu koşullar Baron’s City oyunu içindir. Oyunu yayınlayan Mehmet Gümrah’tır. Çevrimiçi özelliklere katılırken bu koşulları kabul edersiniz. Kabul etmiyorsanız katılmayın; çevrimiçine katılmadan da oynayabilirsiniz.</p>
      <p>Oyun 13 yaş ve üzeri içindir. 18 yaşından küçükseniz satın almadan önce anne babanızdan izin alın.</p>

      <h2>Takma ad kuralları</h2>
      <p>Takma adınız diğer oyunculara görünür. Takma adda şunlar yasaktır:</p>
      <ul>
        <li>hakaret, küfür, taciz ya da tehdit;</li>
        <li>nefret söylemi (ırk, din, dil, cinsiyet, cinsel yönelim, engellilik ve benzeri nedenlerle aşağılama);</li>
        <li>cinsel içerik;</li>
        <li>başkasının adını kullanmak ya da başkasıymış gibi davranmak (bizim adımıza konuşuyormuş gibi görünmek dahil);</li>
        <li>gerçek ad, telefon, adres, e-posta gibi kişisel bilgiler (sizin ya da başkasının);</li>
        <li>reklam, bağlantı ya da satış duyurusu;</li>
        <li>yasa dışı bir şeyi öven ya da yapmaya çağıran sözler.</li>
      </ul>

      <h2>Adil oyun</h2>
      <p>Şunlar yasaktır: hile yapmak, oyunu ya da kaydını değiştirmek, oyunu botla ya da otomatik araçla oynatmak, bir hatadan kazanç sağlamak, sunucuya oyun dışından istek göndermek ve başkalarının oynamasını engellemek.</p>

      <h2>Engelleme ve bildirme</h2>
      <ul>
        <li>Sıralamada ve pazarda bir oyuncuyu gizleyebilirsiniz.</li>
        <li>Arkadaşlık istekleri ve arkadaş listesinden bir oyuncuyu engelleyebilirsiniz.</li>
        <li>Uygunsuz bir adı oyundaki “Bildir” düğmesiyle ya da <a href="mailto:support@mgumrah.com">support@mgumrah.com</a> adresine yazarak bize bildirebilirsiniz.</li>
      </ul>

      <h2>Kurallar çiğnenirse</h2>
      <p>Uyarmadan şunlardan birini ya da birkaçını yapabiliriz: takma adı değiştirmek, skorları silmek, çevrimiçi hesabı kapatmak. Hesap kapatılınca sunucudaki veriler (sıralama, bulut kaydı, arkadaşlar, pazar ilanları, hediye kutusu, takas parası) silinir. Bir yanlışlık olduğunu düşünüyorsanız bize yazın.</p>

      <h2>Oyun parası ve eşyalar</h2>
      <p>Oyun parası, takas parası, malzemeler ve eşyalar yalnız oyun içinde kullanılır. Gerçek parasal değerleri yoktur, paraya çevrilemez ve gerçek para ya da oyun dışında bir şey karşılığında alınıp satılamaz. Oyundaki pazar yalnız takas parası ile çalışır.</p>

      <h2>Satın alma ve iade</h2>
      <p>Gerçek parayla satın almaları Google Play (iPhone’da App Store) alır; ödeme ve iade o mağazanın kurallarına göre yapılır. Tüketici olarak yasal haklarınız saklıdır. Satın alınan para ve sandık eşyaları cihazınızdaki oyun kaydına eklenir; oyunu silmeden ya da telefon değiştirmeden önce kaydınızı yedekleyin, yoksa kaybolabilir.</p>

      <h2>Promosyon kodları (Android)</h2>
      <p>Kodlar satılamaz. Bir kod her hesapta bir kez kullanılır. Kodların toplam kullanım sayısı sınırlıdır, süresi olabilir ve bir kodu kapatabiliriz. Koddan çıkan eşyalar takas edilemez.</p>

      <h2>Çevrimiçi hizmet</h2>
      <p>Çevrimiçi özellikler ücretsizdir ve kesintisiz çalışacağına söz veremeyiz. Özellikleri değiştirebilir, ara verebilir ya da kapatabiliriz; kapatırsak sunucudaki veriler de silinebilir. Yasal haklarınız saklıdır.</p>

      <h2>Değişiklikler</h2>
      <p>Bu koşulları değiştirirsek bu sayfayı ve tarihini güncelleriz.</p>

      <h2>Gizlilik ve iletişim</h2>
      <p>Hangi verileri sakladığımız <a href="/tr/games/arena2d/privacy/">gizlilik politikasında</a> yazar.</p>
      <p><strong>Geliştirici:</strong> Mehmet Gümrah · <strong>E-posta:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a></p>
    </PrivacyDocument>
  );
}
