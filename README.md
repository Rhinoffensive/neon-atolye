# Neon Atölye

**Canlı:** https://rhinoffensive.github.io/neon-atolye/ — telefonda bu linki Chrome'da açıp **📱 AR**'ye basman yeterli (HTTPS olduğu için kablo/adb gerekmez).

LED neon flex tabelaları tasarlamak, **yapım planını** çıkarmak ve sonucu önizlemek için web aracı. Önizleme masaüstünde yapılır, AR ile duvarda görmek Android telefonda çalışır.

- **Açılış ekranı:** Site Ultima Online setiyle açılır: seçilen çizim yeni proje olur, "Projeme devam et" kalınan projeye döner. Diğer setler yanındaki sekmelerdedir.
- **Açılış projesi:** Kayıtlı proje yoksa arkada 100 × 70 cm MDF için ekolayzır hazırdır (yaklaşık 88 × 58 cm neon): en altta mavi çubuklar, üstlerinde yeşil, sarı, amber ve kırmızı bloklar. Şerit profilleri eldeki stokla gelir (mavi 3 m, yeşil 2 m, sarı 2 m, amber 4 m, kırmızı 3 m). Daha önce kayıtlı projesi olan tarayıcıda görmek için ＋ (Yeni proje).
- **Kumanda modu (RGB kontrolcü):** Önizleme'de 🎛 Kumanda, CT-9150 tipi 3 çıkışlı (R, G, B, ortak V+) kontrolcüyü ve kumandasını canlandırır: renk tuşları, JUMP3/7, FADE3/7, FLASH, AUTO, B/S ± (sabit renkte parlaklık, efektte hız), R/G/B ▲▼ ile renk karıştırma, 1–6 hafıza, açma/kapama. Tek renkli şeritler birer çıkışa bağlanır (öğe başına seçilir, "Renge göre bağla" mavileri B'ye, yeşil/sarıyı G'ye, kırmızı/amber/turuncuyu R'ye bağlar); kumandanın "renkleri" böylece şerit gruplarını yakar ve söndürür. Çıkış başına akım 12 A sınırına göre gösterilir. Açılış projesi seviyelere göre bağlı gelir: B mavi çubuklar, G yeşil + sarı, R amber + kırmızı.
- **MDF pano:** Neonun monte edileceği pano (ölçü, yüzey: siyah boya / ham MDF / beyaz boya) Tasarım, Plan ve Önizleme'de çizilir; kenar payları gösterilir, neon panodan taşarsa hata verir. 1:1 şablon panonun tamamını kapsar ve kenarını kahverengi çerçeveyle basar: şablonu panoya hizalayıp kablo deliklerini işaretleyebilirsin.
- **Tasarım:** Türkçe karakterleri tam olan tek-çizgi fontlarla yazı yazılır (EMS Allure / Readability / Tech / Felix / Nixish, Hershey Script / Sans). SVG içe aktarılabilir. Araçlar tuvalin altındadır:
  - **Seç:** bir çizime dokununca tamamı seçilir; aynı yere bir daha dokununca yalnız o parça, bir daha dokununca yalnız o çizgi. Sürükleyerek taşınır, köşesinden boyutlanır, üstteki tutamaçtan döner. Düz çizgi ve yaylar iki ucundan uzatılır, ortasından bükülür. Seçilenin rengi, boyu değişir; çoğaltılır, çevrilir, silinir.
  - **Çizgi:** sürükleyince dümdüz çizgi çeker, boyu tam yanan kesim birimine oturur.
  - **Kalem:** elle çizileni temizler: düze yakınsa düz çizgi, yuvarlağa yakınsa daire yapar, geri kalanın titremesini alır. Eski çizimler için **Düzleştir** ve **Yumuşat** düğmeleri var.
  - Sol üstteki durum, tabelanın yapılıp yapılamayacağını ve ilk sorunu söyler; sorunlu yer kırmızı halkayla işaretlenir.
- **Şablonlar:** 17 hazır neon çizim (gülen yüz, göz kırpan, havalı, kalp, yıldız, şimşek, bira, kuru kafa, kahve, kokteyl, dondurma, basketbol, ay yıldız, nota, ekolayzır, alev, taç). Hepsi 6 mm şerit için çizildi ve varsayılan boyutta planlayıcıdan hatasız geçer. Çok renkli şablonlar renk başına bir şerit profili açar; parçalar grup olarak birlikte taşınır ve boyutlanır.
- **Ultima Online seti:** Açılış ekranında ve şablon galerisinin ilk sekmesinde, 102 çizim: 7 amblem ve söz (U, O, ankh ve sekiz erdemden oluşan amblem, Kal Ort Por, Corp Por, Guards!, Vendor Buy Bank Guards), 10 silahlı Ghost (bir elinde feneri, ötekinde katana, zehirli kryss, quarter staff, halberd, double axe, scythe, viking sword, yay, heavy crossbow ya da war hammer), 64 Magery büyüsü (çember çember, büyü sözleriyle), 8 reagent ve 13 eşya/karakter (cage, heal potion, potion rafı, keg, bandage, ankh, spellbook, sandık, katana, halberd, kryss, mage, ghost). Ghost’ların yüzü (kızgın, sakin, üzgün, kurukafa, alev, miğfer, boş kapüşon, yuvarlak) ve çantası (ilk hali, büzgülü kese, altın kesesi, sırt çantası, yatak rulolu, ganimet dolu, sandık) Tasarım ve Önizleme’de tek dokunuşla değişir. Büyüler, reagentlar ve eşyalar oyunun kendi ikon ve item görsellerinin üstünden, piksel ızgarasında çizgi çizgi çıkarıldı (1 piksel = 11 mm); amblem, sözler ve Ghost’un elindeki silahlar özgün çizimdir, oyunun logosu kullanılmadı. Yalnızca eldeki beş renk kullanılır; her çizim tek başına eldeki metraja sığar ve planlayıcıdan hatasız geçer. Ultima Online ve görselleri Electronic Arts'a aittir; set kişisel kullanım içindir.
- **Kuşlar:** Galerinin ikinci sekmesinde 58 çizim; önce Anadolu'nun ve Yeni Zelanda'nın kuşları. Sekizi Anadolu'dan: saksağan, leylek, kelaynak, ibibik, yalıçapkını, turna, kınalı keklik, flamingo. Dokuzu Yeni Zelanda'dan: kivi, pīwakawaka, tūī, pūkeko, kererū, kea, ruru, hoiho, huia. Her kuş üç detay seviyesinde: Sade (5–12 parça, 1,3–2,4 m), Orta (10–28 parça, 2,2–3,6 m), Detaylı (14–41 parça, 3,9–6,2 m; kuşun yaşadığı yerle birlikte). Kartta parça sayısı ve metraj yazar; seviye sonradan çizimin altındaki "Detay" düğmesiyle değişir, kuşun yeri, boyu ve yönü korunur. Yedi hareketli kuş kumandayla oynar: kuyruk sallayan saksağan, lak lak leylek, uçan kırlangıç, dalan yalıçapkını, yelpaze açan pīwakawaka, yem arayan kivi, göz kırpan ruru. Çizgiler özgündür; duruşlar ve oranlar telif süresi dolmuş levhalara bakılarak çıkarıldı (Naumann, Hardwicke, Buller'ın Yeni Zelanda kuşları kitabında Keulemans), uçan turna ve kırlangıç için fotoğraflara bakıldı.
- **Oyun setleri:** Galerinin diğer sekmelerinde beş oyunun oyuncularına selam duran 195 özgün çizim. Oyunların kendi görselleri ve logoları kullanılmadı, resmî bir bağları yok; tanıdık olan sözler, sayılar ve durumlar. Age of Empires 2 sekmesi birliklerle, diğerleri "Oyuncular bilir" bölümüyle açılır:
  - 🏰 **Age of Empires 2** (50): Mangudai, Paladin, Keşiş, Töton Şövalyesi, Samuray, Savaş Fili, Huskarl, Yeniçeri, Uzun Yaylı Okçu, Katafrakt; Wololo, 11, 200/200, 1v1 Arabia; kuşatma makineleri, binalar, armalar. Birlikler tarihteki askerlerdir; atları, yüzleri ve donanımları telif süresi dolmuş eserlere bakılarak çizildi (Muybridge, Dürer, Cranach, Vecellio, Luttrell Mezmurları, Diez albümleri).
  - 🌋 **DOTA** (31): üç koridorlu harita, Mid or Feed, kurye eşek, +25; kendi kahramanlarımız ve yadigârları.
  - 🥽 **Counter-Strike** (33): 7355608, RUSH B, AWP 4750, CT 12 : 12 T; ekipman ve oyuncu tabelaları.
  - ⚙️ **Factorio** (34): Factory Must Grow, 1 : 20 : 40, bant spagetti; bantlar, robotlar, makineler.
  - 🔌 **SHENZHEN I/O** (47): 深圳 tabelası, dört satırlık blink programı, üç histogram; parçalar, icatlar, mahjong taşları.

  Aynı kurallar geçerli: yalnızca eldeki beş renk, her çizim tek başına eldeki metraja ve 100 × 70 cm panoya sığar, planlayıcıdan hatasız geçer. Yeni set: `src/core/sets/` altında bir klasör ve `index.ts` içindeki `THEME_SETS` listesine bir satır.
- **Hareketli şablonlar (kumandayla):** 14 animasyonlu çizim: kovboy (kement döner), dolan bira, atan kalp, hoparlör, pikap, vantilatör, basket atışı, havai fişek, tüten kahve, balık, uzay atışı, joystick, hayalet, mum. Her şablonda hareketin üç karesi ayrı şeritlerdir ve kontrolcünün R, G, B çıkışlarına bağlı gelir; sabit kısımlar doğrudan adaptöre gider. JUMP3 kareleri sırayla yakar (R → G → B), FADE3 birinden ötekine geçer. Galeride kareler oynar; Önizleme → 🎛 Kumanda'daki ▶ düğmesi şablonu kendi deseni ve hızıyla başlatır. Şablon mevcut projeye eklenebilir ya da yeni proje olarak açılabilir. Farklı çıkışlara bağlı şeritler uçları değse de birleştirilmez; yapım föyü her parçanın hangi çıkışa bağlanacağını yazar.
- **Plan:** Şeridin fiziğine göre hesaplanır:
  - parçalar, 25 mm'lik kesim birimleri ve uç kapakları. Besleme ucu her zaman kesim işaretinden kesilir; kör uç (profilde açıksa) iki işaret arasından da kesilebilir: yarım kalan birim yanmaz ama şerit gövdesi çizime tam oturur, köşe/kesişim/ek yerlerinde gereksiz boşluk kalmaz;
  - köşelerin yuvarlatılması ya da kesilmesi;
  - kesişimlerde alttaki çizginin kesilmesi; ucuna yakın kesişen çizginin ötekinin önünde bitmesi;
  - şeritler arası boşluk;
  - büküm adımları, şeritteki kesim işaretlerine göre verilir: `İ3+8 → sola 90° R20`;
  - kablo delikleri, arka kablolama ağacı, adaptör ve kablo kesiti;
  - stok.
- **Çıktılar:**
  - **PDF:** yapım föyü, 1:1 açılmış şeritler ve A4'e bölünmüş 1:1 şablon (hizalama işaretli). %100 / gerçek boyutta yazdırılmalı.
  - **SVG:** katmanlı plan; Inkscape ve lazer yazılımları için.
  - **Proje dosyası:** `.neon.json`.
- **Önizleme:**
  - LED'ler kesim fazına göre dizilir ve silikon difüzörden geçer.
  - Duvara vuran ışık duvar rengiyle çarpılır ve tabelanın duvara uzaklığına göre yayılır.
  - "Kamera" modunda çekirdek beyaza yanar; "Göz" modunda renk doygun kalır.
  - Gece/gündüz ayarı, hazır duvarlar ve fotoğraf arka planı, yanma animasyonu, PNG kaydetme var.
- **AR (Android Chrome + ARCore):** iki mod var, AR içinden geçilir.
  - **🎯 Ekranda** (varsayılan): tabela kameranın önünde, seçtiğin mesafede (0,4–4 m) gerçek boyutta durur ve kamerayla birlikte gelir; yüzey bulmaya gerek yok, hemen görünür. Ekrana dokununca o noktada sabitlenir, tekrar dokununca yine kamerayı izler.
  - **📍 Duvarda:** halka duvarın üstüne oturunca dokun, tabela duvara sabitlenir (önizleme titremesin diye yumuşatılır).
  - Boyut, parlaklık, pozlama ve hale AR'nin içinden değiştirilebilir.
- **Yapım modu:** Hazırlık adımları ve her parça için "kes → bük → yerleştir" kartları.

## Çalıştırma

```bash
npm install
```

```bash
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

Testler:

```bash
npm test
```

## Telefonda AR

Yayındaki sürümde doğrudan çalışır. Geliştirirken yerel sunucuyu telefonda denemek için (WebXR yalnızca HTTPS ya da `localhost` üzerinde çalışır) USB kablosu kullan:

1. Telefonda Geliştirici seçenekleri → USB hata ayıklama'yı aç ve telefonu USB ile bağla.
2. Telefonun, bilgisayardaki sunucuya `localhost` üzerinden ulaşmasını sağla:

   ```bash
   adb reverse tcp:5173 tcp:5173
   ```

3. Telefonda Chrome'da `http://localhost:5173` adresini aç ve **📱 AR** düğmesine bas.
4. Kamera izni ver. Tabela önce 🎯 Ekranda modunda 1,5 m önünde görünür; duvara sabitlemek için 📍 Duvarda'ya geç.

Hata ayıklama için bilgisayarda Chrome'da `chrome://inspect` aç. Düz beyaz duvarlarda ARCore düzlem bulmakta zorlanabilir; dokulu bir yüzey ya da duvara yapıştırılmış bir kâğıt yardımcı olur.

## Kendi şeridine göre ayarla (Şerit profili)

| Alan | Nasıl bulunur |
|---|---|
| Kesim birimi | Şeritteki makas işaretleri arası (12 V'ta genelde 25 mm) |
| Birimdeki LED | İki kesim işareti arasındaki LED sayısı (ör. 3 → 120 LED/m, 6 → 240 LED/m); uçlardaki karanlık ve difüzyon buna göre hesaplanır |
| Kör uç serbest kesim | Kablosuz uç işaret dışından kesilebiliyorsa açık bırak (varsayılan) |
| Min R (hata/uyarı) | Şeridi R10/15/20/30'luk yaylara bükerek dene; zorlamadan dönebildiği en küçük yarıçap |
| Besleme / kör kapak | Kapaklı ucun kesim işaretinden ne kadar dışarı taştığı |
| Kablo çıkışı | Kapağın kablosu alttan mı uçtan mı çıkıyor (delik yeri buna göre) |
| Difüzyon q | Şerit yanarken LED'ler nokta nokta görünüyorsa 0,35–0,45, düz çizgiyse 0,6 |
| Stok | Elindeki metre |

## Yayın

`main` dalına her gönderimde GitHub Actions testleri çalıştırır, `BASE_PATH=/neon-atolye/` ile derler ve GitHub Pages'e yükler (`.github/workflows/deploy.yml`).

## Klasörler

```
src/core/      saf TypeScript (DOM yok): model, geometri, font, planlayıcı, PDF/SVG çıktıları
src/render/    three.js ışık motoru, önizleme, xr/ (WebXR AR)
src/workers/   planlama worker'ı
src/app/       React arayüzü (SVG editör, paneller, yapım modu)
public/fonts/  EMS (OFL) ve Hershey tek-çizgi fontlar, PDF için DejaVu Sans
tests/         Vitest (planlayıcı, fontlar, gerçek tabela regresyonları)
```

## Sonraki adımlar

- AR v2 (`camera-access`):
  - kamera görüntüsü alınacak;
  - duvar ışığı gerçek duvar rengiyle çarpılacak;
  - oda aydınlıkken bile gece simülasyonu yapılabilecek.
- Düğüm düzenleme ve kesişimde hangi çizginin üstte kalacağının seçilmesi.
- Karartmalı geçiş arayüzü.
- Pano konturu ve lazer kesim (DXF).
- "Ölçek yakalama": tüm tabelayı ±%3 ayarlayıp 25 mm'lik artıkları en aza indirme.
- iPhone için fotoğraf + A4 kalibrasyonlu önizleme.
- Her fonttan otomatik orta çizgi çıkarma.
