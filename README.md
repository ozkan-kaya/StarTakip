# StarTakip

Cari, stok ve işlem takip uygulaması — **v1.3.38**.
Firebase Authentication, Cloud Firestore ve Firebase Hosting kullanır.

## Dosyalar

- `Firebase/public/`: çalışan uygulama, iş kuralları, PIN güvenliği ve PDF araçları
- `Firebase/firestore.rules`: kullanıcı erişimi, kişisel PIN alanları ve değiştirilemez firma sürümleri
- `Firebase/firestore.indexes.json`: veritabanı indeksleri
- `database/schema.json`: boş veritabanı şeması; gerçek iş kayıtları içermez

## Kurulum

1. Firebase projesinde Google girişini, Firestore Standard veritabanını ve Hosting'i etkinleştirin.
2. `Firebase/public/config.example.json` dosyasını `config.json` olarak kopyalayıp kendi Firebase web ayarlarınızı girin. Firebase Console’dan SDK ayarlarını yeniden alırsanız, gerçek `Firebase/public/config.json` dosyasında `authDomain` değerini `startakip9.web.app` olarak koruyun.
3. `Firebase/.firebaserc.example` dosyasını `.firebaserc` olarak kopyalayıp proje kimliğini girin; `Firebase/firebase.json` içindeki `hosting.site` alanını da kendi site kimliğinizle değiştirin.
4. `adapter.mjs` ve `firestore.rules` içindeki örnek izinli hesapları birlikte düzenleyin; istemci kontrolü ve veritabanı kuralları aynı hesaplara izin vermelidir.
5. Firma başlangıç bilgileri örnek değerlerdir; `company.mjs` ve kurallardaki v1 değerlerini birlikte uyarlayın, kaydedilmiş geçmiş sürümleri değiştirmeyin.
6. Firebase CLI ile kendi hesabınızdan giriş yapın; `Firebase` klasöründen yalnız Hosting, Firestore kuralları ve indeksleri yayınlayın.

## Güvenlik ve ortak veriler

- İzinli hesaplar Google girişi ve Firestore kurallarıyla sınırlandırılır.
- PIN ve işlem güvenliği ayarları `userSecurity/{uid}/settings/` altında kullanıcıya özeldir; kullanıcılar birbirinin PIN ayarını okuyamaz veya değiştiremez.
- Firma sürümleri ve ticari veriler izinli kullanıcılar arasında ortaktır; kesinleşmiş belgeler firma sürümünü saklar.
- Gerçek kayıtlar, kişisel iletişim bilgileri, gerçek API anahtarları, şifreler, özel anahtarlar, oturum dosyaları ve asıl Firebase yapılandırması GitHub'a dahil edilmez; yerel ayarlar `.gitignore` ile dışlanır.
- `.env` kullanmak tarayıcıya gönderilen ayarları gizlemez; veri erişimini Authentication ve sunucu kuralları korur.

## Sürüm kontrolü

`v1.3.38` yenileme okunun tur süresini 600 ms olarak ayarlar; en az bir tam tur ve aynı anda yapılan yenilemelerin paylaşımı korunur.

`v1.3.37` yenileme okunu 400 ms tur süresiyle iki kat hızlı döndürür; en az bir tam tur ve eşzamanlı yenileme paylaşımı korunur.

`v1.3.36` yenileme okunu en az bir tam tur döndürür; veri kontrolü daha uzun sürerse dönme devam eder ve aynı sırada tekrar basışlar mevcut yenilemeyi paylaşır.

`v1.3.35` dar ekranlarda yıldız logosu, metinli menü ve profil ile tek satır header kullanır; geniş ekran görünümü korunur. Navbar Yenile düğmesi ve alttaki Son güncelleme kaldırılmıştır; liste başlıklarından yenileme kaydırma konumunu korur, ok yalnız yenileme sürerken döner.

`v1.3.34` ile tüm listelerde Yenile ikonu kart başlığıyla aynı satırın en sağındadır; masaüstü ve mobil konum aynıdır. Üstteki Yenile korunur, bütün düğmeler aynı isteği ve yükleniyor durumunu paylaşır; filtre, sayfa ve açık form korunur.


`v1.3.33` sürümünde üstteki Yenile düğmesi, ekrana yeniden giriş ve arka plandan dönüş yalnız açık ekranı kontrol eder; başka cihazın yazması listeleri kendiliğinden yenilemez. Son güncelleme saati İstanbul saatinde son başarılı kontrolü gösterir.

`v1.3.32` ham modeli ilk ekran etkileşiminden sonra boşta önceden yükler, aynı anda yapılan yüklemeleri paylaşır ve başarılı kayıtta istisnai yenilemeyi modal kapanışından ayırır; sunucudaki revision doğrulaması korunur.

`v1.3.31` arka plan yenilemesinde ekran ve form çizimini korur.


`v1.3.30` eski Hareketler ekranlarını İşlem Geçmişi’nde birleştirir, Son 90 gün filtresini ekler ve fişteki boş eski bakiyeyi 0,00 olarak gösterir.

`v1.3.29` erişilemeyen alış/satış listesini ve kullanılmayan arayüz kodunu kaldırır.

`v1.3.28` İşlem Geçmişi’ne Son 30 gün, Son 3 ay ve Tüm dönem filtrelerini getirir.

`v1.3.26` cari bakiye gösterilirken tablonun yatay kaydırma konumunu korur.

`v1.3.25` TL ve USD açılış bakiyelerinin ayrı ayrı düzenlenmesini ve onayla kaldırılmasını sağlar.

`v1.3.24` cari açılış bakiyelerini ilk kayıt zamanı korunarak düzenlenebilir kılar ve aynı cari için ikinci aktif açılışı engeller.

`v1.3.23` mobil cari ve ürün seçimini, klavye açıkken listenin konumunu ve yenileme sırasında işlem taslağının korunmasını düzeltir.

`v1.3.22` cari ve ürün seçim kutularını seçim tamamlandığında gizler.

`v1.3.21` mobilde ve PWA’da sayfa dışına yatay kaymayı engeller, tablolar kendi alanında kaydırılabilir.

`v1.3.20` iPhone ve iPad PWA’da fiş PDF’ini uygulama içinde hazırlayıp paylaşma veya önizleme seçeneklerini sunar.

`v1.3.19` mobilde tablo yatay kaydırılırken kayıt sayısını ve sayfa düğmelerini sabit tutar.

`v1.3.18` Ayarlar açılırken PIN ayarlarını önceden yükler ve PIN kapalıysa ikinci okumayı atlar.

`v1.3.17` modal açılışında Geri ve Kapat düğmelerine otomatik odak verilmesini önler.

`v1.3.16` gezinme çubuğunun geçişini yumuşatır ve CSV indirme düğmeleriyle ilgili kodu kaldırır.

`v1.3.15` Yeni İşlem başlığını, tarih ve saat satırını ve cari ile ürün seçicilerinin köşelerini günceller.

`v1.3.14` işlem saatini kayıt zamanından ayrı saklar ve ilgili liste ve fişlerde gösterir.

`v1.3.13` fişlerde firmayı sol tarafta tutar ve taraf etiketlerini işlem türüne göre gösterir.

`v1.3.12` PIN ayarlarını açmadan önce hazırlar ve eski kapanış olaylarının açık ekranı temizlemesini önler.

`v1.3.11` dış tıklamayı PIN ve Ayarlar diyaloglarının kendi kapanış kurallarına bırakır.

`v1.3.10`: alış ve satış dökümlerinde Teklif Fişi, diğer işlemlerde İşlem Fişi başlığı kullanılır.

`v1.3.9`: döküm, PDF ve yazdırmada fiş başlığı Teklif Fişi olarak gösterilir.

`v1.3.8`: iPhone PWA’da Google girişi yönlendirme üzerinden tamamlanır.

`v1.3.7`: yükleme göstergeleri tablo, modal ve giriş düğmesinin kendi alanında gösterilir.

`v1.3.6`: uygulama `startakip9` Firebase projesine taşındı.

`v1.3.5`: Google girişi yanıt vermezse 30 saniye sonra yeniden denenebilir.

`v1.3.4`: iPhone ve Android için ana ekrandan kurulabilen, çevrimiçi PWA desteği.

`v1.3.3`: üst menüde seçili bölümün ve ana sayfada Star Takip logosunun kenarlığı görünür kalır.

`v1.3.2`: Google giriş düğmesi, stok modalı işlemlerinin dizilimi ve kart geçişleri.

`v1.3.1`: daha hızlı menü yüklemesi, kayıt sonrası tutarlı tablo yenileme ve güncellenen stok işlemleri.

`v1.3.0`: belge sürümü seçimi, güncellenen fiş ve PDF düzeni, kompakt onay pencereleri.

`v1.2.1`: profil fotoğrafının yuvarlak alan içinde merkezlenmesi; iki izinli hesap, kullanıcıya özel PIN/işlem güvenliği ve ortak sürümlü firma bilgileriyle Firebase yayın sürümü.
Kaynak kodunu GitHub'a push etmek tek başına Firebase'e yayın yapmaz.

Üçüncü taraf PDF kütüphanelerinin lisansları `vendor/` içinde korunur.
