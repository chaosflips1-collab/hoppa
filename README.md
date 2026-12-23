# Hoppa

Telefonda oynanan 67 adet 3D mini oyun ve bunları toplayan oyun sitesi. Derleme adımı yok, düz ES modülleri.

## Çalıştırma

    node araclar/sunucu.cjs 8080

Sonra tarayıcıda http://localhost:8080. Yayınlamak için klasör herhangi bir statik sunucuya konabilir (`node_modules` ve `araclar` gerekmez).

## Klasörler

- `js/katalog.js`: oyun listesi, açıklamalar, yıldız eşikleri
- `js/oyunlar/`: her oyun tek dosya
- `js/motor.js`: çizim, dokunma, parçacık, gölge
- `js/kit.js`: karakterler, arabalar, ağaçlar, malzemeler
- `js/ses.js`: ses efektleri ve müzik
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

## Ayrı telefondan iki kişi

- `sunucu/`: oda sunucusu (`cd sunucu && npm i && npm start`). Yalnız dokunuşları iki telefon arasında taşır, hiçbir şey saklamaz.
- `js/oda.js`: oda bağlantısı ve eşzamanlı maç. İki telefon aynı tohumla aynı maçı hesaplar, araya yalnız dokunuşlar gider.
- `js/esit.js`: her tarayıcıda aynı sonucu veren matematik.
- Seçenek canlı sitede `js/oda.js` içindeki `YAYINDA` true olunca görünür.
- `vendor/three.module.min.js` içinde tek değişiklik var: kimlik üretimi oyunun tohumlu zarını tüketmesin diye ayrı bir `Math.random` kopyası kullanır.
