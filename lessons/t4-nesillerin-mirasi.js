/* 4. TEMA — Nesillerin Mirası: Dede Korkut, Tanzimat Şiiri, Hikâye */
(function (root) {
  const { K, cards, wrap, bullets } = root.LH, L = root.LESSON;
  const TH = 'Tema 4 · Nesillerin Mirası';
  const V0 = { x0: 0, x1: 12, y0: 0, y1: 8 };
  const HL = 'rgba(255,224,102,.3)';

  /* ---------- 10. Dede Korkut ---------- */
  L.push({
    id: 'e10', theme: TH, title: 'Dede Korkut Hikâyeleri', view: V0,
    steps: [
      {
        id: 'e10-1',
        say: 'Son temamız Nesillerin Mirası. Dede Korkut Hikâyeleri, Oğuz Türklerinin hayatını, inançlarını ve kahramanlıklarını anlatan, sözlü gelenekten gelen hikâyelerdir. On beşinci ve on altıncı yüzyıllarda yazıya geçirildiği düşünülmektedir. Bilinen iki nüshası vardır: Dresden nüshasında on iki, Vatikan nüshasında altı hikâye bulunur. Bu hikâyeler, destan geleneğinden halk hikâyesine geçişin ürünüdür.',
        show: K`\text{Destan} \to \textbf{Dede Korkut} \to \text{Halk hikâyesi} \qquad \text{Dresden (12), Vatikan (6)}`,
        draw(S, p) {
          const { c } = S, F = [['Destan', c.a], ['Dede Korkut Hikâyeleri', c.y], ['Halk hikâyesi', c.c]];
          F.forEach(([t, col], i) => { const a = S.e(p, .5 + i * .1, .58 + i * .1); S.box(.3 + i * 4, 4.4, 3.4, 1.6, col, t, { size: i === 1 ? 17 : 21, alpha: a, fill: i === 1 ? .3 : .12 }); if (i < 2) S.arrow(3.75 + i * 4, 5.2, 4.25 + i * 4, 5.2, c.muted, { alpha: a, w: 2.5 }); });
          S.text(6, 7.2, 'Oğuz Türklerinin hayatı ve kahramanlıkları', c.ink, { size: 21, bold: true, alpha: S.e(p, .05, .2) });
          [['Dresden nüshası', '12 hikâye'], ['Vatikan nüshası', '6 hikâye']].forEach(([t, d], i) => S.box(1.6 + i * 4.6, 1.4, 4, 1.6, c.b, `${t} · ${d}`, { size: 16, alpha: S.e(p, .3 + i * .08, .38 + i * .08) }));
        }
      },
      {
        id: 'e10-2',
        say: 'Dede Korkut Hikâyelerinin anlatımında nazım ve nesir iç içedir. Olaylar düz yazıyla anlatılır; kahramanların duygularını dile getirdikleri, dua ve övgü içeren manzum bölümlere ise soylama denir. Hikâyeler genellikle bir giriş bölümüyle başlar ve Dede Korkut un hikâyenin sonunda gelip boy boylayıp soy soylaması, yani hikâyeyi derleyip anlatması ve dua etmesiyle biter.',
        show: K`\text{nesir (olay)} + \text{nazım (soylama)} \qquad \text{sonunda Dede Korkut: boy boylar, soy soylar, dua eder}`,
        draw(S, p) {
          const { c } = S, F = [['Giriş', c.b], ['Olay (nesir)', c.a], ['Soylama (nazım)', c.y], ['Olay (nesir)', c.a], ['Dede Korkut: dua', c.c]];
          F.forEach(([t, col], i) => { const a = S.e(p, .1 + i * .12, .18 + i * .12); S.box(.2 + i * 2.37, 3.6, 2.17, 1.8, col, t, { size: 13, alpha: a, fill: col === c.y ? .3 : .12 }); });
          S.text(6, 6.8, 'nazım + nesir iç içe', c.ink, { size: 24, bold: true, alpha: S.e(p, .05, .15) });
          S.text(6, 2.4, '“boy boylayıp soy soylamak”', c.c, { size: 20, bold: true, alpha: S.e(p, .75, .85) });
        }
      },
      {
        id: 'e10-3',
        say: 'Dede Korkut, hikâyelerde bilge bir ozan ve danışman olarak yer alır. Zor durumlarda yol gösterir, çocuklara ad koyar ve hikâyelerin sonunda dua eder. Hikâyelerde Oğuz beylerinin kahramanlıkları, aile bağları ve kadınların toplumdaki saygın yeri dikkat çeker. En bilinen hikâyelerden biri, Basat ın Tepegöz ü öldürdüğü boydur.',
        show: K`\text{Dede Korkut: bilge ozan, ad koyar, yol gösterir, dua eder}`,
        draw(S, p) {
          const { c } = S;
          S.circle(6, 4.6, 1.4, c.y, { fill: .2, alpha: S.e(p, .05, .2) }); S.text(6, 4.6, 'Dede Korkut', c.y, { size: 20, bold: true, alpha: S.e(p, .05, .2) });
          [['ad koyar', 2, 6.6], ['yol gösterir', 10, 6.6], ['dua eder', 2, 2.4], ['ozan ve bilge', 10, 2.4]].forEach(([t, x, y], i) => { const a = S.e(p, .2 + i * .1, .28 + i * .1); S.arrow(6, 4.6, x + (x < 6 ? 1.4 : -1.4), y + (y > 4 ? -.4 : .4), c.a, { alpha: a, w: 2 }); S.box(x - 1.4, y - .45, 2.8, .9, c.a, t, { size: 16, alpha: a }); });
          S.text(6, .7, 'örnek: Basat\'ın Tepegöz\'ü Öldürdüğü Boy', c.muted, { size: 16, bold: true, alpha: S.e(p, .78, .88) });
        }
      },
      {
        id: 'e10-4',
        say: 'Dede Korkut Hikâyelerinin dili ve anlatımı da özeldir. Atasözleri, deyimler, kalıp ifadeler ve canlı benzetmeler çokça kullanılır. Olağanüstü ögeler destandakinden azalmış, gerçekçi ögeler artmıştır. Hikâyeler Türk kültürünün değerlerini, yani misafirperverliği, sözünde durmayı, yiğitliği ve aile sevgisini nesilden nesile aktarır. Kitabındaki hikâyeyi bir canlandırma olarak sahnelemek, bu mirası yaşatmanın güzel bir yoludur.',
        show: K`\text{olağanüstülük azalır, gerçekçilik artar} \cdot \text{atasözü, deyim, kalıp ifade}`,
        draw(S, p) { bullets(S, p, .8, 6.8, [['Atasözleri, deyimler, kalıp ifadeler', S.c.a], ['Canlı benzetmeler', S.c.c], ['Olağanüstülük azalır, gerçekçilik artar', S.c.y], ['Değerler: misafirperverlik, söz, yiğitlik', S.c.b], ['Aile bağları, kadının saygın yeri', S.c.d]], { t0: .08, dt: .14 }); }
      }
    ],
    lab: cards([['Dede Korkut', 'Hikâyelerde bilge ozan ve danışman; ad koyar, yol gösterir, dua eder.'], ['Soylama', 'Hikâyelerdeki manzum, dua ve övgü içeren bölümler.'], ['Boy', 'Dede Korkut kitabındaki her bir hikâye; aynı zamanda Oğuz boyu.'], ['Dresden nüshası', 'On iki hikâyenin yer aldığı nüsha.'], ['Geçiş dönemi', 'Destandan halk hikâyesine geçişi gösteren eser.'], ['Basat ve Tepegöz', 'Dede Korkut\'un en bilinen hikâyelerinden birinin kahramanları.']]),
    quiz: [
      { q: 'Dede Korkut Hikâyelerinde manzum bölümlere ne ad verilir?', opts: ['Soylama', 'Bağlama', 'Döşeme', 'Matla'], a: 0, ex: 'Manzum, dua ve övgü içeren bölümler soylamadır.' },
      { q: 'Dede Korkut Hikâyeleri hangi geçiş döneminin ürünüdür?', opts: ['Divan\'dan Tanzimat\'a', 'Destandan halk hikâyesine', 'Masaldan fabla', 'Romandan hikâyeye'], a: 1, ex: 'Destan geleneğinden halk hikâyesine geçişin ürünüdür.' },
      { q: 'Dresden nüshasında kaç hikâye vardır?', opts: ['6', '10', '12', '40'], a: 2, ex: 'Dresden nüshasında 12 hikâye bulunur.' }
    ]
  });

  /* ---------- 11. Tanzimat şiiri ---------- */
  const NK = ['Ne mümkün zulm ile bî-dâd ile imhâ-yı hürriyet', 'Çalış idrâki kaldır muktedirsen âdemiyetten'];
  L.push({
    id: 'e11', theme: TH, title: 'Tanzimat Şiiri', view: V0,
    steps: [
      {
        id: 'e11-1',
        say: 'Tanzimat Fermanı nın ilanından sonra Batı etkisiyle yeni bir edebiyat doğdu. Bu edebiyatın başlangıcı, 1860 ta Şinasi ile Agâh Efendi nin çıkardığı Tercümân-ı Ahvâl gazetesi kabul edilir. Gazete, edebiyatın halka ulaşmasını sağladı. Bu dönemde şiir, roman, tiyatro gibi türler ve yeni düşünceler edebiyatımıza girdi.',
        show: K`1860:\ \textit{Tercümân-ı Ahvâl}\ (\text{Şinasi, Agâh Efendi}) \Rightarrow \text{Tanzimat edebiyatı}`,
        draw(S, p) {
          const { c } = S;
          S.seg(.5, 4, 11.5, 4, c.muted, { w: 3, p: S.e(p, .05, .2) });
          [['1839', 'Tanzimat Fermanı', 2, c.a], ['1860', 'Tercümân-ı Ahvâl', 6, c.y], ['1896', 'Servet-i Fünûn', 10, c.muted]].forEach(([y, t, x, col], i) => { const a = S.e(p, .2 + i * .15, .3 + i * .15); S.circle(x, 4, .2, col, { fill: .9, alpha: a }); S.text(x, 4.8, y, col, { size: 24, bold: true, alpha: a }); S.text(x, 3.2, t, S.c.ink, { size: 16, bold: true, alpha: a }); });
          S.text(6, 6.9, 'Batı etkisinde yeni edebiyat', c.ink, { size: 24, bold: true, alpha: S.e(p, .05, .15) });
          S.text(6, 1.6, 'gazete → edebiyat halka ulaşır', c.c, { size: 19, bold: true, alpha: S.e(p, .7, .8) });
        }
      },
      {
        id: 'e11-2',
        say: 'Tanzimat şairlerinin birinci kuşağı Şinasi, Namık Kemal ve Ziya Paşa dır. Onlar toplum için sanat anlayışını benimsediler ve şiiri halkı aydınlatmanın aracı olarak gördüler. Şiire hürriyet, vatan, millet, adalet ve eşitlik gibi yeni kavramlar girdi. Ancak gazel ve kaside gibi Divan nazım biçimlerini kullanmaya devam ettiler: biçim eski, içerik yeniydi.',
        show: K`\text{1. kuşak: toplum için sanat} \qquad \text{biçim eski, içerik yeni}`,
        draw(S, p) {
          const { c } = S;
          ['Şinasi', 'Namık Kemal', 'Ziya Paşa'].forEach((t, i) => S.box(.6 + i * 3.75, 6, 3.3, 1.1, c.a, t, { size: 19, alpha: S.e(p, .05 + i * .06, .12 + i * .06) }));
          S.text(6, 5.4, 'toplum için sanat', c.y, { size: 20, bold: true, alpha: S.e(p, .25, .35) });
          ['hürriyet', 'vatan', 'millet', 'adalet', 'eşitlik'].forEach((t, i) => S.box(.4 + i * 2.3, 3.6, 2.1, 1, c.c, t, { size: 17, alpha: S.e(p, .45 + i * .05, .5 + i * .05), fill: .25 }));
          S.box(2.4, 1, 7.2, 1.4, c.b, 'biçim eski (gazel, kaside) · içerik yeni', { size: 18, alpha: S.e(p, .78, .88) });
        }
      },
      {
        id: 'e11-3',
        say: 'Namık Kemal, vatan şairi olarak bilinir. Hürriyet Kasîdesi, adından da anlaşılacağı gibi hürriyet kavramını işleyen ünlü şiiridir. Kaside biçiminde yazılmıştır ama Divan kasidelerindeki gibi bir padişahı övmez; hürriyeti ve insan onurunu savunur. Şiirdeki şu beyit çok bilinir: Ne mümkün zulm ile bî-dâd ile imhâ-yı hürriyet; Çalış idrâki kaldır, muktedirsen âdemiyetten. Yani zulümle ve haksızlıkla hürriyeti yok etmek mümkün değildir; gücün yetiyorsa insanlıktan anlama yeteneğini kaldırmaya çalış.',
        show: K`\textit{Hürriyet Kasîdesi}\ (\text{Namık Kemal}):\ \text{zulümle hürriyet yok edilemez}`,
        draw(S, p) {
          const { c } = S;
          S.text(6, 7.2, 'Namık Kemal — Hürriyet Kasîdesi', c.y, { size: 22, bold: true, alpha: S.e(p, .05, .15) });
          NK.forEach((l, i) => S.rich(6, 5.4 - i * 1.1, i === 0 ? [['Ne mümkün zulm ile bî-dâd ile ', c.ink], ['imhâ-yı hürriyet', c.y, HL]] : [[l, c.ink]], { size: 21, align: 'center', alpha: S.e(p, .45 + i * .08, .55 + i * .08) }));
          S.box(1, 1, 10, 1.6, c.c, 'Zulümle hürriyeti yok etmek mümkün değildir.', { size: 19, alpha: S.e(p, .78, .88) });
        }
      },
      {
        id: 'e11-4',
        say: 'Tanzimat in ikinci kuşağında Recâizâde Mahmut Ekrem ve Abdülhak Hâmit gibi şairler yer alır. Onlar sanat için sanat anlayışına yönelir; bireysel konuları, aşkı, ölümü ve doğayı işler, biçimde de daha çok yenilik yaparlar. Tanzimat şiiri, Divan şiirinden modern Türk şiirine geçişin köprüsüdür.',
        show: K`\text{1. kuşak: toplum için sanat} \to \text{2. kuşak: sanat için sanat}`,
        draw(S, p) {
          const { c } = S, a = S.e(p, .05, .2), b = S.e(p, .3, .45);
          S.box(.5, 3.8, 5.2, 3, c.a, '', { alpha: a }); S.text(3.1, 6.1, '1. kuşak', c.a, { size: 24, bold: true, alpha: a }); S.text(3.1, 5.2, 'toplum için sanat', c.ink, { size: 17, alpha: a }); S.text(3.1, 4.4, 'Şinasi · N. Kemal · Ziya Paşa', c.muted, { size: 14, alpha: a });
          S.box(6.3, 3.8, 5.2, 3, c.b, '', { alpha: b }); S.text(8.9, 6.1, '2. kuşak', c.b, { size: 24, bold: true, alpha: b }); S.text(8.9, 5.2, 'sanat için sanat', c.ink, { size: 17, alpha: b }); S.text(8.9, 4.4, 'R. M. Ekrem · A. Hâmit', c.muted, { size: 14, alpha: b });
          S.box(1.5, 1.2, 9, 1.4, c.y, 'Divan şiiri → Tanzimat → modern Türk şiiri', { size: 18, alpha: S.e(p, .72, .85) });
        }
      }
    ],
    lab: cards([['Tercümân-ı Ahvâl', '1860\'ta Şinasi ve Agâh Efendi\'nin çıkardığı, Tanzimat edebiyatının başlangıcı sayılan gazete.'], ['Toplum için sanat', 'Edebiyatı halkı aydınlatma aracı gören anlayış (1. kuşak).'], ['Sanat için sanat', 'Sanatı kendi değeri için yapan, bireysel konulara yönelen anlayış (2. kuşak).'], ['Namık Kemal', 'Vatan şairi; Hürriyet Kasîdesi\'nin yazarı.'], ['Hürriyet Kasîdesi', 'Kaside biçiminde, hürriyeti ve insan onurunu savunan şiir.'], ['Yeni kavramlar', 'Hürriyet, vatan, millet, adalet, eşitlik.']]),
    quiz: [
      { q: 'Tanzimat edebiyatının başlangıcı kabul edilen gazete hangisidir?', opts: ['Takvim-i Vekâyi', 'Tercümân-ı Ahvâl', 'Tasvîr-i Efkâr', 'Servet-i Fünûn'], a: 1, ex: '1860\'ta çıkan Tercümân-ı Ahvâl başlangıç kabul edilir.' },
      { q: 'Tanzimat\'ın birinci kuşak şairleri hangi sanat anlayışını benimsemiştir?', opts: ['Sanat için sanat', 'Toplum için sanat', 'Saf şiir', 'Sembolizm'], a: 1, ex: 'Birinci kuşak toplum için sanat anlayışındadır.' },
      { q: 'Hürriyet Kasîdesi\'nin şairi kimdir?', opts: ['Şinasi', 'Ziya Paşa', 'Namık Kemal', 'Abdülhak Hâmit'], a: 2, ex: 'Hürriyet Kasîdesi Namık Kemal\'indir.' }
    ]
  });

  /* ---------- 12. Hikâye ---------- */
  L.push({
    id: 'e12', theme: TH, title: 'Modern Hikâye', view: V0,
    steps: [
      {
        id: 'e12-1',
        say: 'Hikâye, gerçek ya da gerçeğe uygun olayları, kısa ve yoğun bir anlatımla aktaran kurmaca bir türdür. Romana göre daha kısadır; az sayıda kişi, sınırlı bir zaman ve mekân içinde genellikle tek bir olay ya da durum anlatılır. Hikâyenin yapı unsurları olay örgüsü, kişiler, zaman, mekân ve anlatıcıdır.',
        show: K`\text{Yapı unsurları: olay örgüsü, kişiler, zaman, mekân, anlatıcı}`,
        draw(S, p) {
          const { c } = S, U = [['olay örgüsü', c.y], ['kişiler', c.a], ['zaman', c.c], ['mekân', c.b], ['anlatıcı', c.d]];
          S.circle(6, 4, 1.2, c.ink, { fill: .1, alpha: S.e(p, .05, .2) }); S.text(6, 4, 'Hikâye', c.ink, { size: 22, bold: true, alpha: S.e(p, .05, .2) });
          U.forEach(([t, col], i) => { const a = S.e(p, .45 + i * .08, .52 + i * .08), ang = Math.PI / 2 + i * 2 * Math.PI / 5, x = 6 + 3.7 * Math.cos(ang), y = 4 + 2.8 * Math.sin(ang); S.seg(6 + 1.2 * Math.cos(ang), 4 + 1.2 * Math.sin(ang), x, y, col, { alpha: a, w: 2 }); S.box(x - 1.3, y - .4, 2.6, .8, col, t, { size: 16, alpha: a }); });
        }
      },
      {
        id: 'e12-2',
        say: 'Hikâyede iki temel anlayış vardır. Olay hikâyesi, Fransız yazar Maupassant ın adıyla da anılır: serim, düğüm ve çözüm bölümlerinden oluşan, merak unsuru güçlü bir olay örgüsü vardır. Durum hikâyesi ise Rus yazar Çehov un adıyla anılır: belirgin bir olay örgüsünden çok, bir anı, bir durumu ya da duyguyu yansıtır; sonu genellikle okura bırakılır.',
        show: K`\text{Olay (Maupassant): serim–düğüm–çözüm} \qquad \text{Durum (Çehov): kesit, duygu, açık uç}`,
        draw(S, p) {
          const { c } = S, a = S.e(p, .05, .25), b = S.e(p, .45, .65);
          S.text(3, 7.2, 'Olay hikâyesi', c.b, { size: 22, bold: true, alpha: a }); S.text(3, 6.6, '(Maupassant)', c.muted, { size: 15, alpha: a });
          S.seg(.6, 3, 2.4, 3, c.b, { w: 3, alpha: a }); S.seg(2.4, 3, 4, 5.6, c.b, { w: 3, alpha: a, p: a }); S.seg(4, 5.6, 5.4, 3.4, c.b, { w: 3, alpha: a, p: a });
          if (a > .5) { S.text(1.5, 2.6, 'serim', c.ink, { size: 14, bold: true }); S.text(4, 6, 'düğüm', c.ink, { size: 14, bold: true }); S.text(5.2, 3, 'çözüm', c.ink, { size: 14, bold: true }); }
          S.text(9, 7.2, 'Durum hikâyesi', c.c, { size: 22, bold: true, alpha: b }); S.text(9, 6.6, '(Çehov)', c.muted, { size: 15, alpha: b });
          if (b > 0) { for (let i = 0; i < 40; i++) { const x = 6.6 + i * .12; S.seg(x, 4 + .25 * Math.sin(i * .6 + S.t), x + .12, 4 + .25 * Math.sin((i + 1) * .6 + S.t), c.c, { w: 3, alpha: b }); } S.text(9, 3.2, 'an, durum, duygu · açık uç', c.ink, { size: 14, bold: true, alpha: b }); }
        }
      },
      {
        id: 'e12-3',
        say: 'Edebiyatımızda olay hikâyesinin en güçlü temsilcisi Ömer Seyfettin dir. Millî Edebiyat döneminde, sade bir Türkçeyle, tarihî ve toplumsal konularda pek çok hikâye yazmıştır. Durum hikâyesinin öncüleri ise Memduh Şevket Esendal ve Sait Faik Abasıyanık tır. Sait Faik, İstanbul un sıradan insanlarını, balıkçıları, işçileri şiirsel bir dille anlatmıştır.',
        show: K`\text{Olay: Ömer Seyfettin} \qquad \text{Durum: Memduh Şevket Esendal, Sait Faik Abasıyanık}`,
        draw(S, p) {
          const { c } = S;
          S.box(.6, 4.2, 5, 2.6, c.b, '', { alpha: S.e(p, .05, .2) }); S.text(3.1, 6.1, 'Olay hikâyesi', c.b, { size: 20, bold: true, alpha: S.e(p, .05, .2) }); S.text(3.1, 5, 'Ömer Seyfettin', c.ink, { size: 20, bold: true, alpha: S.e(p, .1, .25) });
          S.box(6.4, 4.2, 5, 2.6, c.c, '', { alpha: S.e(p, .45, .6) }); S.text(8.9, 6.1, 'Durum hikâyesi', c.c, { size: 20, bold: true, alpha: S.e(p, .45, .6) }); S.text(8.9, 5.3, 'Memduh Şevket Esendal', c.ink, { size: 16, bold: true, alpha: S.e(p, .5, .6) }); S.text(8.9, 4.7, 'Sait Faik Abasıyanık', c.ink, { size: 16, bold: true, alpha: S.e(p, .55, .65) });
          S.text(3.1, 3.5, 'Millî Edebiyat · sade dil', c.muted, { size: 15, alpha: S.e(p, .25, .35) }); S.text(8.9, 3.5, 'sıradan insanlar · şiirsel dil', c.muted, { size: 15, alpha: S.e(p, .7, .8) });
        }
      },
      {
        id: 'e12-4',
        say: 'Bir hikâyeyi incelerken şu soruları sorabiliriz: Anlatıcı kim ve hangi bakış açısıyla anlatıyor? Olay mı, durum mu ön planda? Kişiler, zaman ve mekân nasıl yansıtılmış? Açık ve örtük iletiler neler? Kitabındaki Kaç Yerinden adlı hikâyeyi okurken bu soruları kullan, ardından hikâyeyi bir şiire dönüştürmeyi dene. Tebrikler! Onuncu sınıf Türk Dili ve Edebiyatı konularını tamamladın. Şimdi Keşfet ve Test bölümleriyle pekiştirebilirsin.',
        show: K`\text{İnceleme: anlatıcı, bakış açısı, olay/durum, yapı unsurları, ileti}`,
        draw(S, p) {
          const { c } = S;
          bullets(S, p, .8, 6.9, [['Anlatıcı kim? Bakış açısı ne?', c.a], ['Olay mı, durum mu?', c.b], ['Kişi, zaman, mekân nasıl?', c.c], ['Açık ve örtük iletiler neler?', c.y]], { t0: .05, dt: .12 });
          const t = S.e(p, .82, .93); if (t > 0) S.text(6, 1.4, 'Tebrikler! 🎉', c.y, { size: 36, bold: true, alpha: t, bg: true });
        }
      }
    ],
    lab: cards([['Olay hikâyesi', 'Serim, düğüm, çözüm bölümlerinden oluşan, merak unsuru güçlü hikâye (Maupassant tarzı).'], ['Durum hikâyesi', 'Belirgin olay örgüsü yerine bir an, durum ya da duyguyu yansıtan hikâye (Çehov tarzı).'], ['Ömer Seyfettin', 'Millî Edebiyat döneminin olay hikâyesi ustası.'], ['Sait Faik Abasıyanık', 'Durum hikâyesinin önemli temsilcisi; sıradan insanları anlatır.'], ['Anlatıcı', 'Hikâyeyi okura aktaran ses; bakış açısını belirler.'], ['Kurmaca', 'Gerçek ya da gerçeğe uygun olarak yazarın kurguladığı dünya.']]),
    quiz: [
      { q: 'Serim, düğüm ve çözüm bölümlerinden oluşan hikâye anlayışı hangisidir?', opts: ['Durum hikâyesi', 'Olay hikâyesi', 'Fabl', 'Masal'], a: 1, ex: 'Olay (Maupassant tarzı) hikâyede serim, düğüm ve çözüm vardır.' },
      { q: 'Aşağıdakilerden hangisi durum hikâyesinin temsilcilerindendir?', opts: ['Ömer Seyfettin', 'Sait Faik Abasıyanık', 'Namık Kemal', 'Şinasi'], a: 1, ex: 'Sait Faik durum hikâyesinin önemli temsilcisidir.' },
      { q: 'Hangisi hikâyenin yapı unsurlarından biri değildir?', opts: ['Olay örgüsü', 'Mekân', 'Kafiye', 'Anlatıcı'], a: 2, ex: 'Kafiye şiirin ahenk unsurudur.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
