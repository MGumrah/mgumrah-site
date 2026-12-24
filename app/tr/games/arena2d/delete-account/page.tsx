import PrivacyDocument from "../../../../privacy-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/arena2d/delete-account",
  title: "Baron’s City hesap ve veri silme",
  description:
    "Baron’s City çevrimiçi hesabınızı ve verilerinizi oyun içinden ya da e-postayla silme."
});

// Google Play'in istediği hesap silme sayfası (Play Console > Veri güvenliği). Kaynak: Release/12-HESAP-SILME-SAYFASI-TASLAK.md
export default function TurkishArena2dDeleteAccountPage() {
  return (
    <PrivacyDocument locale="tr" app="arena2d-delete-account">
      <p><strong>Oyun:</strong> Baron’s City (eski adıyla ARENA 2D) · <strong>Geliştirici:</strong> Mehmet Gümrah</p>
      <p>Çevrimiçi hesap yalnız Android sürümünde vardır.</p>

      <h2>Oyunun içinden (hemen)</h2>
      <ol>
        <li>Oyunu açın, internete bağlı olun.</li>
        <li><strong>ÇEVRİMİÇİ</strong> › <strong>KAYIT</strong> sekmesine girin.</li>
        <li><strong>ÇEVRİMİÇİ VERİLERİMİ SİL</strong>’e basıp onaylayın.</li>
      </ol>
      <p>Silme anında yapılır. Oyunu telefondan kaldırmak sunucudaki hesabı silmez.</p>

      <h2>Oyun yüklü değilse (e-postayla)</h2>
      <ol>
        <li><a href="mailto:support@mgumrah.com?subject=Baron%E2%80%99s%20City%20hesap%20silme">support@mgumrah.com</a> adresine “Baron’s City hesap silme” konulu bir e-posta yazın.</li>
        <li>Oyundaki <strong>takma adınızı</strong> ekleyin.</li>
        <li>Takma ad herkese göründüğü için hesabın sizin olduğunu anlamak üzere birkaç soru sorabiliriz (örneğin seviyeniz ya da en ileri odanız).</li>
      </ol>
      <p>Kurtarma kodunuzu ya da Google şifrenizi göndermeyin. İstek en geç 30 gün içinde yapılır ve size haber verilir.</p>

      <h2>Silinenler</h2>
      <p>Oyuncu kimliği, takma ad, karakter görünümü ve gücü, sıralama skorları, kayıt yedekleri, arkadaş ve engel listesi, Google ile giriş bağlantısı, takas eşyaları, satış ilanları, hediye kutusu, takas parası, işlem sayaçları ve kullandığınız promosyon kodlarının kaydı.</p>

      <h2>Silinmeyenler ve süreleri</h2>
      <ul>
        <li><strong>Cihazınızdaki oyun kaydı:</strong> oyunu kaldırana kadar (cihaz yedeği açıksa yedekte kalabilir).</li>
        <li><strong>Başka oyuncunun satın aldığı ya da hediye olarak aldığı eşyalar:</strong> o oyuncuda kalır; sizin adınız eklenmez. Gönderdiğiniz ama henüz alınmamış hediye de alıcıda kalır.</li>
        <li><strong>Veritabanı yedekleri:</strong> en çok 30 gün.</li>
        <li><strong>İşlem tekrar kayıtları</strong> (başka oyuncununkinde takma adınız geçebilir): yaklaşık 7 gün.</li>
        <li><strong>Doğrulanmış satın almanın özeti:</strong> süresiz, hesapla bağı olmadan (aynı satın alma ikinci kez kullanılmasın diye).</li>
        <li><strong>Mağazadaki sipariş kaydı:</strong> Google Play’in kendi kurallarına göre.</li>
        <li><strong>Bize yazdığınız e-posta:</strong> isteğinizi yanıtlamak için tutulur; isterseniz sileriz.</li>
      </ul>
      <p>Hesabı silmeden bazı verileri (örneğin kayıt yedeğini) sildirmek isterseniz bize yazın.</p>
    </PrivacyDocument>
  );
}
