# Hoppa

Telefonda oynanan 80 adet 3D mini oyun ve bunları toplayan oyun sitesi. Derleme adımı yok, düz ES modülleri.

## Çalıştırma

    node araclar/sunucu.cjs 8080

Sonra tarayıcıda http://localhost:8080. Yayınlamak için klasör herhangi bir statik sunucuya konabilir (`node_modules` ve `araclar` gerekmez).

## Klasörler

- `js/katalog.js`: oyun listesi, açıklamalar, yıldız eşikleri
- `js/oyunlar/`: her oyun tek dosya
- `js/motor.js`: çizim, dokunma, parçacık, gölge
- `js/ekran.js`: çok kişilik oyunda ekranı cihaza sabitler (`ekran: "dik"` karşılıklı, `"yatay"` yan yana)
- `js/parti.js`, `js/dolap.js`, `js/kese.js`, `js/giysi.js`: parti modu, dolap, altın ve görevler, kıyafetler
- `js/kit.js`: karakterler, arabalar, ağaçlar, malzemeler
- `js/ses.js`: ses efektleri ve müzik
- `site/`: canlı sitenin köküne olduğu gibi çıkan dosyalar (gizlilik sayfası, lisanslar, ileride app-ads.txt)
- `resim/`: kapaklar (`node araclar/kapak.cjs` ile yeniden üretilir)

## Yeni oyun ekleme

1. `js/oyunlar/<id>.js` içinde `export default function (m, ui, secim)` yaz. `adim(dt)`, `bas`, `surukle`, `birak`, `kaydir`, `tus` ve temizlik için `d()` döndür.
2. `js/katalog.js` listesine ekle.
3. `node araclar/kapak.cjs <id>` ile kapağını üret.

## Test

    npm install
    node araclar/dene.cjs     # botlar bütün oyunları oynar
    node araclar/dokun.cjs    # gerçek dokunma ve ekran akışı

Rekorlar, yıldızlar ve ayarlar yalnızca oynanan cihazın tarayıcısında saklanır.

## Çok kişilik oyunlar

- `js/cok.js`: 2-4 kişilik oyunların ortak kısmı (renkler, köşeler, puan tablosu, zar, tek kişide bilgisayar rakipler). Katalogda `cok: 4` ve `modlar` ile açılır.
- `kol` parmağı çektiğin yöne gitme, `dugmeler` yan yana oynanan oyunların düğmeleri, `m.bol(n)` herkese ayrı görüş (bölünmüş ekran).
- Aynı telefonda 3-4 kişi kendi rengindeki köşeye dokunur; `sirali: true` olanlar sırayla oynanır.

## Ayrı telefonlardan oynama (2-4 kişi)

- `sunucu/`: oda sunucusu (`cd sunucu && npm i && npm start`). Yalnız dokunuşları telefonlar arasında taşır, hiçbir şey saklamaz.
- `js/oda.js`: oda bağlantısı ve eşzamanlı maç. Bütün telefonlar aynı tohumla aynı maçı hesaplar, araya yalnız dokunuşlar gider.
- `js/esit.js`: her tarayıcıda aynı sonucu veren matematik.
- Seçenek canlı sitede `js/oda.js` içindeki `YAYINDA` true olunca görünür.
- `vendor/three.module.min.js` içinde tek değişiklik var: kimlik üretimi oyunun tohumlu zarını tüketmesin diye ayrı bir `Math.random` kopyası kullanır.

## Android

`android/` klasörü siteyi uygulamanın içine koyar ve reklamı ekler. `android/reklam.properties` içindeki kimlikler Google'ın deneme kimlikleridir; yayından önce gerçekleriyle değişir. İmza dosyası depoda durmaz. Mağaza görselleri `node araclar/magaza.cjs` ile üretilir, metinler `magaza/metin.md` içinde.
