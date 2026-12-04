/* 3. TEMA — Dünden Bugüne: Destan, Mesnevi, Fabl */
(function (root) {
  const { K, cards, wrap, bullets } = root.LH, L = root.LESSON;
  const TH = 'Tema 3 · Dünden Bugüne';
  const V0 = { x0: 0, x1: 12, y0: 0, y1: 8 };
  const FORMS = [['Koşuk', ['a', 'a', 'a', 'b', '', 'c', 'c', 'c', 'b'], 'dörtlük · hece'], ['Gazel', ['a', 'a', '', 'b', 'a', '', 'c', 'a'], 'beyit · aruz · 5–15 beyit'], ['Kaside', ['a', 'a', '', 'b', 'a', '', 'c', 'a'], 'beyit · aruz · 33–99 beyit'], ['Mesnevi', ['a', 'a', '', 'b', 'b', '', 'c', 'c'], 'beyit · aruz · binlerce beyit'], ['Rubai', ['a', 'a', 'b', 'a'], 'dörtlük · aruz · tek dörtlük'], ['Koşma', ['a', 'b', 'a', 'b', '', 'c', 'c', 'c', 'b'], 'dörtlük · 11\'li hece']];
  const colOf = (S, l) => ({ a: S.c.y, b: S.c.a, c: S.c.c, d: S.c.d }[l] || S.c.ink);
  function scheme(S, letters, x, y, o = {}) { let k = 0; letters.forEach(l => { if (!l) { y -= .35; return; } S.box(x, y - .32, o.w || 3, .55, S.c.muted, '', { fill: .07, w: 1, alpha: o.alpha ?? 1 }); S.text(x + (o.w || 3) + .4, y - .05, l, colOf(S, l), { size: 20, bold: true, alpha: o.alpha ?? 1 }); y -= .65; k++; }); }

  /* ---------- 7. Destan ---------- */
  L.push({
    id: 'e7', theme: TH, title: 'Destan', view: V0,
    steps: [
      {
        id: 'e7-1',
        say: 'Üçüncü temamız Dünden Bugüne. Destanlar; bir milletin hayatında derin izler bırakan savaş, göç, kıtlık gibi olayları, olağanüstü kahramanlar etrafında anlatan uzun manzum eserlerdir. Bir milletin ortak hafızasıdır. Destanlar uzun bir süreçte oluşur: önce olay yaşanır, sonra halk arasında anlatılarak yayılır, ozanlar tarafından şekillendirilir ve en sonunda yazıya geçirilir.',
        show: K`\text{Olay} \to \text{Yayılma} \to \text{Şekillenme (ozan)} \to \text{Yazıya geçirilme}`,
        draw(S, p) {
          const { c } = S, F = [['Olay', 'savaş, göç…', c.d], ['Yayılma', 'halk anlatır', c.b], ['Şekillenme', 'ozanlar', c.a], ['Yazıya geçirilme', 'derleme', c.c]];
          F.forEach(([t, d, col], i) => { const a = S.e(p, .4 + i * .12, .48 + i * .12); S.box(.3 + i * 2.95, 3.4, 2.6, 2, col, '', { alpha: a }); S.text(1.6 + i * 2.95, 4.7, t, col, { size: i === 3 ? 16 : 21, bold: true, alpha: a }); S.text(1.6 + i * 2.95, 3.9, d, S.c.ink, { size: 15, alpha: a }); if (i < 3) S.arrow(2.95 + i * 2.95, 4.4, 3.2 + i * 2.95, 4.4, c.muted, { alpha: a, w: 2 }); });
          S.text(6, 6.8, 'Destan: milletin ortak hafızası', c.y, { size: 26, bold: true, alpha: S.e(p, .05, .2) });
        }
      },
      {
        id: 'e7-2',
        say: 'Destanlar ikiye ayrılır. Halkın ortak ürünü olan, anonim destanlara doğal destan denir. Belli bir şairin, destan özelliklerini kullanarak yazdığı eserlere ise yapma destan denir. Firdevsî nin Şehnâme si ve Nâzım Hikmet in Kuvâyi Milliye Destanı yapma destanlara örnektir. İslamiyet öncesi Türk destanları arasında Yaratılış, Alp Er Tunga, Şu, Oğuz Kağan, Bozkurt, Ergenekon ve Göç destanları sayılabilir.',
        show: K`\text{Doğal destan (anonim)} \qquad \text{Yapma destan (şair)}`,
        draw(S, p) {
          const { c } = S, a = S.e(p, .05, .2), b = S.e(p, .25, .4);
          S.box(.5, 4.8, 5.2, 2.4, c.c, '', { alpha: a }); S.text(3.1, 6.5, 'Doğal destan', c.c, { size: 24, bold: true, alpha: a }); S.text(3.1, 5.5, 'anonim · halkın ortak ürünü', c.ink, { size: 15, alpha: a });
          S.box(6.3, 4.8, 5.2, 2.4, c.b, '', { alpha: b }); S.text(8.9, 6.5, 'Yapma destan', c.b, { size: 24, bold: true, alpha: b }); S.text(8.9, 5.6, 'Şehnâme (Firdevsî)', c.ink, { size: 15, alpha: b }); S.text(8.9, 5.1, 'Kuvâyi Milliye (Nâzım Hikmet)', c.ink, { size: 15, alpha: b });
          ['Yaratılış', 'Alp Er Tunga', 'Şu', 'Oğuz Kağan', 'Bozkurt', 'Ergenekon', 'Göç'].forEach((t, i) => S.box(.3 + (i % 4) * 2.9, i < 4 ? 2.6 : 1.2, 2.6, 1, t === 'Oğuz Kağan' ? c.y : c.a, t, { size: 15, alpha: S.e(p, .55 + i * .05, .6 + i * .05), fill: t === 'Oğuz Kağan' ? .3 : .1 }));
          S.text(6, 3.9, 'İslamiyet öncesi Türk destanları', c.muted, { size: 15, bold: true, alpha: S.e(p, .55, .6) });
        }
      },
      {
        id: 'e7-3',
        say: 'Kitabındaki Oğuz Kağan Destanı, Uygur harfleriyle yazılmış bir nüshayla günümüze ulaşmıştır. Destanda Oğuz Kağan ın doğumu olağanüstüdür: annesinin sütünü bir kez emer, sonra çiğ et ve şarap ister; kırk günde büyüyüp yürür. Halkı rahatsız eden bir canavarı öldürür. Gökten inen ışığın içindeki bir kızla evlenir ve Gün, Ay, Yıldız adında üç oğlu olur. Ağaç kovuğundaki bir kızla evlenir ve Gök, Dağ, Deniz adlı üç oğlu daha olur.',
        show: K`\text{Olağanüstü doğum} \cdot \text{40 günde büyüme} \cdot \text{Gün, Ay, Yıldız} \cdot \text{Gök, Dağ, Deniz}`,
        draw(S, p) {
          const { c } = S;
          S.circle(6, 4.2, 1.3, c.y, { fill: .2, alpha: S.e(p, .05, .2) }); S.text(6, 4.2, 'Oğuz Kağan', c.y, { size: 20, bold: true, alpha: S.e(p, .05, .2) });
          S.text(6, 6.9, 'olağanüstü doğum · kırk günde büyüme', c.d, { size: 19, bold: true, alpha: S.e(p, .15, .3) });
          ['Gün', 'Ay', 'Yıldız'].forEach((t, i) => { const a = S.e(p, .58 + i * .05, .64 + i * .05); S.arrow(4.8, 4.4, 2.1, 5.6 - i * 1.3, c.a, { alpha: a, w: 2 }); S.box(.4, 5.25 - i * 1.3, 1.9, .75, c.a, t, { size: 17, alpha: a }); });
          ['Gök', 'Dağ', 'Deniz'].forEach((t, i) => { const a = S.e(p, .76 + i * .05, .82 + i * .05); S.arrow(7.2, 4.4, 9.9, 5.6 - i * 1.3, c.c, { alpha: a, w: 2 }); S.box(9.7, 5.25 - i * 1.3, 1.9, .75, c.c, t, { size: 17, alpha: a }); });
          S.text(1.35, 1.2, 'gökten inen ışıktaki kız', c.a, { size: 13, alpha: S.e(p, .58, .65) }); S.text(10.65, 1.2, 'ağaç kovuğundaki kız', c.c, { size: 13, alpha: S.e(p, .76, .82) });
        }
      },
      {
        id: 'e7-4',
        say: 'Oğuz Kağan seferlerinde, gök tüylü, gök yeleli bir bozkurdun rehberliğinde yol alır. Bozkurt motifi, Türk destanlarında kutsal yol göstericiyi simgeler. Oğuz Kağan, seferlerde gösterdikleri yararlılıklara göre beylerine Kıpçak, Karluk, Kalaç gibi adlar verir; böylece Oğuz boylarının adlarının kökeni de anlatılmış olur. Destanın sonunda ülkesini oğulları arasında paylaştırır.',
        show: K`\text{Motifler: bozkurt (yol gösterici), ışık, ağaç, boy adlarının kökeni}`,
        draw(S, p) {
          const { c } = S, x = 1 + 8 * S.e(p, .1, .55);
          S.seg(.5, 3, 11.5, 3, c.muted, { w: 2, dash: [8, 6] });
          S.text(x, 3.6, '🐺', c.a, { size: 40 }); S.text(x - 1.6, 3.6, '⚑', c.y, { size: 34, alpha: S.e(p, .05, .15) });
          S.text(6, 6.8, 'gök tüylü, gök yeleli bozkurt → yol gösterir', c.a, { size: 20, bold: true, alpha: S.e(p, .1, .25) });
          ['Kıpçak', 'Karluk', 'Kalaç'].forEach((t, i) => S.box(1.5 + i * 3.2, .9, 2.8, 1, c.b, t, { size: 18, alpha: S.e(p, .6 + i * .07, .66 + i * .07) }));
          S.text(6, 2.3, 'boy adlarının kökeni', c.b, { size: 16, bold: true, alpha: S.e(p, .6, .66) });
        }
      }
    ],
    lab: cards([['Destan', 'Bir milletin hayatını derinden etkileyen olayları olağanüstü kahramanlar etrafında anlatan uzun manzum eser.'], ['Doğal destan', 'Halkın ortak ürünü olan, anonim destan.'], ['Yapma destan', 'Bir şairin destan özelliklerini kullanarak yazdığı eser (Şehnâme, Kuvâyi Milliye).'], ['Motif', 'Eserlerde tekrar eden, anlam taşıyan küçük öge: bozkurt, ışık, kırk sayısı…'], ['Bozkurt', 'Türk destanlarında kutsal yol göstericiyi simgeleyen motif.'], ['Olağanüstülük', 'Kahramanın doğumu, büyümesi ve güçlerindeki gerçek dışı özellikler.']]),
    quiz: [
      { q: 'Belli bir şairin destan özelliklerini kullanarak yazdığı eserlere ne ad verilir?', opts: ['Doğal destan', 'Yapma destan', 'Mesnevi', 'Fabl'], a: 1, ex: 'Şairi belli destanlara yapma destan denir.' },
      { q: 'Oğuz Kağan Destanı\'nda kahramana yol gösteren hayvan hangisidir?', opts: ['Kartal', 'At', 'Bozkurt', 'Geyik'], a: 2, ex: 'Gök tüylü, gök yeleli bozkurt Oğuz Kağan\'a yol gösterir.' },
      { q: 'Aşağıdakilerden hangisi destanların oluşum aşamalarından biri değildir?', opts: ['Olayın yaşanması', 'Halk arasında yayılma', 'Yazıya geçirilme', 'Gazete tefrikası'], a: 3, ex: 'Destanlar sözlü gelenekte oluşur; gazete tefrikası modern bir yayın biçimidir.' }
    ]
  });

  /* ---------- 8. Mesnevi ---------- */
  L.push({
    id: 'e8', theme: TH, title: 'Mesnevi ve Harnâme', view: V0,
    steps: [
      {
        id: 'e8-1',
        say: 'Mesnevi, Divan edebiyatında uzun hikâyeleri anlatmak için kullanılan nazım biçimidir. En önemli özelliği, her beytin kendi içinde kafiyeli olmasıdır: a a, b b, c c diye ilerler. Bu sayede şair her beyitte yeni bir kafiye kullanabilir ve binlerce beyitlik eserler yazabilir. Gazelde ise bütün beyitler aynı kafiyeye bağlanır.',
        show: K`\text{Mesnevi: } aa,\ bb,\ cc \ \dots \qquad \text{Gazel: } aa,\ ba,\ ca \ \dots`,
        draw(S, p) {
          const { c } = S;
          S.text(3, 7.3, 'Mesnevi', c.c, { size: 24, bold: true, alpha: S.e(p, .1, .2) }); scheme(S, ['a', 'a', '', 'b', 'b', '', 'c', 'c', '', 'd', 'd'], 1, 6.5, { alpha: S.e(p, .1, .35) });
          S.text(9, 7.3, 'Gazel', c.y, { size: 24, bold: true, alpha: S.e(p, .5, .6) }); scheme(S, ['a', 'a', '', 'b', 'a', '', 'c', 'a', '', 'd', 'a'], 7, 6.5, { alpha: S.e(p, .5, .7) });
        }
      },
      {
        id: 'e8-2',
        say: 'Mesneviler aruzun kısa kalıplarıyla yazılır ve aşk, din, tasavvuf, ahlak, kahramanlık gibi pek çok konuyu işler. Leylâ vü Mecnûn ve Hüsrev ü Şîrîn gibi aşk hikâyeleri en bilinenleridir. Bir şairin beş mesneviden oluşan eser grubuna hamse denir.',
        show: K`\text{Hamse: bir şairin beş mesnevisi}`,
        draw(S, p) {
          const { c } = S;
          ['aşk', 'din', 'tasavvuf', 'ahlak', 'kahramanlık', 'mizah'].forEach((t, i) => S.box(.6 + (i % 3) * 3.75, i < 3 ? 5.6 : 4.2, 3.3, 1.1, [c.d, c.a, c.c, c.b, c.y, c.muted][i], t, { size: 19, alpha: S.e(p, .08 + i * .07, .14 + i * .07) }));
          S.text(6, 7.4, 'Mesnevinin konuları', c.ink, { size: 22, bold: true });
          for (let i = 0; i < 5; i++) S.box(1.6 + i * 1.8, 1.4, 1.5, 1.6, c.y, String(i + 1), { size: 22, alpha: S.e(p, .65 + i * .05, .7 + i * .05) });
          S.text(6, 3.4, 'Hamse = 5 mesnevi', c.y, { size: 20, bold: true, alpha: S.e(p, .65, .72) });
        }
      },
      {
        id: 'e8-3',
        say: 'Kitabındaki Harnâme, on beşinci yüzyıl şairi Şeyhî nin mizahi bir mesnevisidir. Harnâme, eşek nâme demektir. Hikâyede yük taşımaktan yorulmuş, zayıf bir eşek, tarlada otlayan boynuzlu öküzleri görür ve boynuz sahibi olmak ister. Boynuz aramak için çıktığı yolda bir tarlaya girer; tarla sahibi onu yakalar ve kulaklarını keser. Eşek, boynuz isterken kulaklarından olur.',
        show: K`\textit{Harnâme} \ (\text{Şeyhî, 15. yy}):\ \text{boynuz isterken kulaklarından olan eşek}`,
        draw(S, p) {
          const { c } = S, steps = [['yük taşıyan eşek', '🐴', c.muted], ['öküzleri görür', '🐂', c.b], ['boynuz ister', '❓', c.y], ['tarlaya girer', '🌾', c.c], ['kulaklarından olur', '✂️', c.d]];
          steps.forEach(([t, e, col], i) => { const a = S.e(p, .2 + i * .13, .28 + i * .13); S.box(.2 + i * 2.37, 3.2, 2.17, 2.6, col, '', { alpha: a }); S.text(1.28 + i * 2.37, 4.9, e, col, { size: 34, alpha: a }); S.text(1.28 + i * 2.37, 3.7, t, S.c.ink, { size: 13, bold: true, alpha: a }); });
          S.text(6, 7, 'Harnâme — Şeyhî', c.y, { size: 24, bold: true, alpha: S.e(p, .05, .15) });
        }
      },
      {
        id: 'e8-4',
        say: 'Harnâme, fabl özellikleri taşıyan, alegorik ve eleştirel bir eserdir. Şeyhî, eşeğin hikâyesi aracılığıyla, hak etmediği şeyleri isteyen açgözlü insanları ve dönemin bazı kişilerini ince bir mizahla eleştirir. Ana fikir şudur: Elindekinin değerini bilmeyip fazlasını isteyen, sahip olduğunu da kaybedebilir.',
        show: K`\text{Ders: açgözlülük, elindekini de kaybettirir (kanaat)}`,
        draw(S, p) {
          const { c } = S;
          bullets(S, p, .8, 6.8, [['Mesnevi nazım biçimi (aa, bb, cc)', c.c], ['Fabl özellikleri: hayvan kahraman', c.a], ['Alegorik ve eleştirel', c.b], ['İnce bir mizah', c.y]], { t0: .08, dt: .12 });
          S.box(1.2, .8, 9.6, 1.6, c.d, 'Elindekinin değerini bilmeyen, onu da kaybedebilir.', { size: 19, alpha: S.e(p, .62, .75) });
        }
      }
    ],
    lab: {
      hint: 'Nazım biçimlerini karşılaştır: kaydırıcıyla biçim seç, kafiye düzenine bak.',
      pts: {}, view: V0, sliders: [{ k: 'i', label: 'Nazım biçimi', min: 1, max: FORMS.length, step: 1, val: 4 }],
      draw(S, P, V) { const [n, sch, d] = FORMS[V.i - 1]; S.text(6, 7.5, n, S.c.y, { size: 30, bold: true }); scheme(S, sch, 3.6, 6.6, { w: 3.6 }); S.text(6, .5, d, S.c.muted, { size: 17, bold: true }); },
      info(P, V) { const [n, sch, d] = FORMS[V.i - 1]; return `<div class="big">${n}</div><p>Kafiye: <b>${sch.filter(Boolean).join('').replace(/(..)/g, '$1 ')}</b></p><p>${d}</p>`; }
    },
    quiz: [
      { q: 'Mesnevinin kafiye düzeni hangisidir?', opts: ['aa ba ca', 'aa bb cc', 'abab cccb', 'aaab'], a: 1, ex: 'Mesnevide her beyit kendi içinde kafiyelidir.' },
      { q: 'Bir şairin beş mesneviden oluşan eser grubuna ne ad verilir?', opts: ['Divan', 'Hamse', 'Tezkire', 'Kaside'], a: 1, ex: 'Beş mesneviden oluşan esere hamse denir.' },
      { q: 'Harnâme\'deki eşeğin başına gelen nedir?', opts: ['Boynuz sahibi olur', 'Kulaklarından olur', 'Kral olur', 'Konuşmayı öğrenir'], a: 1, ex: 'Boynuz isterken kulaklarını kaybeder.' }
    ]
  });

  /* ---------- 9. Fabl ---------- */
  L.push({
    id: 'e9', theme: TH, title: 'Fabl', view: V0,
    steps: [
      {
        id: 'e9-1',
        say: 'Fabl, kahramanları çoğunlukla hayvanlar olan ve okura ders vermeyi amaçlayan kısa anlatılardır. Fablda hayvanlar insanlar gibi konuşur, düşünür ve davranır. Her hayvan bir insan tipini temsil eder: tilki kurnazlığı, aslan gücü, karınca çalışkanlığı simgeler. Fablın sonunda genellikle açıkça ya da sezdirilerek bir ders verilir. Bu yüzden fablın üslubu didaktiktir, yani öğreticidir.',
        show: K`\text{Fabl: hayvan kahramanlar, sembolik tipler, didaktik (ders veren)}`,
        draw(S, p) {
          const { c } = S, A = [['🦊', 'kurnazlık', c.b], ['🦁', 'güç', c.y], ['🐜', 'çalışkanlık', c.c], ['🐰', 'zekâ', c.a]];
          A.forEach(([e, t, col], i) => { const a = S.e(p, .3 + i * .1, .38 + i * .1); S.box(.5 + i * 2.85, 3.4, 2.5, 2.6, col, '', { alpha: a }); S.text(1.75 + i * 2.85, 5.1, e, col, { size: 42, alpha: a }); S.text(1.75 + i * 2.85, 3.9, t, S.c.ink, { size: 17, bold: true, alpha: a }); });
          S.text(6, 7, 'Fabl', c.y, { size: 30, bold: true }); S.text(6, 1.8, 'sonunda: ders (didaktik üslup)', c.d, { size: 20, bold: true, alpha: S.e(p, .78, .88) });
        }
      },
      {
        id: 'e9-2',
        say: 'Fabl, dünya edebiyatının en eski türlerinden biridir. Eski Yunan da Ezop ün fablları, Hint edebiyatında Beydebâ nın Kelile ve Dimne si ve Fransız şair La Fontaine in fablları en ünlü örneklerdir. Edebiyatımızda Mevlânâ nın Mesnevî sinde ve Şeyhî nin Harnâme sinde fabl özellikleri görülür. Tanzimat döneminde Şinasi, La Fontaine den çeviriler yapmıştır.',
        show: K`\text{Ezop} \cdot \text{Beydebâ (Kelile ve Dimne)} \cdot \text{La Fontaine} \cdot \text{Mevlânâ} \cdot \text{Şinasi}`,
        draw(S, p) {
          const { c } = S, T = [['Ezop', 'Eski Yunan', c.a], ['Beydebâ', 'Kelile ve Dimne', c.b], ['Mevlânâ', 'Mesnevî', c.c], ['La Fontaine', 'Fransa', c.d], ['Şinasi', 'Tanzimat çevirileri', c.y]];
          S.seg(.5, 4, 11.5, 4, c.muted, { w: 3, p: S.e(p, .05, .2) });
          T.forEach(([t, d, col], i) => { const a = S.e(p, .2 + i * .12, .28 + i * .12), x = 1.3 + i * 2.35, up = i % 2 === 0; S.circle(x, 4, .14, col, { fill: .9, alpha: a }); S.seg(x, 4, x, up ? 5 : 3, col, { alpha: a }); S.box(x - 1.1, up ? 5 : 1.6, 2.2, 1.4, col, '', { alpha: a }); S.text(x, up ? 6 : 2.6, t, col, { size: 16, bold: true, alpha: a }); S.text(x, up ? 5.4 : 2, d, S.c.ink, { size: 12, alpha: a }); });
        }
      },
      {
        id: 'e9-3',
        say: 'Kitabındaki Aslan ve Av Hayvanları fablı, Kelile ve Dimne geleneğinden gelir. Ormandaki hayvanlar, aslanın her gün av peşinde koşup ortalığı kırıp geçirmesinden bıkar. Aslanla anlaşır ve ona her gün sırayla bir hayvanı yem olarak göndermeye karar verirler. Sıra tavşana gelince, tavşan aklını kullanır: aslana, yolda kendisinden daha güçlü bir aslan gördüğünü söyler ve onu bir kuyunun başına götürür. Aslan, kuyudaki suda kendi aksini görüp rakibi sanır ve kuyuya atlar.',
        show: K`\text{Aslan ve Av Hayvanları: güce karşı akıl}`,
        draw(S, p) {
          const { c } = S, F = [['🦁', 'aslan ormanı kırıp geçirir', c.y], ['🤝', 'her gün bir hayvan', c.b], ['🐰', 'sıra tavşanda', c.a], ['🕳️', 'kuyudaki aksi', c.c]];
          F.forEach(([e, t, col], i) => { const a = S.e(p, .1 + i * .2, .2 + i * .2); S.box(.3 + i * 2.95, 3, 2.6, 3, col, '', { alpha: a }); S.text(1.6 + i * 2.95, 5, e, col, { size: 40, alpha: a }); S.text(1.6 + i * 2.95, 3.6, t, S.c.ink, { size: 13, bold: true, alpha: a }); if (i < 3) S.arrow(2.95 + i * 2.95, 4.5, 3.2 + i * 2.95, 4.5, c.muted, { alpha: a, w: 2 }); });
          S.text(6, 7, 'Aslan ve Av Hayvanları', c.y, { size: 24, bold: true });
        }
      },
      {
        id: 'e9-4',
        say: 'Bu fablın verdiği ders açıktır: Akıl, kaba kuvvetten üstündür; en güçlü olan bile kibri yüzünden yenilebilir. Bir fabl yazarken şu adımları izleyebilirsin: Önce vermek istediğin dersi belirle. Bu derse uygun hayvan tiplerini seç. Kısa bir olay örgüsü kur ve sonunda dersi açıkça ya da sezdirerek ver.',
        show: K`\text{Ders: akıl} > \text{kaba kuvvet} \qquad \text{Fabl yazma: ders} \to \text{tipler} \to \text{olay} \to \text{sonuç}`,
        draw(S, p) {
          const { c } = S;
          S.box(1.2, 5.6, 9.6, 1.5, c.y, 'Akıl, kaba kuvvetten üstündür.', { size: 24, alpha: S.e(p, .05, .2) });
          [['1. Dersi belirle', c.a], ['2. Hayvan tiplerini seç', c.c], ['3. Kısa olay örgüsü kur', c.b], ['4. Dersi ver', c.d]].forEach(([t, col], i) => S.box(.4 + i * 2.85, 2.4, 2.65, 1.6, col, t, { size: 14, alpha: S.e(p, .5 + i * .1, .58 + i * .1) }));
          S.text(6, 4.6, 'Fabl yazma adımları', c.ink, { size: 18, bold: true, alpha: S.e(p, .45, .52) });
        }
      }
    ],
    lab: cards([['Fabl', 'Kahramanları çoğunlukla hayvanlar olan, ders vermeyi amaçlayan kısa anlatı.'], ['Didaktik üslup', 'Öğretici, ders veren anlatım.'], ['Kişileştirme', 'Hayvanlara insan gibi konuşma, düşünme özelliği verme.'], ['Ezop', 'Eski Yunan\'ın ünlü fabl anlatıcısı.'], ['Kelile ve Dimne', 'Beydebâ\'ya ait, Hint kaynaklı ünlü fabl kitabı.'], ['La Fontaine', 'Fabllarıyla tanınan Fransız şair.']]),
    quiz: [
      { q: 'Fablın temel amacı nedir?', opts: ['Eğlendirmek', 'Ders vermek', 'Tarihî bilgi aktarmak', 'Ölçülü söz söylemek'], a: 1, ex: 'Fabl didaktik bir türdür; amacı ders vermektir.' },
      { q: 'Kelile ve Dimne hangi edebiyattan çıkmıştır?', opts: ['Yunan', 'Hint', 'Fransız', 'Arap'], a: 1, ex: 'Beydebâ\'nın Kelile ve Dimne\'si Hint kaynaklıdır.' },
      { q: 'Aslan ve Av Hayvanları fablında aslanı kim yener?', opts: ['Tilki', 'Kurt', 'Tavşan', 'Fil'], a: 2, ex: 'Tavşan zekâsıyla aslanı kuyuya düşürür.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
