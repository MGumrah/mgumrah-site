/** Android (com.gumrah.saha). Metnin kaynağı: GumrahSaha-Android docs/yayin-gumrahsaha/gizlilik.md */
export default function AndroidPolicy() {
  return (
    <>
      <p><strong>Kısaca:</strong> Gümrah Saha bir kurumsal saha satış uygulamasıdır ve yalnızca kullandığınız firmanın kurulumuna bağlanır. İş verileriniz firmanızın sunucusunda durur. Bildirimler, kartla tahsilat ve (firmanız açtıysa) yapay zekâ asistanı için bazı bilgiler aşağıda adı geçen hizmetlerden geçer. Uygulamada reklam ve üçüncü taraf analitik ya da izleme bileşeni yoktur; verileriniz satılmaz.</p>
      <h3>1. Verilerinizden kim sorumlu</h3>
      <p>İşlenen verilerin sorumlusu, size bu uygulamada kullanıcı hesabı tanımlayan <strong>firmanızdır</strong> (işvereniniz veya iş ortağınız). Mehmet Gümrah yazılımı sağlayan taraftır. Firmanızın iş verileri Mehmet Gümrah&apos;ın sunucularında tutulmaz; bunun tek istisnası, telefonunuza gönderilen bildirimlerin Gümrah&apos;ın bildirim hizmetinden geçmesidir (bkz. bölüm 3).</p>
      <h3>2. Uygulama hangi verileri işler</h3>
      <p>Hangi ekranların açık olduğunu firmanız ve rolünüz belirler; aşağıdakilerin hepsi sizde bulunmayabilir.</p>
      <ul>
        <li><strong>Kullanıcı adı ve şifre</strong><br />Ne için: Giriş ve oturumun kendiliğinden açılması<br />Nereye gider: Firmanızın sunucusu; cihazınızda şifreli saklanır</li>
        <li><strong>Firma kodu, sunucu adresi ve bağlantı anahtarı</strong><br />Ne için: Doğru kuruluma bağlanmak<br />Nereye gider: Anahtar yalnızca firmanızın sunucusuna gönderilir; cihazınızda şifreli saklanır</li>
        <li><strong>Ad-soyad, rol, temsilci kodu</strong><br />Ne için: Ekranları rolünüze göre göstermek<br />Nereye gider: Firmanızın sunucusundan gelir; cihazınızda şifreli saklanır</li>
        <li><strong>İş verileri (cari hesap, telefon, adres, vergi/TC kimlik no, bakiye, stok, teklif, sipariş, fatura, tahsilat)</strong><br />Ne için: Görüntülemek ve sizin girdiğiniz kayıtları oluşturmak<br />Nereye gider: Firmanızın sunucusu</li>
        <li><strong>Tahsilat kartı bilgileri (kart sahibi, kart no, son kullanma tarihi, güvenlik kodu)</strong><br />Ne için: Firmanızın müşterisinden kartla tahsilat<br />Nereye gider: Firmanızın sunucusu ve ödemeyi yapan banka; cihaza yazılmaz</li>
        <li><strong>Çek/senet fotoğrafları</strong><br />Ne için: Çek veya senedin görüntüsünü kaydına eklemek<br />Nereye gider: Yalnız sizin çektiğiniz ya da seçtiğiniz fotoğraf firmanızın sunucusuna gider</li>
        <li><strong>Mesajlar ve geri bildirimler</strong><br />Ne için: Firma içi yazışma ve destek<br />Nereye gider: Firmanızın sunucusu. Geri bildirime cihaz ve sürüm bilgisi eklenir</li>
        <li><strong>Mesaj ve kişi bildirimleri, engellediğiniz kişiler</strong><br />Ne için: Uygunsuz içeriği incelemek, istemediğiniz kişinin size yazmasını önlemek<br />Nereye gider: Firmanızın sunucusu. Bildirdiğiniz mesajın metni, gönderenin adı ve açıklamanız uygulamanın destek ekibi tarafından görülür</li>
        <li><strong>Bildirim kimliği (FCM belirteci), cihaz üreticisi/modeli, Android sürümü</strong><br />Ne için: Telefonunuza iş bildirimi göndermek<br />Nereye gider: Google Firebase Cloud Messaging ve firmanızın sunucusu</li>
        <li><strong>Kullanım kayıtları: oturumun başlaması/bitmesi, açılan ekranın adı, çevrimiçi durumu</strong><br />Ne için: Firmanızın kullanımı izlemesi, çevrimiçi bilgisinin gösterilmesi<br />Nereye gider: Yalnızca firmanızın sunucusu</li>
        <li><strong>Çökme özeti</strong><br />Ne için: Hatanın bulunması<br />Nereye gider: Kendiliğinden gönderilmez; Geri Bildirim&apos;de siz onaylarsanız firmanızın sunucusuna gider</li>
        <li><strong>Asistana yazdıklarınız ve eklediğiniz fotoğraf/PDF&apos;ler</strong><br />Ne için: Yapay zekâ asistanının yanıt vermesi (firmanız açtıysa)<br />Nereye gider: Firmanızın sunucusu üzerinden Anthropic (bkz. bölüm 3)</li>
        <li><strong>Personel hesabı bilgileri (ad-soyad, kullanıcı adı, şifre, rol)</strong><br />Ne için: Yöneticinin çalışanlara hesap açması<br />Nereye gider: Firmanızın sunucusu; yalnız yöneticiye açıktır</li>
      </ul>
      <p><strong>Konum:</strong> Uygulama cihazınızın konumunu okumaz. Bir müşteri adresini haritada açtığınızda adres, telefonunuzdaki harita uygulamasına verilir.</p>
      <p><strong>Ses:</strong> Uygulama mikrofonu kendisi dinlemez. Asistanda sesle yazmayı seçerseniz telefonunuzun kendi konuşma tanıma ekranı açılır; sesi o hizmet işler, uygulamaya yalnızca yazıya dökülmüş metin gelir.</p>
      <p><strong>Kod okutma:</strong> Barkod okutma, açık olduğu kurulumlarda Google Play Hizmetleri&apos;nin tarayıcı ekranıyla yapılır; uygulamaya yalnızca okunan kod gelir.</p>
      <p><strong>Ekran kilidi:</strong> Uygulama kilidini açarsanız telefonunuzun kendi kilidi kullanılır; parmak izi, yüz ya da PIN bilginiz uygulamaya gelmez.</p>
      <p>Uygulama rehberinizi okumaz, reklam kimliği (Advertising ID) kullanmaz.</p>
      <h3>3. Veriler nereye gider</h3>
      <ul>
        <li><strong>Firmanızın sunucusu.</strong> İş verilerinin asıl adresidir. İnternet üzerinden bağlantı HTTPS ile şifrelenir. Firmanız yerel bağlantıyı tanımladıysa, ofis ağındayken uygulama sunucuya doğrudan yerel ağdan da bağlanabilir; bu yerel bağlantı, yalnızca doğrulanmış sunucu adresiyle kurulur ve şifresiz (HTTP) olabilir.</li>
        <li><strong>Google Firebase Cloud Messaging.</strong> Firmanız bildirimleri açtıysa bildirim kimliğini üretir ve bildirimleri telefonunuza ulaştırır.</li>
        <li><strong>Gümrah&apos;ın bildirim hizmeti (lisans.gumrah.app, Cloudflare altyapısı).</strong> Firmanızın sunucusu bir bildirim gönderirken bildirim kimliğini, başlığını, metnini ve ilgili kaydı açmaya yarayan bilgileri bu hizmete verir; hizmet bunları Google&apos;a iletir.</li>
        <li><strong>Banka.</strong> Kartla tahsilatta bilgiler firmanızın sunucusu üzerinden bankaya gider; 3D Secure onayı bankanın uygulama içinde açılan sayfasında yapılır. O sayfaya girilenler bankanın kendi kurallarına tabidir.</li>
        <li><strong>Anthropic (ABD), yalnızca asistan açıksa.</strong> İlk kullanımda sizden ayrıca onay istenir, onay vermeden hiçbir şey gönderilmez. Yazdıklarınız, eklediğiniz fotoğraf ve PDF&apos;ler ve yanıt için gereken şirket verileri (cari, bakiye, çek, stok, fiyat, teklif) firmanızın sunucusu üzerinden Claude yapay zekâ hizmetine gönderilir. Asistan ekranda bir iş yaparken o ekranda görünenler de (telefon, adres, tutar dahil) gönderilir; şifre ve kart ödeme ekranları okunmaz. Yanıtlar hatalı olabilir, sakıncalı bir yanıtı uygulama içinden bildirebilirsiniz.</li>
        <li><strong>Sizin seçtiğiniz uygulamalar.</strong> Arama, e-posta, WhatsApp, harita ya da paylaşma düğmesine bastığınızda ilgili bilgi veya belge seçtiğiniz uygulamaya verilir.</li>
      </ul>
      <h3>4. Cihazınızda ne saklanır</h3>
      <ul>
        <li><strong>Kullanıcı adı, şifre, ad-soyad, rol, oturum jetonu</strong><br />Nasıl: Şifreli (EncryptedSharedPreferences)<br />Ne zaman silinir: Çıkış yaptığınızda</li>
        <li><strong>Firma kodu, sunucu adresi (varsa yerel ağ adresi), bağlantı anahtarı, firma ayarları</strong><br />Nasıl: Şifreli<br />Ne zaman silinir: &quot;Firma değiştir&quot; dediğinizde; çıkışta kalır</li>
        <li><strong>Cari listesi ve bakiyelerin son kopyası</strong><br />Nasıl: Uygulamanın özel alanında dosya<br />Ne zaman silinir: Çıkış yaptığınızda</li>
        <li><strong>Stok listesi kopyası, ürün görselleri, açtığınız PDF ve Excel belgeleri</strong><br />Nasıl: Uygulamanın önbelleğinde<br />Ne zaman silinir: Android yer açmak için silebilir; önbelleği temizlediğinizde silinir. <strong>Çıkışta silinmeyebilir</strong></li>
        <li><strong>Kaydedilmemiş teklif taslağı, yarım kalan kayıtların takip bilgisi, ekran tercihleri</strong><br />Nasıl: Uygulamanın özel alanında<br />Ne zaman silinir: <strong>Çıkışta kalır</strong>; uygulama verisini temizlediğinizde silinir</li>
        <li><strong>Ana ekran bileşeninde (widget) gösterilen sayılar</strong><br />Nasıl: Uygulamanın özel alanında; yalnız adetler, tutar veya müşteri adı yoktur<br />Ne zaman silinir: Çıkış yaptığınızda</li>
        <li><strong>Asistanla kullanılan fotoğraf, rapor ve paylaşım dosyaları</strong><br />Nasıl: Önbellek<br />Ne zaman silinir: Çıkış yaptığınızda</li>
        <li><strong>Son çökmenin kaydı</strong><br />Nasıl: Tek dosya<br />Ne zaman silinir: Uygulama verisini temizlediğinizde; yeni çökme eskisinin yerine yazılır</li>
      </ul>
      <p>Bu veriler Android&apos;in bulut yedeğine alınmaz. Uygulamayı kaldırmak uygulamanın özel alanındaki ve önbelleğindeki her şeyi siler. &quot;İndirilenler&quot; klasörüne kaydettiğiniz ya da paylaştığınız belgeleri kendiniz silmeniz gerekir.</p>
      <h3>5. Uygulama izinleri</h3>
      <ul>
        <li><strong>İnternet</strong> ve <strong>ağ durumu</strong>: firmanızın sunucusuna bağlanmak ve bağlantı kopukluğunu bildirmek için.</li>
        <li><strong>Bildirimler</strong>: iş bildirimleri için. Android 13 ve sonrasında izniniz istenir; vermeden de uygulamayı kullanabilir, sonradan telefon ayarlarından kapatabilirsiniz.</li>
        <li><strong>Açılışta çalışma, uyanık tutma ve ön plan hizmeti</strong>: ana ekran bileşenini yenilemek ve bildirimleri almak için kullanılan sistem bileşenlerine aittir.</li>
      </ul>
      <p>Kamera, mikrofon, konum, rehber ve tüm fotoğraflara erişim izni <strong>istenmez</strong>. Fotoğraf çekerken telefonunuzun kamera uygulaması, fotoğraf veya dosya seçerken Android&apos;in seçim ekranı açılır; uygulama yalnızca sizin çektiğinizi ya da seçtiğinizi görür.</p>
      <h3>6. Üçüncü taraflar</h3>
      <p>Uygulamada üçüncü taraf reklam, analitik veya izleme bileşeni yoktur. Kullanılan dış hizmetler bölüm 3&apos;te sayılanlardır: Google (bildirim, kod tarayıcı, Play güncellemesi), Cloudflare (Gümrah&apos;ın bildirim hizmetinin altyapısı), tahsilatı yapan banka ve firmanız açtıysa Anthropic. Google, Cloudflare ve Anthropic verileri yurt dışında işleyebilir. Verileriniz satılmaz ve pazarlama amacıyla üçüncü taraflara verilmez.</p>
      <h3>7. Saklama süresi</h3>
      <p>Cihazdaki verilerin ne zaman silindiği bölüm 4&apos;tedir. Firmanızın sunucusundaki kayıtların (iş verileri, mesajlar, çek görselleri, kullanım kayıtları) saklama süresini <strong>firmanız</strong> belirler. Asistan konuşmaları, siz silene kadar firmanızın sunucusunda kalır. Çıkış yaptığınızda uygulama, bildirim kimliğinizin firmanızın sunucusundan silinmesini ister; o anda bağlantı yoksa silme gerçekleşmeyebilir.</p>
      <h3>8. Hesabınız ve haklarınız</h3>
      <p>Hesaplar firmanız tarafından açılır ve kapatılır; kendi kendinize kayıt olamazsınız. <strong>Hesabınızın veya verilerinizin silinmesi için firmanıza başvurun</strong>; firmanızın yöneticisi hesabı uygulamadaki Kullanıcılar ekranından kapatabilir ya da silebilir. Fatura, tahsilat gibi ticari kayıtlar yasal saklama yükümlülüğü nedeniyle kalabilir.</p>
      <p>Kendiniz silebilecekleriniz:</p>
      <ul>
        <li>Cihazdaki oturum: kullanıcı menüsünden <strong>çıkış yapın</strong>.</li>
        <li>Cihazdaki her şey: telefon ayarlarından uygulamanın verilerini temizleyin ya da uygulamayı kaldırın.</li>
        <li>Gönderdiğiniz mesajlar, çek görselleri (yetkiniz varsa) ve asistan konuşmaları: ilgili ekrandan silin.</li>
      </ul>
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki bilgi edinme, düzeltme, silme ve itiraz haklarınızı veri sorumlusu sıfatıyla <strong>firmanıza</strong> yöneltebilirsiniz. Yazılımla ilgili sorularınız veya firmanıza ulaşamadığınız durumlar için: <a href="mailto:support@mgumrah.com">support@mgumrah.com</a>.</p>
      <h3>9. Çocukların gizliliği</h3>
      <p>Uygulama 13 yaş altındaki kişilere yönelik değildir ve yalnızca kurumsal kullanıcılar içindir.</p>
      <h3>10. Değişiklikler</h3>
      <p>Bu politika güncellenirse bu sayfadaki &quot;son güncelleme&quot; tarihi değişir. Önemli değişiklikler uygulama içinde ayrıca duyurulur.</p>
      <h3>11. İletişim</h3>
      <p>Mehmet Gümrah<br /><a href="mailto:support@mgumrah.com">support@mgumrah.com</a></p>
    </>
  );
}
