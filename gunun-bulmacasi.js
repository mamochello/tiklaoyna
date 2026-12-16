/* Tıklaoyna – Günün Bulmacası
   Her gün (cihazın yerel tarihine göre) havuzdan sıradaki soru gösterilir. */
(function () {
  "use strict";

  // [tür, soru, [seçenekler], doğru seçenek sırası (0'dan), açıklama]
  var S = [
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 2, 6, 12, 20, 30, ?", ["36", "40", "42", "44"], 2, "Sayılar arasındaki farklar 4, 6, 8, 10 diye ikişer artıyor. Sıradaki fark 12 olduğu için 30 + 12 = 42."],
    ["Bilmece", "Ne kadar çok alırsan, o kadar çok geride bırakırsın. Nedir?", ["Zaman", "Adım", "Para", "Nefes"], 1, "Attığın her adım geride bir iz bırakır. Ne kadar çok adım atarsan o kadar çok adımı geride bırakırsın."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Elma, armut, havuç, kiraz", ["Elma", "Armut", "Havuç", "Kiraz"], 2, "Elma, armut ve kiraz meyvedir; havuç ise bir sebzedir."],
    ["Mantık", "Bir koşu yarışında ikinci sıradaki koşucuyu geçtin. Şu anda kaçıncısın?", ["Birinci", "İkinci", "Üçüncü", "Bilinemez"], 1, "İkinciyi geçince onun yerine geçersin; yani ikinci olursun. Birinci olmak için birinciyi geçmen gerekirdi."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 1, 1, 2, 3, 5, 8, ?", ["11", "12", "13", "16"], 2, "Her sayı kendinden önceki iki sayının toplamıdır: 5 + 8 = 13. Bu diziye Fibonacci dizisi denir."],
    ["Kelime", "Hangi kelime tersten okunduğunda da aynıdır?", ["Kalem", "Kabak", "Masa", "Ekmek"], 1, "KABAK tersten de K-A-B-A-K diye okunur. Böyle kelimelere palindrom denir."],
    ["Mantık", "Bir çiftlikte tavuklar ve inekler var. Toplam 10 baş ve 28 ayak sayılıyor. Kaç inek var?", ["3", "4", "5", "6"], 1, "Hepsi tavuk olsaydı 20 ayak olurdu. Fazladan 8 ayak var; her inek tavuktan 2 ayak fazladır, yani 8 ÷ 2 = 4 inek. Kontrol: 4 inek 16 ayak, 6 tavuk 12 ayak, toplam 28."],
    ["Bilmece", "Ağzı var konuşmaz, yatağı var uyumaz. Nedir?", ["Nehir", "Ev", "Mağara", "Çanta"], 0, "Nehrin ağzı (denize döküldüğü yer) ve yatağı (aktığı yol) vardır, ama ne konuşur ne uyur."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Kartal, penguen, serçe, güvercin", ["Kartal", "Penguen", "Serçe", "Güvercin"], 1, "Dördü de kuştur, ama penguen uçamaz. Diğer üçü uçabilen kuşlardır."],
    ["Mantık", "Bir sopayı eşit 5 parçaya ayırmak için en az kaç kez kesmek gerekir?", ["3", "4", "5", "6"], 1, "Her kesim parça sayısını bir artırır. 1 parçadan 5 parçaya ulaşmak için 4 kesim yeterlidir."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 3, 9, 27, 81, ?", ["162", "243", "324", "108"], 1, "Her sayı bir öncekinin 3 katıdır: 81 × 3 = 243."],
    ["Bilmece", "Elleri var alkışlamaz, yüzü var gülmez. Nedir?", ["Bebek", "Saat", "Heykel", "Ayna"], 1, "Saatin akrep ve yelkovanına “el”, kadranına da “yüz” denir. Ama saat ne alkışlar ne güler."],
    ["Mantık", "Bir havuzdaki nilüferler her gün iki katına çıkıyor ve havuz 30. günde tamamen doluyor. Havuzun yarısı kaçıncı gün dolmuştu?", ["15", "20", "28", "29"], 3, "Nilüferler her gün iki katına çıktığı için havuz, tamamen dolduğu günden bir gün önce yarı yarıya doluydu: 29. gün."],
    ["Kelime", "“MERAK” kelimesinin harflerinin hepsi kullanılarak hangi kelime yazılabilir?", ["KALEM", "KREMA", "KEMER", "ARMUT"], 1, "KREMA kelimesi M, E, R, A, K harflerinin tamamını birer kez kullanır. Kalem’de L, Kemer’de iki E, Armut’ta U ve T vardır."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Merkür, Venüs, Ay, Mars", ["Merkür", "Venüs", "Ay", "Mars"], 2, "Merkür, Venüs ve Mars Güneş’in etrafında dönen gezegenlerdir. Ay ise Dünya’nın uydusudur."],
    ["Mantık", "5 makine 5 dakikada 5 parça üretiyor. 100 makine 100 parçayı kaç dakikada üretir?", ["1", "5", "20", "100"], 1, "Her makine 5 dakikada 1 parça üretiyor. 100 makine aynı anda çalışırsa 5 dakikada 100 parça üretir."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 100, 95, 85, 70, ?", ["45", "50", "55", "60"], 1, "Azalma miktarı her adımda 5 artıyor: 5, 10, 15, 20. 70 − 20 = 50."],
    ["Bilmece", "Kurudukça ıslanan şey nedir?", ["Sünger", "Havlu", "Toprak", "Bulut"], 1, "Havlu, bir şeyi kuruladıkça kendisi ıslanır."],
    ["Mantık", "Ahmet’in annesinin üç çocuğu var. İlkinin adı Ocak, ikincisinin adı Şubat. Üçüncü çocuğun adı nedir?", ["Mart", "Nisan", "Ahmet", "Bilinemez"], 2, "Soru zaten Ahmet’in annesinden bahsediyor. Üçüncü çocuk Ahmet’in ta kendisidir."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Gitar, keman, flüt, bağlama", ["Gitar", "Keman", "Flüt", "Bağlama"], 2, "Gitar, keman ve bağlama telli çalgılardır. Flüt ise üflemeli bir çalgıdır."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 1, 4, 9, 16, 25, ?", ["30", "34", "36", "49"], 2, "Dizi kare sayılardan oluşuyor: 1², 2², 3², 4², 5². Sıradaki 6² = 36."],
    ["Mantık", "Bir saat, saat üçte üç kez çalıyor ve üç vuruş toplam 2 saniye sürüyor. Saat altıda altı vuruş kaç saniye sürer? (Vuruşlar arası süre eşit.)", ["4", "5", "6", "10"], 1, "Üç vuruş arasında 2 boşluk vardır, yani her boşluk 1 saniye. Altı vuruş arasında 5 boşluk olduğundan toplam 5 saniye sürer."],
    ["Bilmece", "Dişleri var ama ısırmaz. Nedir?", ["Tarak", "Çatal", "Testere", "Fermuar"], 0, "Tarağın dişleri vardır ama saçı taramaya yarar, ısırmaz. (Testere keser, çatal batar; en doğru cevap taraktır.)"],
    ["Kelime", "Hangisi “siyah” kelimesinin eş anlamlısıdır?", ["Ak", "Kara", "Koyu", "Gri"], 1, "“Kara” ile “siyah” aynı anlamdadır. “Ak” ise “beyaz”ın eş anlamlısıdır."],
    ["Mantık", "Ali, Ayşe’den büyük; Ayşe de Can’dan büyük. En küçük kimdir?", ["Ali", "Ayşe", "Can", "Bilinemez"], 2, "Sıralama büyükten küçüğe Ali, Ayşe, Can şeklindedir. En küçük Can’dır."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Balina, yunus, köpek balığı, fok", ["Balina", "Yunus", "Köpek balığı", "Fok"], 2, "Balina, yunus ve fok memelidir; yavrularını sütle beslerler. Köpek balığı ise bir balıktır."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 2, 3, 5, 7, 11, ?", ["12", "13", "14", "15"], 1, "Dizi asal sayılardan oluşuyor; yalnızca 1’e ve kendisine bölünen sayılar. 11’den sonraki asal sayı 13’tür."],
    ["Bilmece", "Kırılmadan kullanılamayan şey nedir?", ["Bardak", "Yumurta", "Ceviz kabuğu", "Kalem ucu"], 1, "Yumurtayı pişirmek ya da yemek için önce kırman gerekir."],
    ["Mantık", "Üç elman vardı, ikisini aldın. Kaç elman var?", ["1", "2", "3", "5"], 1, "Aldığın iki elma artık senin elinde. Yani iki elman var."],
    ["Kelime", "“KİTAP” kelimesinin harfleriyle hangisi yazılamaz?", ["Kat", "Pati", "İpek", "Kip"], 2, "İpek kelimesinde E harfi var, ama KİTAP kelimesinde E bulunmuyor."],
    ["Mantık", "Bir otobüste 12 yolcu var. İlk durakta 4 kişi iniyor, 3 kişi biniyor. İkinci durakta 5 kişi iniyor, 2 kişi biniyor. Otobüste kaç yolcu kaldı?", ["6", "7", "8", "9"], 2, "12 − 4 + 3 = 11. Sonra 11 − 5 + 2 = 8 yolcu."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 5, 10, 8, 16, 14, ?", ["12", "26", "28", "30"], 2, "Dizi sırayla “2 ile çarp” ve “2 çıkar” işlemlerini tekrarlıyor: 14 × 2 = 28."],
    ["Bilmece", "Çarşıdan aldım bir tane, eve geldim bin tane. Nedir?", ["Nar", "Karpuz", "Mısır", "İncir"], 0, "Bilinen bir Türk bilmecesidir: Nar tek bir meyvedir, ama açınca içinden yüzlerce tane çıkar."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Pazartesi, Mart, Cuma, Pazar", ["Pazartesi", "Mart", "Cuma", "Pazar"], 1, "Pazartesi, Cuma ve Pazar haftanın günleridir. Mart ise bir aydır."],
    ["Mantık", "Bir yılın kaç ayında 28 gün vardır?", ["1", "2", "6", "12"], 3, "Her ayın en az 28 günü vardır. Bu yüzden yılın 12 ayında da 28 gün bulunur."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 1, 8, 27, 64, ?", ["100", "125", "128", "81"], 1, "Dizi küp sayılardan oluşuyor: 1³, 2³, 3³, 4³. Sıradaki 5³ = 125."],
    ["Bilmece", "Boynu var başı yok, kolları var eli yok. Nedir?", ["Gömlek", "Şişe", "Sandalye", "Ağaç"], 0, "Gömleğin yakası “boyun”, yenleri de “kol” sayılır; ama başı ve eli yoktur."],
    ["Mantık", "Bir kitabın sayfa numaralarını yazmak için toplam 15 rakam kullanıldı. Kitap kaç sayfadır?", ["10", "12", "13", "15"], 1, "1’den 9’a kadar 9 rakam kullanılır. Kalan 6 rakam, iki basamaklı 3 sayfa eder: 10, 11 ve 12. Kitap 12 sayfadır."],
    ["Kelime", "“ELMAS” kelimesinin harflerinin hepsi kullanılarak hangi kelime yazılabilir?", ["MASAL", "SELAM", "KALEM", "SALON"], 1, "SELAM kelimesi E, L, M, A, S harflerinin her birini bir kez kullanır. Masal’da iki A, Kalem’de K, Salon’da O ve N vardır."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Kare, dikdörtgen, üçgen, eşkenar dörtgen", ["Kare", "Dikdörtgen", "Üçgen", "Eşkenar dörtgen"], 2, "Kare, dikdörtgen ve eşkenar dörtgen dört kenarlıdır. Üçgenin ise üç kenarı vardır."],
    ["Mantık", "Bir kurbağa 10 metrelik bir kuyunun dibinde. Her gündüz 3 metre tırmanıyor, her gece 2 metre geri kayıyor. Kuyudan kaçıncı gün çıkar?", ["7", "8", "9", "10"], 1, "Her tam gün sonunda 1 metre ilerler. 7 gün sonunda 7 metrededir. 8. gündüz 3 metre tırmanıp 10 metreye ulaşır ve kuyudan çıkar."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 81, 27, 9, 3, ?", ["0", "1", "2", "3"], 1, "Her sayı bir öncekinin üçte biridir: 3 ÷ 3 = 1."],
    ["Bilmece", "Yazın giyinir, kışın soyunur. Nedir?", ["Ağaç", "Dağ", "Kuş", "Deniz"], 0, "Yaprak döken ağaçlar yazın yapraklarla “giyinir”, kışın ise yapraklarını dökerek “soyunur”."],
    ["Mantık", "Bir ayın 1’i salı günüdür. Aynı ayın 22’si hangi gündür?", ["Pazartesi", "Salı", "Çarşamba", "Perşembe"], 1, "22, 1’den 21 gün sonradır. 21 gün tam 3 hafta ettiği için 22’si de salıdır."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? Ankara, İzmir, Bursa, Ege", ["Ankara", "İzmir", "Bursa", "Ege"], 3, "Ankara, İzmir ve Bursa birer şehirdir. Ege ise bir bölge (ve deniz) adıdır."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 0, 3, 8, 15, 24, ?", ["30", "33", "35", "36"], 2, "Her sayı bir kare sayının 1 eksiğidir: 1−1, 4−1, 9−1, 16−1, 25−1. Sıradaki 36 − 1 = 35."],
    ["Mantık", "Bir odanın 4 köşesinin her birinde bir kedi oturuyor. Her kedi karşısında 3 kedi görüyor. Odada kaç kedi var?", ["4", "8", "12", "16"], 0, "Her köşede bir kedi var ve her kedi diğer 3 kediyi görüyor. Toplam 4 kedi."],
    ["Bilmece", "Herkesin kendine ait olan ama başkalarının ondan daha çok kullandığı şey nedir?", ["Telefon", "İsim", "Ev", "Zaman"], 1, "İsmin sana aittir, ama onu en çok seslenirken ve senden bahsederken başkaları kullanır."],
    ["Mantık", "Bir ürünün fiyatına önce %20 indirim, sonra %20 zam yapılıyor. Son fiyat ilk fiyata göre nasıldır?", ["Aynı", "%4 daha ucuz", "%4 daha pahalı", "%2 daha ucuz"], 1, "100 TL’lik ürün %20 indirimle 80 TL olur. 80 TL’ye %20 zam 16 TL eder, son fiyat 96 TL. Yani %4 daha ucuzdur."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? 12, 18, 25, 30", ["12", "18", "25", "30"], 2, "12, 18 ve 30 çift sayıdır ve 6’ya tam bölünür. 25 ise tek sayıdır."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 7, 14, 28, 56, ?", ["84", "98", "112", "70"], 2, "Her sayı bir öncekinin iki katıdır: 56 × 2 = 112."],
    ["Mantık", "Bir binada iki kat arasında eşit sayıda basamak var. 1. kattan 3. kata çıkmak için 40 basamak gerekiyor. 1. kattan 6. kata kaç basamak çıkılır?", ["80", "100", "110", "120"], 1, "1’den 3’e çıkarken 2 kat atlanır, yani her kat arası 20 basamaktır. 1’den 6’ya 5 kat arası vardır: 5 × 20 = 100."],
    ["Kelime", "Hangisi “gece” kelimesinin zıt anlamlısıdır?", ["Akşam", "Sabah", "Gündüz", "Öğle"], 2, "Gecenin zıttı gündüzdür. Akşam, sabah ve öğle günün belli zamanlarını anlatır."],
    ["Bilmece", "Ne kadar çok olursa o kadar az görürsün. Nedir?", ["Sis", "Karanlık", "Duman", "Toz"], 1, "Karanlık arttıkça daha az şey görürsün. Sis ve duman da görüşü azaltır, ama bilmecenin klasik cevabı karanlıktır."],
    ["Mantık", "Bir adam bir fotoğrafa bakıp şöyle diyor: “Kardeşim yok, ama bu adamın babası, babamın oğludur.” Fotoğraftaki kimdir?", ["Kendisi", "Babası", "Oğlu", "Kardeşi"], 2, "Adamın kardeşi olmadığı için “babamın oğlu” kendisidir. Yani fotoğraftaki kişinin babası, konuşan adamın kendisidir; fotoğraftaki kişi onun oğludur."],
    ["Hangisi farklı?", "Hangisi diğerlerinden farklı? 121, 144, 169, 180", ["121", "144", "169", "180"], 3, "121 = 11², 144 = 12², 169 = 13² birer kare sayıdır. 180 ise kare sayı değildir."],
    ["Sayı dizisi", "Dizide soru işaretinin yerine hangi sayı gelmeli? 4, 7, 13, 25, 49, ?", ["73", "96", "97", "98"], 2, "Her sayı bir öncekinin 2 katının 1 eksiğidir: 49 × 2 − 1 = 97."],
    ["Mantık", "Toplamları 20, farkları 4 olan iki sayıdan büyük olan kaçtır?", ["10", "12", "14", "16"], 1, "Büyük sayı = (20 + 4) ÷ 2 = 12. Küçük sayı 8’dir. Kontrol: 12 + 8 = 20, 12 − 8 = 4."],
    ["Mantık", "Bir kilo pamuk mu ağırdır, bir kilo demir mi?", ["Pamuk", "Demir", "İkisi eşit", "Bilinemez"], 2, "İkisi de bir kilodur, yani ağırlıkları eşittir. Demir daha küçük bir hacme sığar, ama ağırlık aynıdır."],
    ["Mantık", "Saat tam 3:15’i gösterirken akrep ile yelkovan arasındaki açı kaç derecedir?", ["0°", "7,5°", "15°", "30°"], 1, "Yelkovan 3’ün üzerindedir. Akrep ise 3’ten 4’e doğru saatin dörtte biri kadar ilerlemiştir. İki sayı arası 30° olduğundan açı 30 ÷ 4 = 7,5° olur."]
  ];

  var GUN = 86400000;
  var BASLANGIC = Date.UTC(2026, 11, 16); // 16 Aralık 2026

  function gunNo(t) {
    var d = new Date(t);
    return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - BASLANGIC) / GUN);
  }
  function sira(n) { return ((n % S.length) + S.length) % S.length; }

  var bugun = gunNo(Date.now());
  var anahtar = "tiklaoyna-bulmaca-" + bugun;

  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function tarihYazi(t) {
    try { return new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return ""; }
  }

  var q = S[sira(bugun)];

  // Ana sayfadaki küçük kutu için soru metni
  var mini = document.getElementById("bulmaca-mini");
  if (mini) mini.textContent = q[1];
  var miniSec = document.getElementById("bulmaca-mini-secenekler");
  if (miniSec) q[2].forEach(function (m) {
    var s = document.createElement("a"); s.href = "/gunun-bulmacasi"; s.textContent = m; s.tabIndex = -1; miniSec.appendChild(s);
  });

  var kutu = document.getElementById("bulmaca");
  if (!kutu) return;

  kutu.innerHTML =
    '<div class="bulmaca-ust"><span class="tag">' + q[0] + '</span><span class="bulmaca-tarih">' + tarihYazi(Date.now()) + '</span></div>' +
    '<p class="bulmaca-soru">' + q[1] + '</p>' +
    '<div class="bulmaca-secenekler"></div>' +
    '<div class="bulmaca-sonuc" hidden></div>';

  var secKutu = kutu.querySelector(".bulmaca-secenekler");
  var sonuc = kutu.querySelector(".bulmaca-sonuc");
  var butonlar = [];

  function goster(secilen) {
    butonlar.forEach(function (b, i) {
      b.disabled = true;
      if (i === q[3]) b.classList.add("dogru");
      else if (i === secilen) b.classList.add("yanlis");
    });
    var bildi = secilen === q[3];
    sonuc.innerHTML = '<p class="bulmaca-durum">' + (bildi ? "🎉 Tebrikler, doğru cevap!" : "Bu sefer olmadı. Doğru cevap: <b>" + q[2][q[3]] + "</b>") + "</p>" +
      '<p>' + q[4] + '</p><p class="bulmaca-yarin">Yarın yeni bir bulmaca seni bekliyor.</p>';
    sonuc.hidden = false;
    geriSayim();
  }

  function geriSayim() {
    var el = sonuc.querySelector(".bulmaca-yarin");
    if (!el) return;
    function guncelle() {
      var s = new Date(); var y = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1);
      var dk = Math.max(0, Math.ceil((y - s) / 60000));
      var sa = Math.floor(dk / 60); el.textContent = "Yeni bulmacaya " + (sa > 0 ? sa + " saat " : "") + (dk % 60) + " dakika kaldı.";
    }
    guncelle(); setInterval(guncelle, 30000);
  }

  q[2].forEach(function (metin, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "bulmaca-secenek";
    b.textContent = metin;
    b.addEventListener("click", function () { yaz(anahtar, String(i)); goster(i); });
    secKutu.appendChild(b);
    butonlar.push(b);
  });

  var onceki = oku(anahtar);
  if (onceki !== null && !isNaN(+onceki)) goster(+onceki);

  // Dünün bulmacası
  var dun = document.getElementById("dunun-bulmacasi");
  if (dun) {
    var y = S[sira(bugun - 1)];
    dun.innerHTML = '<span class="bulmaca-dun-baslik">Dünün bulmacası</span><p class="bulmaca-dun-soru">' + y[1] + '</p><details><summary>Cevabı göster</summary><p>Doğru cevap: <b>' + y[2][y[3]] + '</b>. ' + y[4] + '</p></details>';
  }

})();
