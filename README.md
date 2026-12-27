# Bayan Kuaförü Randevu Sistemi

**Öğrenci:** Enes Çelik – 250408032
**Ders:** BGP 201 Mobil Programlama – Dönem Projesi
**Kategori:** Hizmet ve Randevu

## Uygulamanın amacı
Bayan kuaförü müşterilerinin hizmetleri görüntüleyip gün/saat seçerek randevu almasını,
randevularını görmesini ve iptal etmesini sağlayan React Native mobil uygulaması.

## Özellik listesi
- [x] Hafta 4–5: 6 ekran, ortak tema dosyası (`src/constants/theme.ts`)
- [x] Hafta 6: `useState` + `useContext` ile paylaşılan randevu verisi
- [x] Hafta 7: Stack + Bottom Tab navigasyonu
- [x] Hafta 9: Randevu formu ve doğrulama
- [x] Hafta 10: Resmi tatil API'si (kapalı günler)
- [x] Hafta 11: FlatList + arama/filtreleme
- [x] Hafta 12: Firebase Authentication (kayıt/giriş/çıkış) + Firestore (ekle/listele/güncelle/sil)
- [x] Hafta 13 — Randevular yüklenirken gösterge, hata halinde tekrar deneme ve boş liste mesajı
- [x] Bonus — Profil ekranında kamerayla fotoğraf çekme ve izin reddini yönetme

Fotoğraf yalnızca profil ekranı açık kaldığı sürece bellekte gösterilir. Firebase'e gönderilmez.
Kamera için Expo Go içindeki görüntü seçici kullanılır. Bağımsız derleme için
`npx expo install expo-image-picker` ile paketi ekleyip uygulamayı yeniden derleyin.

## Kullanılan kütüphaneler ve API'ler
React Native (Expo), TypeScript, React Navigation (native-stack, bottom-tabs),
react-native-screens, react-native-safe-area-context, @expo/vector-icons.

## Kurulum ve çalıştırma
```bash
npm install
npx expo start
```
Telefonda Expo Go ile QR kodu okutun veya Android emülatöründe `a` tuşuna basın.

## Yapay zekâ kullanım beyanı

Bu projeyi geliştirirken yardımcı araç olarak Claude (Anthropic) kullandım.
Claude'dan proje iskeletini, ekranların ve bileşenlerin kodlarında yardım ve
tasarım düzenlemelerin de fikir sorup, ayrıca Git ve Expo kullanırken
karşılaştığım hatalarda yönlendirme yapmasını istedim. 12. haftada Firebase
bağlantısı, kimlik doğrulama (giriş/kayıt/çıkış), Firestore ile randevu
ekleme/listeleme/iptal/silme ve Profil ekranı kodları da Claude yardımıyla yazıldı.
13. haftada randevu durumları, kamera izni, profil fotoğrafı ve kod sadeleştirmesi için OpenAI Codex kullandım.

Sunuma hazırlıkta kodun sadeleştirilmesi ve doğrulama testleri için OpenAI Codex kullandım.

Konuyu seçmek, kodu projeye eklemek, uygulamayı telefonda denemek, tasarım
kararlarını vermek ve GitHub'a yüklemek bana aittir. Her hafta eklenen yeni
özelliklerde de aynı yöntemi izleyeceğim ve bu beyanı güncel tutacağım.

## Ekran görüntüleri ve açıklamaları

| Ekran | Açıklama |
|:---:|:---|
| <img src="docs/giris.jpeg" alt="Giriş" width="260"> | **Giriş**<br>Kullanıcı e-posta ve şifresiyle giriş yapabilir, kayıt olabilir veya misafir olarak devam edebilir. |
| <img src="docs/anasayfa.jpeg" alt="Ana Sayfa" width="260"> | **Ana Sayfa**<br>Aktif randevu sayısını gösterir. “Hizmetleri İncele” düğmesi hizmet listesini açar. |
| <img src="docs/hizmetler.jpeg" alt="Hizmetler" width="260"> | **Hizmetler**<br>Kullanıcı hizmetleri adına göre arayabilir, kategoriye göre filtreleyebilir ve süreleriyle ücretlerini karşılaştırabilir. |
| <img src="docs/hizmet-detayi.jpeg" alt="Hizmet Detayı" width="260"> | **Hizmet Detayı**<br>Seçilen hizmetin açıklaması, süresi ve ücreti gösterilir. “Randevu Al” düğmesi randevu formunu açar. |
| <img src="docs/randevu-al.jpeg" alt="Randevu Al" width="260"> | **Randevu Al**<br>Kullanıcı gün ve saat seçer, adını ve telefonunu girer. İsterse not ekleyip randevuyu onaylar. |
| <img src="docs/randevularim.jpeg" alt="Randevularım" width="260"> | **Randevularım**<br>Randevu kartlarında hizmet, tarih, saat, ücret ve durum görünür. Kullanıcı aktif randevularını iptal edebilir. |
| <img src="docs/profil.jpeg" alt="Profil" width="260"> | **Profil**<br>Kullanıcı hesap bilgilerini ve toplam randevu sayısını görebilir, profil fotoğrafı çekebilir veya çıkış yapabilir. |
