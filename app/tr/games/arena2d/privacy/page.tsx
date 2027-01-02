import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/arena2d/privacy",
  title: "Baron’s City Gizlilik Politikası",
  description:
    "Baron’s City gizlilik politikası: hesapsız oynanır, reklam ve takip yoktur; Android’de isteğe bağlı çevrimiçi özelliklerde hangi verilerin ne kadar saklandığı."
});

// Metnin kaynağı oyun deposu: Release/09-GIZLILIK-TASLAK.md. Oyun yeni veri toplarsa bu sayfayı İngilizce karşılığıyla
// birlikte o sürümden ÖNCE güncelleyin.
export default function TurkishArena2dPrivacyPage() {
  return (
    <PrivacyDocument locale="tr" app="arena2d">
      <h2>Kısaca</h2>
      <p>Baron’s City (eski adıyla ARENA 2D) hesap açmadan oynanır. Reklam yoktur, sizi takip etmeyiz. İsteğe bağlı satın alma vardır.</p>
      <ul>
        <li><strong>iPhone ve iPad:</strong> çevrimiçi özellik yoktur; oyun ilerlemeniz bize gönderilmez.</li>
        <li><strong>Android:</strong> yalnız siz isterseniz çevrimiçi özelliklere katılırsınız (takma ad, arkadaşlar, sıralama, bulut kaydı, hediye, pazar). Katılırsanız aşağıda yazılanlar sunucumuzda saklanır. KATIL’a basmadan ya da Google ile girişi seçmeden sunucumuza bir şey gönderilmez.</li>
      </ul>
      <p>Gerçek adınızı, adresinizi, telefon numaranızı ya da konumunuzu istemeyiz; e-posta adresinizi oyunda kaydetmeyiz.</p>

      <h2>Cihazınızda saklananlar</h2>
      <p>İlerlemeniz, eşyalarınız ve ayarlarınız cihazınızda saklanır. Oyunu silince bunlar da silinir. Cihaz yedeklemesi (Google ya da iCloud) açıksa yedeğinizde kalabilir ve oyunu yeniden kurunca geri gelebilir.</p>
      <p>Oyun, açılacağı dili seçmek için cihazınızın dil ayarını okur. Kamera, mikrofon, konum, rehber ya da fotoğraf izni istemez.</p>

      <h2>Çevrimiçi özelliklerde sakladıklarımız (yalnız Android)</h2>
      <ul>
        <li>rastgele üretilen bir oyuncu kimliği; giriş anahtarınızın ve kurtarma kodunuzun yalnız özeti (kendileri saklanmaz);</li>
        <li>yazdığınız takma ad, hesabın açıldığı ve son güncellendiği zaman;</li>
        <li>karakterinizin görünümü ve gücü (seviye, can, hasar, atış hızı);</li>
        <li>haftalık en iyi koşularınız (oda, süre, zorluk) ve ne kadar ilerlediğinizin kaydı (hileye karşı);</li>
        <li>oyun kaydınızın yedeği ve bir önceki yedek (ilerleme, altın, eşyalar, görevler, seçtiğiniz karakter);</li>
        <li>arkadaşlarınız, gönderdiğiniz ve size gelen istekler, engelledikleriniz;</li>
        <li>takas: sunucunun ürettiği eşyalar, satış ilanlarınız, hediye kutunuz, takas paranız, günlük işlem sayılarınız;</li>
        <li>kullandığınız promosyon kodları ve kullanım zamanı;</li>
        <li>bildirimleri açarsanız: telefonunuza bildirim göndermeye yarayan cihaz belirteci, bildirim dili ve kısa süreli gönderim kaydı (türü, zamanı, hangi oyuncudan kaynaklandığı);</li>
        <li>ana menüde en son ne zaman çevrimiçi olduğunuz ve oyunun ağ sürümü (arkadaşınızın sizi takıma çağırabilmesi için);</li>
        <li>takım davetleriniz, takımınız ve birlikte oynadığınız geçici oda (iki oyuncunun kimliği ve takma adı).</li>
      </ul>

      <h2>Başka oyuncular ne görür</h2>
      <ul>
        <li><strong>Herkes:</strong> haftalık sıralamada takma adınızı, ulaştığınız odayı, zorluğu ve süreyi.</li>
        <li><strong>Pazarda:</strong> satışa koyduğunuz eşyayla birlikte takma adınızı.</li>
        <li><strong>Arkadaşlık isteği gönderdiğiniz kişi:</strong> takma adınızı.</li>
        <li><strong>Kabul ettiğiniz arkadaşlar:</strong> ayrıca karakterinizin görünümünü ve gücünü, en ileri odanızı ve haftalık sıranızı. Sizi yoldaş olarak çağırabilirler.</li>
        <li><strong>Takım arkadaşınız:</strong> ana menüde olup olmadığınızı ve birlikte oynarken karakterinizi, hareketlerinizi, eşyalarınızın etkisini.</li>
      </ul>
      <p>Takma ad olarak gerçek adınızı yazmayın. Uygunsuz bir ad görürseniz oyuncuyu gizleyebilir, engelleyebilir ya da bize bildirebilirsiniz. “Bildir” e-posta uygulamanızı açar; gönderip göndermemek size kalır.</p>

      <h2>Google ile giriş (isteğe bağlı)</h2>
      <p>Giriş yaparsanız kaydınızı başka bir Android cihaza getirebilirsiniz; hediye göndermek için de giriş gerekir. Giriş penceresini Google açar; şifrenizi biz görmeyiz. Google’ın bize verdiği kimlik belirtecinde adınız ve e-posta adresiniz de bulunabilir. Sunucumuz belirteci doğrular ve yalnız Google kullanıcı numaranızın geri döndürülemeyen özetini saklar; adınızı, e-postanızı ve fotoğrafınızı kaydetmez.</p>

      <h2>Bildirimler (isteğe bağlı, yalnız Android)</h2>
      <p>Bildirimleri yalnız siz açarsanız göndeririz: arkadaşlık isteği ve kabulü, hediye, satılan eşya, oyuna ya da takıma çağrı ve en çok günde bir hatırlatma.</p>
      <p>Bildirimler Google’ın Firebase Cloud Messaging hizmetiyle gönderilir. Bunun için Google cihazınıza bir belirteç verir; bildirimin metni (içinde sizi çağıran ya da size hediye gönderen oyuncunun takma adı olabilir) Google üzerinden geçer.</p>
      <p>İstediğiniz zaman oyunda <strong>AYARLAR › BİLDİRİMLER</strong>’den ya da telefonunuzun ayarlarından kapatabilirsiniz. Oyundan kapattığınızda belirteci sunucumuzdan sileriz; telefon ayarlarından kapattığınızda oyunu bir sonraki açışınızda silinir.</p>

      <h2>Birlikte oynama (isteğe bağlı, yalnız Android)</h2>
      <p>Bir arkadaşınızla oynarken iki telefon arasındaki oyun verisi (hareket, atış, can gibi) sunucumuz üzerinden karşı tarafa iletilir; bu akışı kaydetmeyiz. Oyunda sesli ya da yazılı sohbet yoktur.</p>

      <h2>Satın alma</h2>
      <p>Ödemeyi Google Play (iPhone’da App Store) alır; kart bilginiz bize gelmez. Mağaza, geliştirici panelinde bize sipariş bilgisini (sipariş numarası, ürün, tutar, ülke) gösterir.</p>
      <p>Android’de çevrimiçi hesabınız varken sandık satın alırsanız mağazanın imzalı makbuzu doğrulama için sunucumuza gider. Sunucuda yalnız satın alma numarasının özeti, hesabınız, sandıktan çıkanlar ve tarih saklanır.</p>

      <h2>IP adresi ve teknik veriler</h2>
      <p>IP adresinizin kendisini kaydetmeyiz. Kötüye kullanımı önlemek için ondan üretilen kısa bir özeti istek saymakta kullanırız; bu sayaçlar genellikle bir saat içinde silinir.</p>

      <h2>Kimlerden hizmet alıyoruz</h2>
      <ul>
        <li><strong>Cloudflare:</strong> çevrimiçi özelliklerin sunucusu ve veritabanı. Veriler yurt dışındaki sunucularda tutulabilir.</li>
        <li><strong>Google ve Apple:</strong> uygulama mağazası, ödeme; Android’de ayrıca Google ile giriş ve bildirimler (Firebase Cloud Messaging). Mağazaların paylaştığı çökme raporlarını görebiliriz.</li>
        <li><strong>Unity:</strong> oyun motoru ve satın alma kitaplığı. Unity’ye göre satın alma kitaplığı teknik tanı ve başarım verisi gönderebilir.</li>
      </ul>
      <p>Verilerinizi satmayız ve reklam için kimseyle paylaşmayız.</p>

      <h2>Ne kadar saklıyoruz</h2>
      <ul>
        <li>Takma ad, kayıt yedeği, arkadaşlar, skorlar (eski haftalar dahil), takas verileri: hesabınızı silene kadar.</li>
        <li>Koşu kimlikleri yaklaşık 14 gün, işlem tekrar kayıtları yaklaşık 7 gün.</li>
        <li>IP özetli sayaçlar: genellikle en çok bir saat.</li>
        <li>Hesap silindikten sonra veritabanı yedeklerinde: en çok 30 gün.</li>
        <li>Doğrulanmış satın almanın özeti: süresiz (hesapla bağı silinir).</li>
        <li>Bildirim belirteci: bildirimleri kapatana, hesabınızı silene ya da Google belirtecin geçersiz olduğunu bildirene kadar. Gönderim kayıtları yaklaşık 2 gün.</li>
        <li>Son çevrimiçi zamanı: hesabınızı silene kadar (her girişte yenisi eskisinin yerine yazılır).</li>
        <li>Takım davetleri, takım ve oda bilgileri: kullanılmadığında genellikle bir gün içinde.</li>
      </ul>

      <h2>Silme ve haklarınız</h2>
      <p>Oyun içinden: <strong>ÇEVRİMİÇİ › KAYIT › “ÇEVRİMİÇİ VERİLERİMİ SİL”</strong>. Oyun yüklü değilse <a href="/tr/games/arena2d/delete-account/">hesap silme sayfasındaki</a> yolu kullanın.</p>
      <p>Verilerinize erişmek, düzeltilmesini ya da silinmesini istemek için (örneğin KVKK ve GDPR kapsamında) bize yazın.</p>

      <h2>Test sürümü ve e-posta</h2>
      <p>Test sürümüne (TestFlight ya da Google Play testi) katılırsanız gönderdiğiniz geri bildirimi, Google test grubuna katılırsanız e-posta adresinizi görürüz; yalnız testi yürütmek için kullanırız. Bize e-posta yazarsanız adresinizi ve yazdıklarınızı size cevap vermek için kullanırız; isterseniz sileriz.</p>

      <h2>Çocuklar</h2>
      <p>Oyun 13 yaş ve üzeri içindir. Çocuğunuz oynuyorsa takma ad olarak gerçek adını yazmamasını söyleyin. Bir çocuğun verisinin silinmesini isterseniz bize yazın.</p>

      <h2>Değişiklikler</h2>
      <p>Oyuna yeni veri toplayan bir özellik ya da reklam eklersek bu sayfayı o sürüm yayınlanmadan önce güncelleriz.</p>

      <h2>İletişim</h2>
      <p><strong>Geliştirici:</strong> Mehmet Gümrah · <strong>E-posta:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a> · <strong>Web:</strong> <a href="https://mgumrah.com">mgumrah.com</a></p>
    </PrivacyDocument>
  );
}
