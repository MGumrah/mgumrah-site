import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/apps/tomar/privacy",
  title: "Tomar Gizlilik Politikası",
  description: "Tomar PDF uygulamasının Windows, Mac, iPhone, iPad ve Android sürümleri için gizlilik politikası: cihazda kalan veriler ve isteğe bağlı yapay zeka."
});

export default function TurkishTomarPrivacyPage() {
  return (
    <PrivacyDocument locale="tr" app="tomar">
      <h2>Özet</h2>
      <p>
        Tomar&rsquo;da hesap, reklam, izleme, analitik ya da telemetri{" "}<strong>yoktur</strong>.
        Geliştiricinin belgelerinizi ya da kullanım bilgilerinizi alan bir sunucusu yoktur.
        PDF&rsquo;leriniz cihazınızda açılır, düzenlenir ve kaydedilir.
      </p>
      <p>
        Tek istisna, iPhone, iPad ve Android sürümlerindeki{" "}<strong>isteğe bağlı yapay
        zeka</strong>{" "}özelliğidir. Siz kurup onay vermedikçe çalışmaz. Kullandığınızda belgenin
        yazısı ve isteğiniz, sizin seçtiğiniz hizmete gönderilir. Windows ve Mac sürümlerinde bu özellik
        yoktur.
      </p>

      <h2>Platformlara göre internet kullanımı</h2>
      <ul>
        <li>
          <strong>Windows ve Mac:</strong>{" "}Uygulama internet bağlantısı kurmaz. Güncelleme
          denetimi, sürüm sorgusu ya da analitik ucu yoktur.
        </li>
        <li>
          <strong>iPhone ve iPad:</strong>{" "}Yalnızca isteğe bağlı yapay zeka kullanıldığında
          Anthropic&rsquo;in Claude hizmetine bağlanır.
        </li>
        <li>
          <strong>Android:</strong>{" "}Yalnızca isteğe bağlı yapay zeka kullanıldığında bağlanır:
          Claude hizmetine ya da adresini sizin yazdığınız kendi sunucunuza. &ldquo;Bağlantıyı
          dene&rdquo; düğmesi de yazdığınız sunucuya model listesini sorar; bu sırada belge gönderilmez.
          İnternet izni yalnızca bunun için istenir.
        </li>
      </ul>
      <p>
        Uygulamadaki gizlilik politikası bağlantısına dokunursanız bu sayfa tarayıcınızda açılır.
      </p>

      <h2>Cihazınızda kalan veriler</h2>
      <h3>Bütün sürümler</h3>
      <ul>
        <li>
          <strong>Belgeleriniz.</strong>{" "}Yalnızca sizin başlattığınız işlemler için kullanılır.
          Kaydettiğiniz dosyalar seçtiğiniz konuma yazılır; paylaştığınız dosya seçtiğiniz uygulamaya
          verilir.
        </li>
        <li>
          <strong>Yazı tanıma.</strong>{" "}Taranmış sayfalardaki yazı cihazınızda tanınır; görüntü ya
          da yazı internete gönderilmez.
        </li>
        <li>
          <strong>Uygulama ayarları.</strong>{" "}Örneğin görünüm tercihi.
        </li>
      </ul>
      <h3>iPhone, iPad ve Android</h3>
      <ul>
        <li>
          <strong>Son dosyalar listesi.</strong>{" "}En çok 20 dosyanın adı, konumu ve açılma zamanı.
          Kaynağı kalıcı erişim vermeyen dosyaların (örneğin mesajla gelenlerin) bir kopyası uygulamanın
          özel alanında tutulabilir.
        </li>
        <li>
          <strong>Kaydedilmemiş işiniz.</strong>{" "}Kaldığınız yerden sürdürebilmeniz için uygulamanın
          özel alanında durur.
        </li>
        <li>
          <strong>İmzalarınız.</strong>{" "}Çizdiğiniz imzalar uygulamanın özel alanında saklanır.
        </li>
        <li>
          <strong>Yapay zeka ayarları.</strong>{" "}Claude API anahtarınız iPhone ve iPad&rsquo;de
          Anahtar Zinciri&rsquo;nde, Android&rsquo;de Android Keystore ile şifrelenmiş olarak saklanır.
          Android&rsquo;de kendi sunucunuzun adresi, model adı ve verdiğiniz onay da cihazda durur.
        </li>
      </ul>
      <p>
        Son dosyalar, dosya kopyaları, kaydedilmemiş iş ve imzalar cihaz yedeklerine katılmaz.
      </p>
      <h3>Windows ve Mac</h3>
      <ul>
        <li>
          <strong>Kaldığınız sayfa.</strong>{" "}En çok 40 belgenin dosya yolu ve son bakılan sayfası,
          kullanıcı hesabınızın ayarlarında tutulur.
        </li>
        <li>
          <strong>Bellek günlüğü.</strong>{" "}Uygulamanın bellek kullanımını yazan, boyutu sınırlı bir
          günlük dosyası bilgisayarınızda durur. Belge içeriği yazılmaz ve günlük gönderilmez.
        </li>
        <li>
          <strong>Parolalar.</strong>{" "}Açtığınız belgenin parolası diske ya da ayarlara yazılmaz.
        </li>
      </ul>

      <h2>İsteğe bağlı yapay zeka</h2>
      <p>
        Bu özellik, yazdığınız isteğe göre düzeltme önerisi almanız içindir. İlk gönderimden önce neyin
        nereye gideceğini açıklayan bir pencere çıkar; onaylamazsanız hiçbir şey gönderilmez. Öneriler
        siz seçip uygulamadıkça belgenizi değiştirmez.
      </p>
      <h3>Claude (iPhone, iPad ve Android)</h3>
      <ul>
        <li>
          <strong>Ne gönderilir:</strong>{" "}Belgenin yazısı, yazdığınız istek ve kimlik doğrulama
          için kendi API anahtarınız. Uzun belgelerde yalnızca bulunduğunuz sayfanın çevresindeki yazı
          gider. PDF dosyasının kendisi ve dosya adı gönderilmez. Her internet bağlantısında olduğu gibi
          IP adresiniz karşı tarafça görülür.
        </li>
        <li>
          <strong>Kime gider:</strong>{" "}Doğrudan, şifreli bağlantıyla (HTTPS) Anthropic&rsquo;e.
          Geliştiricinin sunucusundan geçmez. Bu, verinin yurt dışına aktarılması anlamına gelebilir.
        </li>
        <li>
          <strong>Ne kadar saklanır:</strong>{" "}Anthropic&rsquo;in açıklamasına göre gönderilenler ve
          yanıtlar genellikle 30 güne kadar saklanır; kullanım kurallarının ihlali ya da yasal
          yükümlülük gibi durumlarda bu süre uzayabilir. Geçerli olan Anthropic&rsquo;in kendi
          koşullarıdır:{" "}<a href="https://www.anthropic.com/legal/privacy">Anthropic gizlilik
          politikası</a>.
        </li>
      </ul>
      <h3>Kendi sunucunuz (yalnızca Android)</h3>
      <ul>
        <li>
          <strong>Ne gönderilir:</strong>{" "}Belgenin yazısı (uzun belgelerde bulunduğunuz sayfanın
          çevresi) ve yazdığınız istek.
        </li>
        <li>
          <strong>Kime gider:</strong>{" "}Yalnızca sizin yazdığınız sunucu adresine. Anthropic&rsquo;e
          ya da geliştiriciye gitmez. Saklama süresini sunucuyu işleten belirler.
        </li>
        <li>
          <strong>Güvenlik:</strong>{" "}Adres &ldquo;http://&rdquo; ile başlıyorsa bağlantı
          şifresizdir ve aynı ağdaki başkaları yazıyı görebilir. Yalnızca güvendiğiniz bir ağ üzerinden
          kullanın.
        </li>
      </ul>
      <p>
        Gizli bilgi ya da başkalarına ait kişisel veri içeren belgelerde bu özelliği kullanmadan önce
        düşünün.
      </p>

      <h2>Onayı geri alma</h2>
      <ul>
        <li>
          <strong>Android:</strong>{" "}{" "}<strong>Ayarlar &gt; Yapay zeka</strong>{" "}bölümündeki
          {" "}<strong>Onayı geri al</strong>{" "}düğmesine dokunun. Claude ve kendi sunucunuz için
          ayrı düğme vardır; düğme yalnızca onay verdiyseniz görünür. Claude anahtarını silmek de Claude
          onayını kaldırır.
        </li>
        <li>
          <strong>iPhone ve iPad:</strong>{" "}{" "}<strong>Ayarlar &gt; Yapay zeka</strong>{" "}
          bölümünde{" "}<strong>Anahtarı sil</strong>{" "}düğmesine dokunun. Anahtar olmadan hiçbir
          şey gönderilemez.
        </li>
      </ul>
      <p>
        Geri alma, daha önce gönderilmiş verileri etkilemez. Uygulamanın öteki özellikleri onay olmadan
        da çalışır.
      </p>

      <h2>Verilerinizi silme</h2>
      <ul>
        <li>
          <strong>Son dosyalar:</strong>{" "}Listede dosyanın yanındaki çarpıya dokunun (iPhone ve
          iPad&rsquo;de listeden kaldırın). Uygulamadaki kopya varsa o da silinir; asıl dosyanıza
          dokunulmaz.
        </li>
        <li>
          <strong>İmzalar:</strong>{" "}İmza penceresinde imzanın yanındaki silme düğmesini kullanın.
        </li>
        <li>
          <strong>API anahtarı:</strong>{" "}Ayarlar&rsquo;da{" "}<strong>Anahtarı sil</strong>.
          iPhone ve iPad&rsquo;de uygulamayı kaldırmadan önce bunu yapın; sistem Anahtar Zinciri kaydını
          tutabilir.
        </li>
        <li>
          <strong>Android&rsquo;de tümü:</strong>{" "}Uygulamayı kaldırın ya da sistem ayarlarından
          uygulamanın verilerini temizleyin. Kendi seçtiğiniz konuma kaydettiğiniz PDF&rsquo;ler
          silinmez.
        </li>
        <li>
          <strong>Anthropic&rsquo;e gönderilenler:</strong>{" "}Anthropic&rsquo;e kendi hesabınız
          üzerinden başvurun.
        </li>
        <li>
          <strong>Kendi sunucunuza gönderilenler:</strong>{" "}O sunucudan silin.
        </li>
      </ul>

      <h2>Haklarınız</h2>
      <p>
        Yürürlükteki yasalara göre kişisel verilerinize erişme, düzeltme, silme, taşıma, işlemeye itiraz
        etme ve yetkili kuruma şikayette bulunma haklarınız olabilir. Uygulamadaki verileriniz bize
        ulaşmadığı için bunları yukarıdaki yollarla kendiniz görür ve silersiniz. Bize e-posta
        yazdıysanız o yazışma için ya da başka bir soru için{" "}<a
        href="mailto:support@mgumrah.com">support@mgumrah.com</a>{" "}adresine başvurabilirsiniz.
      </p>
      <p>
        Destek için yazdığınızda e-posta adresiniz ve iletiniz yalnızca size yanıt vermek için
        kullanılır.
      </p>

      <h2>Microsoft Store sürümü</h2>
      <p>
        Windows sürümü Microsoft Store&rsquo;da &ldquo;Tomar PDF&rdquo; adıyla yayımlanır. Bu sürüm
        sistem genelinde kayıt defteri değişikliği{" "}<strong>yapmaz</strong>:
      </p>
      <ul>
        <li>
          <strong>.pdf dosya ilişkilendirmesi</strong>{" "}uygulama paketinin manifestinde bildirilir;
          kurulmasını ve kaldırılmasını Windows yönetir.
        </li>
        <li>
          <strong>Girişte otomatik başlatma</strong>{" "}Store sürümünde bulunmaz; Ayarlar&rsquo;daki
          ilgili seçenek devre dışıdır ve sizi Windows Başlangıç ayarlarına yönlendirir.
        </li>
        <li>
          <strong>Güncellemeleri</strong>{" "}Store&rsquo;un kendi mekanizması getirir.
        </li>
      </ul>

      <h2>Üçüncü taraflar</h2>
      <p>
        Tomar üçüncü taraf analitik, reklam ya da izleme hizmeti içermez; verilerinizi satmayız. Belge
        yazısını alan tek üçüncü taraf, siz Claude&rsquo;u kurup onay verdiğinizde Anthropic&rsquo;tir.
        Uygulamayı indirdiğiniz mağaza kendi gizlilik politikasına tabidir.
      </p>

      <h2>Çocukların gizliliği</h2>
      <p>
        Tomar çocuklara yönelik değildir ve bilerek çocuklardan kişisel veri toplamaz.
      </p>

      <h2>Değişiklikler</h2>
      <p>
        Bu politika değişirse güncel sürüm bu sayfada yayımlanır ve yürürlük tarihi güncellenir.
      </p>

      <h2>İletişim</h2>
      <p>
        <strong>Geliştirici / Veri sorumlusu:</strong> Mehmet Gümrah<br />
        <strong>E-posta:</strong> <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>
        <br />
        <strong>Web:</strong> <a href="https://mgumrah.com">mgumrah.com</a>
      </p>
    </PrivacyDocument>
  );
}
