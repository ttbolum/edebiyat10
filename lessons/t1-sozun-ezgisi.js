/* 1. TEMA — Sözün Ezgisi: Koşuk, Türkü, Masal */
(function (root) {
  const { K, heceleDize, heceSay, cards, wrap, bullets } = root.LH, L = root.LESSON;
  const TH = 'Tema 1 · Sözün Ezgisi';
  const V0 = { x0: 0, x1: 12, y0: 0, y1: 8 };
  const HL = 'rgba(255,224,102,.28)', HL2 = 'rgba(110,231,168,.28)', HL3 = 'rgba(255,126,182,.28)';
  // dizeyi hecelerine ayırıp çiz; o.hlEnd: son heceleri vurgula
  function heceDize(S, line, x, y, o = {}) {
    const { c } = S, ws = heceleDize(line), parts = [];
    let n = 0; const total = ws.reduce((s, w) => s + w.length, 0);
    ws.forEach((w, wi) => { w.forEach((h, hi) => { n++; const last = o.endN && n > total - o.endN; parts.push([h, last ? (o.endCol || c.y) : (n % 2 ? c.ink : c.a), last ? o.endBg || HL : null]); if (hi < w.length - 1) parts.push(['·', c.muted]); }); if (wi < ws.length - 1) parts.push(['  ', c.ink]); });
    S.rich(x, y, parts, { size: o.size || 24, alpha: o.alpha ?? 1 });
    if (o.count !== false) S.text(o.cx ?? 11.2, y, String(total), o.countCol || c.c, { size: 22, bold: true, alpha: o.alpha ?? 1 });
    return total;
  }
  const heceLab = (val, hint) => ({
    hint, pts: {}, view: V0, inputs: [{ k: 't', label: 'Dizeleri yaz (her satır bir dize)', val, rows: 6 }],
    draw(S, P, V) { const lines = String(V.t).split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8); lines.forEach((l, i) => heceDize(S, l, .4, 7.3 - i * .95, { size: 21 })); S.text(11.2, 7.9, 'hece', S.c.muted, { size: 13 }); },
    info(P, V) {
      const lines = String(V.t).split('\n').map(s => s.trim()).filter(Boolean), cs = lines.map(heceSay), same = cs.length && cs.every(x => x === cs[0]);
      return `<p>Hece sayıları: <b>${cs.join(', ') || '—'}</b></p><div class="big">${same ? `${cs[0]}'li hece ölçüsü` : 'Hece sayıları farklı'}</div><p class="muted">Türkçede her hecede bir ünlü bulunur: hece sayısı = ünlü sayısı.</p>`;
    }
  });

  /* ---------- 1. Koşuk ---------- */
  const ALP = ['Alp Er Tonga öldi mü', 'Isız ajun kaldı mu', 'Ödlek öçin aldı mu', 'Emdi yürek yırtılur'];
  L.push({
    id: 'e1', theme: TH, title: 'Koşuk ve Sözlü Gelenek', view: V0,
    steps: [
      {
        id: 'e1-1',
        say: 'Merhaba! Onuncu sınıf Türk Dili ve Edebiyatı dersine hoş geldin. İlk temamız Sözün Ezgisi. İslamiyet öncesi Türk edebiyatı sözlü bir edebiyattı. Şiirler; sığır denen av törenlerinde, şölenlerde ve yuğ adı verilen yas törenlerinde söylenirdi. Bu şiirleri kopuz eşliğinde ozan, kam ya da baksı adı verilen kişiler okurdu. Sığır törenlerinde söylenen şiirlere koşuk, yuğ törenlerinde söylenen ağıtlara ise sagu denir.',
        show: K`\text{Sığır} \to \text{koşuk} \qquad \text{Şölen} \qquad \text{Yuğ} \to \text{sagu}`,
        draw(S, p) {
          const { c } = S, B = [['Sığır', 'av törenleri', 'koşuk', c.c], ['Şölen', 'ziyafet, kutlama', 'şiir ve ezgi', c.b], ['Yuğ', 'yas törenleri', 'sagu', c.d]];
          B.forEach(([t, d, r, col], i) => { const a = S.e(p, .2 + i * .15, .3 + i * .15); S.box(.6 + i * 3.8, 4.2, 3.2, 2, col, '', { alpha: a }); S.text(2.2 + i * 3.8, 5.6, t, col, { size: 26, bold: true, alpha: a }); S.text(2.2 + i * 3.8, 4.8, d, S.c.ink, { size: 16, alpha: a }); if (r) { S.arrow(2.2 + i * 3.8, 4.1, 2.2 + i * 3.8, 3.2, col, { alpha: a }); S.text(2.2 + i * 3.8, 2.8, r, col, { size: 20, bold: true, alpha: a }); } });
          S.text(6, 7.3, 'İslamiyet öncesi sözlü edebiyat', c.y, { size: 24, bold: true, alpha: S.e(p, .02, .12) });
          S.text(6, 1.3, 'ozan · kam · baksı — kopuz eşliğinde', c.muted, { size: 18, bold: true, alpha: S.e(p, .75, .85) });
        }
      },
      {
        id: 'e1-2',
        say: 'Bu sözlü ürünlerin önemli bir kısmı, Kaşgarlı Mahmud un Divânu Lügâti t Türk adlı eserinde günümüze ulaşmıştır. Eser 1072 ile 1074 yılları arasında, Araplara Türkçe öğretmek amacıyla Arapça yazılmıştır. Kaşgarlı Mahmud, Türk boylarını dolaşarak derlediği koşuk, sagu ve savları, yani atasözlerini, kelimelerin anlamını açıklamak için örnek olarak kullanmıştır.',
        show: K`\textit{Divânu Lügâti't-Türk}\ \ (\text{Kaşgarlı Mahmud, } 1072\text{–}1074)`,
        draw(S, p) {
          const { c } = S;
          S.box(3, 3.4, 6, 3.4, c.y, '', { fill: .1, alpha: S.e(p, .05, .2) });
          S.text(6, 5.9, 'Divânu Lügâti\'t-Türk', c.y, { size: 28, bold: true, alpha: S.e(p, .05, .2) });
          S.text(6, 5, 'Kaşgarlı Mahmud · 1072–1074', c.ink, { size: 19, alpha: S.e(p, .15, .25) });
          S.text(6, 4.2, 'Arapça · Araplara Türkçe öğretmek için', c.muted, { size: 16, alpha: S.e(p, .3, .4) });
          [['koşuk', c.c], ['sagu', c.d], ['sav (atasözü)', c.b]].forEach(([t, col], i) => { const a = S.e(p, .6 + i * .1, .68 + i * .1); S.box(1 + i * 3.6, 1, 3, 1.1, col, t, { size: 19, alpha: a }); S.arrow(6, 3.3, 2.5 + i * 3.6, 2.2, col, { alpha: a, w: 2 }); });
        }
      },
      {
        id: 'e1-3',
        say: 'Bu dönem şiirlerinde ölçü ve kafiyeyi inceleyelim. Divânu Lügâti t Türk teki ünlü Alp Er Tonga sagusundan bir dörtlüğe bakalım. Her dizedeki heceleri sayarsak hepsinin 7 hece olduğunu görürüz. Yani bu şiir hece ölçüsüyle, 7 li kalıpla söylenmiştir. İlk üç dize birbiriyle kafiyelidir, dördüncü dize ise farklıdır. Kafiye düzeni a a a b dir. Koşuklar da aynı dörtlük yapısıyla söylenirdi.',
        show: K`\text{Hece ölçüsü: } 7 \text{'li} \qquad \text{Kafiye düzeni: } a\,a\,a\,b`,
        draw(S, p) {
          const { c } = S, rhyme = p > .6;
          ALP.forEach((l, i) => { const a = S.e(p, .08 + i * .08, .14 + i * .08); heceDize(S, l, 1, 6.6 - i * 1.3, { alpha: a, count: p > .45, endN: rhyme ? (i < 3 ? 2 : 2) : 0, endBg: i < 3 ? HL : HL3, endCol: i < 3 ? c.y : c.d }); if (rhyme) S.text(10.2, 6.6 - i * 1.3, i < 3 ? 'a' : 'b', i < 3 ? c.y : c.d, { size: 24, bold: true }); });
          S.text(11.2, 7.5, 'hece', c.muted, { size: 14, alpha: S.e(p, .45, .5) });
          S.lines(1, 1.2, [['7\'li hece ölçüsü · kafiye: a a a b', c.c, S.e(p, .85, .92)]], { size: 21 });
        }
      },
      {
        id: 'e1-4',
        say: 'Koşuğun özelliklerini toparlayalım. Koşuklar hece ölçüsüyle, genellikle 7 li kalıpla söylenir. Nazım birimi dörtlüktür ve kafiye düzeni genellikle a a a b, c c c b şeklindedir. Konuları doğa, aşk, sevgi, kahramanlık ve yiğitliktir. Anonimdir ve sözlü gelenekle aktarılmıştır. Koşuk, halk edebiyatındaki koşmanın atası kabul edilir.',
        show: K`\text{Koşuk: hece ölçüsü, dörtlük, } aaab\ cccb,\ \text{doğa–aşk–kahramanlık}`,
        draw(S, p) {
          bullets(S, p, .8, 6.8, [['Hece ölçüsü (genellikle 7\'li)', S.c.c], ['Nazım birimi: dörtlük', S.c.a], ['Kafiye: a a a b · c c c b', S.c.y], ['Konular: doğa, aşk, kahramanlık', S.c.b], ['Anonim, sözlü gelenek', S.c.d], ['Halk şiirindeki koşmanın atası', S.c.muted]], { t0: .1, dt: .13 });
        }
      }
    ],
    lab: heceLab(ALP.join('\n'), 'Dizeleri yaz ya da değiştir: heceler ayrılır ve sayılır. Kendi dörtlüğünü 7\'li ölçüyle yazmayı dene!'),
    quiz: [
      { q: 'İslamiyet öncesi Türk edebiyatında yas törenlerinde söylenen ağıtlara ne ad verilir?', opts: ['Koşuk', 'Sagu', 'Sav', 'Destan'], a: 1, ex: 'Yuğ (yas) törenlerinde söylenen ağıtlara sagu denir.' },
      { q: 'Divânu Lügâti\'t-Türk hangi amaçla yazılmıştır?', opts: ['Türk destanlarını toplamak', 'Araplara Türkçe öğretmek', 'Devlet yönetimini anlatmak', 'Dinî bilgileri öğretmek'], a: 1, ex: 'Kaşgarlı Mahmud eseri Araplara Türkçe öğretmek için yazmıştır.' },
      { q: 'Koşukların kafiye düzeni genellikle hangisidir?', opts: ['abab', 'aa ba ca', 'aaab cccb', 'aa bb cc'], a: 2, ex: 'Koşuklarda dörtlükler genellikle aaab, cccb düzenindedir.' }
    ]
  });

  /* ---------- 2. Türkü ---------- */
  const ORN = ['Dağlar başı duman olmuş yol nerde', 'Gurbet elde gözüm yaşı dinmiyor'];
  L.push({
    id: 'e2', theme: TH, title: 'Türkü', view: V0,
    steps: [
      {
        id: 'e2-1',
        say: 'Türkü, halk arasında ezgiyle söylenen, söyleyeni genellikle bilinmeyen, yani anonim şiirlerdir. Türküler kuşaktan kuşağa sözlü olarak aktarılır. Bu aktarım sırasında sözlerde ve ezgide değişiklikler olur; aynı türkünün farklı yörelerde farklı söylenişleri ortaya çıkar. Bu farklı söylenişlere varyant denir.',
        show: K`\text{Türkü: anonim} + \text{ezgi} + \text{sözlü aktarım} \Rightarrow \text{varyantlar}`,
        draw(S, p) {
          const { c } = S;
          S.box(4.4, 3.4, 3.2, 1.6, c.y, 'Türkü', { size: 28, alpha: S.e(p, .05, .2), fill: .2 });
          S.text(6, 2.9, 'anonim · ezgili · sözlü', c.muted, { size: 16, alpha: S.e(p, .15, .25) });
          [['Doğu varyantı', 1.2, 6.6], ['Ege varyantı', 10.8, 6.6], ['İç Anadolu varyantı', 6, .9]].forEach(([t, x, y], i) => { const a = S.e(p, .6 + i * .1, .68 + i * .1); S.arrow(6, 4.2, x, y + (y > 4 ? -.5 : .5), c.c, { alpha: a, w: 2 }); S.box(x - 1.9, y - .45, 3.8, .9, c.c, t, { size: 16, alpha: a }); });
        }
      },
      {
        id: 'e2-2',
        say: 'Türkünün yapısı iki bölümden oluşur. Her bir dörtlük ya da üçlüğe bent denir. Bentlerin sonunda tekrarlanan bölüme ise bağlama, kavuştak ya da nakarat adı verilir. Türküler hece ölçüsüyle söylenir; en çok 7 li, 8 li ve 11 li kalıplar kullanılır. Şu örnek dizeler 11 heceden oluşuyor.',
        show: K`\text{Bent} \to \text{Bağlama (kavuştak)} \to \text{Bent} \to \text{Bağlama} \ \dots`,
        draw(S, p) {
          const { c } = S, F = [['Bent', c.a], ['Bağlama', c.b], ['Bent', c.a], ['Bağlama', c.b]];
          F.forEach(([t, col], i) => { const a = S.e(p, .08 + i * .08, .14 + i * .08); S.box(.5 + i * 2.9, 5.8, 2.4, 1.1, col, t, { size: 19, alpha: a }); if (i < 3) S.arrow(2.95 + i * 2.9, 6.35, 3.35 + i * 2.9, 6.35, c.muted, { alpha: a, w: 2 }); });
          ORN.forEach((l, i) => heceDize(S, l, .5, 3.6 - i * 1.3, { alpha: S.e(p, .55 + i * .1, .62 + i * .1), size: 22 }));
          S.text(11.2, 4.4, 'hece', c.muted, { size: 14, alpha: S.e(p, .55, .6) });
          S.text(.5, 1, '(örnek dizeler)', c.muted, { align: 'left', size: 14, alpha: S.e(p, .55, .6) });
        }
      },
      {
        id: 'e2-3',
        say: 'Türküler ezgilerine göre ikiye ayrılır. Belirli bir ritmi olmayan, serbestçe uzatılarak söylenen türkülere uzun hava denir; bozlaklar ve hoyratlar bunlara örnektir. Belirli bir ritmi olan, oyunlara da eşlik eden türkülere ise kırık hava denir. Türkülerin konuları aşk, gurbet, ayrılık, ölüm, doğa ve kahramanlıktır.',
        show: K`\text{Uzun hava (serbest ritim)} \quad \text{Kırık hava (belirli ritim)}`,
        draw(S, p) {
          const { c } = S, a = S.e(p, .1, .25), b = S.e(p, .35, .5);
          S.box(.6, 3.6, 5.1, 3.4, c.a, '', { alpha: a }); S.text(3.15, 6.4, 'Uzun hava', c.a, { size: 26, bold: true, alpha: a }); S.text(3.15, 5.4, 'serbest ritim', c.ink, { size: 18, alpha: a }); S.text(3.15, 4.5, 'bozlak · hoyrat', c.muted, { size: 17, alpha: a });
          S.box(6.3, 3.6, 5.1, 3.4, c.b, '', { alpha: b }); S.text(8.85, 6.4, 'Kırık hava', c.b, { size: 26, bold: true, alpha: b }); S.text(8.85, 5.4, 'belirli ritim', c.ink, { size: 18, alpha: b }); S.text(8.85, 4.5, 'oyun havaları', c.muted, { size: 17, alpha: b });
          ['aşk', 'gurbet', 'ayrılık', 'ölüm', 'doğa', 'kahramanlık'].forEach((t, i) => S.box(.6 + i * 1.85, 1.4, 1.65, .9, c.c, t, { size: 15, alpha: S.e(p, .65 + i * .05, .7 + i * .05) }));
        }
      },
      {
        id: 'e2-4',
        say: 'Türkülerde sık rastlanan motiflerden biri turnalardır. Halk şiirinde turnalar haberci kuşlardır: gurbetteki kişinin sılaya, sevgiliye selam ve haber götürmesi için seslenilen kuşlardır. Pir Sultan Abdal gibi halk şairlerinin şiirlerinde de turnalara seslenildiğini görürüz. Kitabındaki Turnalar türküsünü okurken, turnanın hangi duyguyu taşıdığına dikkat et.',
        show: K`\text{Motif: turna} = \text{haberci kuş (gurbet} \to \text{sıla)}`,
        draw(S, p) {
          const { c } = S, t = (S.t * .08) % 1.4 - .2;
          for (let i = 0; i < 7; i++) { const k = i < 4 ? i : 7 - i - 1 + 0, row = i < 4 ? i : i - 3, x = 12 * t - row * .55, y = 5.6 + (i < 4 ? row : -row) * .35 * (i < 4 ? 1 : 1); if (x > -.5 && x < 12.5) { S.seg(x, y, x - .3, y + .18, c.ink, { w: 2.5 }); S.seg(x, y, x - .3, y - .18, c.ink, { w: 2.5 }); } }
          S.box(.5, 1.2, 3.4, 1.2, c.d, 'gurbet', { size: 20, alpha: S.e(p, .2, .3) }); S.box(8.1, 1.2, 3.4, 1.2, c.c, 'sıla · sevgili', { size: 20, alpha: S.e(p, .3, .4) });
          S.arrow(4, 1.8, 8, 1.8, c.y, { p: S.e(p, .4, .6), w: 3 }); S.text(6, 1.8, 'selam · haber', c.y, { dy: -16, size: 16, bold: true, alpha: S.e(p, .55, .65) });
          S.text(6, 7.5, 'Turnalar: haberci kuşlar', c.y, { size: 24, bold: true, alpha: S.e(p, .05, .15) });
        }
      }
    ],
    lab: heceLab(ORN.join('\n'), 'Bir türkü dizesi yaz: hece sayısını ve ölçüsünü kontrol et (7, 8 ya da 11).'),
    quiz: [
      { q: 'Aynı türkünün farklı yörelerde farklı biçimlerde söylenmesine ne ad verilir?', opts: ['Nakarat', 'Varyant', 'Bent', 'Motif'], a: 1, ex: 'Sözlü aktarımla oluşan farklı söylenişlere varyant denir.' },
      { q: 'Türkülerde bentlerin sonunda tekrarlanan bölüme ne ad verilir?', opts: ['Bağlama (kavuştak)', 'Matla', 'Makta', 'Döşeme'], a: 0, ex: 'Tekrarlanan bölüm bağlama, kavuştak ya da nakarattır.' },
      { q: 'Belirli bir ritmi olmayan, serbestçe uzatılarak söylenen türkülere ne denir?', opts: ['Kırık hava', 'Uzun hava', 'Koşma', 'Mani'], a: 1, ex: 'Serbest ritimli türkülere uzun hava denir.' }
    ]
  });

  /* ---------- 3. Masal ---------- */
  L.push({
    id: 'e3', theme: TH, title: 'Masal', view: V0,
    steps: [
      {
        id: 'e3-1',
        say: 'Masal, olağanüstü olay ve varlıkların anlatıldığı, sözlü gelenekten gelen kısa anlatılardır. Masallarda devler, periler, cadılar ve konuşan hayvanlar bulunur. Zaman ve mekân belirsizdir: Evvel zaman içinde, bir varmış bir yokmuş. Kişiler genellikle iyi ya da kötü olarak keskin çizgilerle ayrılan tiplerdir ve sonunda iyiler kazanır. Masallar anonimdir ve masal anlatıcıları tarafından aktarılır.',
        show: K`\text{olağanüstülük} \cdot \text{belirsiz zaman–mekân} \cdot \text{tip kişiler} \cdot \text{anonim}`,
        draw(S, p) {
          const { c } = S, I = [['🧞', 'olağanüstü varlıklar', c.b], ['⏳', 'belirsiz zaman–mekân', c.a], ['⚖️', 'iyi – kötü tipler', c.c], ['🗣️', 'sözlü ve anonim', c.d]];
          I.forEach(([e, t, col], i) => { const a = S.e(p, .15 + i * .15, .25 + i * .15), x = .6 + (i % 2) * 5.6, y = i < 2 ? 4.4 : 1.2; S.box(x, y, 5, 2.6, col, '', { alpha: a }); S.text(x + 2.5, y + 1.7, e, col, { size: 38, alpha: a }); S.text(x + 2.5, y + .6, t, S.c.ink, { size: 19, bold: true, alpha: a }); });
          S.text(6, 7.6, 'Masalın özellikleri', c.y, { size: 24, bold: true });
        }
      },
      {
        id: 'e3-2',
        say: 'Masallar genellikle dört bölümden oluşur. İlk bölüm döşemedir; tekerleme de denir ve dinleyiciyi masal dünyasına hazırlar. Ardından giriş bölümünde kişiler ve durum tanıtılır. Gelişme bölümünde olaylar ve sınavlar yer alır. Sonuç bölümünde ise olay çözülür ve masal bir dilek formülüyle biter.',
        show: K`\text{Döşeme} \to \text{Giriş} \to \text{Gelişme} \to \text{Sonuç (dilek)}`,
        draw(S, p) {
          const { c } = S, F = [['Döşeme', 'tekerleme', c.b], ['Giriş', 'kişiler, durum', c.a], ['Gelişme', 'olaylar, sınavlar', c.d], ['Sonuç', 'çözüm + dilek', c.c]];
          F.forEach(([t, d, col], i) => { const a = S.e(p, .1 + i * .18, .2 + i * .18); S.box(.3 + i * 2.95, 3.6, 2.6, 2.2, col, '', { alpha: a }); S.text(1.6 + i * 2.95, 5.1, t, col, { size: 22, bold: true, alpha: a }); S.text(1.6 + i * 2.95, 4.2, d, S.c.ink, { size: 15, alpha: a }); if (i < 3) S.arrow(2.95 + i * 2.95, 4.7, 3.2 + i * 2.95, 4.7, c.muted, { alpha: a, w: 2 }); });
        }
      },
      {
        id: 'e3-3',
        say: 'Masallarda kalıplaşmış ifadeler çok kullanılır. Döşeme bölümü: Evvel zaman içinde, kalbur saman içinde, gibi tekerlemelerle başlar. Sonunda ise: Onlar ermiş muradına, biz çıkalım kerevetine, gibi dilek formülleri yer alır. Masallarda 3, 7 ve 40 gibi sayılar da sıkça geçer: üç kardeş, yedi kat yer, kırk gün kırk gece gibi.',
        show: K`\text{Kalıp ifadeler ve sayılar: } 3,\ 7,\ 40`,
        draw(S, p) {
          const { c } = S;
          S.rich(6, 6.6, [['Evvel zaman içinde, ', c.b], ['kalbur saman içinde…', c.b, HL]], { size: 24, align: 'center', alpha: S.e(p, .08, .2) });
          S.text(6, 5.8, 'döşeme (başlangıç)', c.muted, { size: 15, alpha: S.e(p, .1, .2) });
          S.rich(6, 4.4, [['Onlar ermiş muradına, ', c.c], ['biz çıkalım kerevetine.', c.c, HL2]], { size: 24, align: 'center', alpha: S.e(p, .3, .42) });
          S.text(6, 3.6, 'dilek formülü (bitiş)', c.muted, { size: 15, alpha: S.e(p, .32, .42) });
          ['3', '7', '40'].forEach((n, i) => { const a = S.e(p, .62 + i * .08, .7 + i * .08); S.circle(3.6 + i * 2.4, 1.6, .7, c.y, { fill: .25, alpha: a }); S.text(3.6 + i * 2.4, 1.6, n, c.y, { size: 30, bold: true, alpha: a }); });
        }
      },
      {
        id: 'e3-4',
        say: 'Masalı benzer türlerden ayıralım. Efsanede olaylar inanılan bir gerçeklik içinde anlatılır ve belli bir yere ya da varlığa bağlıdır. Fablda kahramanlar hayvanlardır ve amaç ders vermektir. Masal ise tamamen hayal ürünüdür; dinleyici anlatılanların gerçek olmadığını bilir. Kitabındaki Mercan Kız masalını dinlerken bu özellikleri bulmaya çalış.',
        show: K`\text{Masal: hayal ürünü} \quad \text{Efsane: inanılır} \quad \text{Fabl: ders verir}`,
        draw(S, p) {
          const { c } = S, R = [['', 'Gerçeklik', 'Kahramanlar', 'Amaç'], ['Masal', 'hayal ürünü', 'insan, olağanüstü', 'eğlendirmek, öğütlemek'], ['Efsane', 'inanılır', 'kutsal, olağanüstü', 'açıklamak'], ['Fabl', 'hayal ürünü', 'hayvanlar', 'ders vermek']];
          R.forEach((row, r) => { const a = S.e(p, .08 + r * .15, .16 + r * .15); row.forEach((t, k) => { const w = k === 0 ? 2.2 : 3.1, x = .3 + (k === 0 ? 0 : 2.2 + (k - 1) * 3.1); S.box(x, 6.4 - r * 1.4, w - .1, 1.2, r === 0 || k === 0 ? c.muted : [c.c, c.b, c.d][r - 1], t, { size: r === 0 || k === 0 ? 18 : 15, alpha: a, fill: r === 0 || k === 0 ? .12 : .06 }); }); });
        }
      }
    ],
    lab: cards([['Döşeme', 'Masalın başındaki, dinleyiciyi masal dünyasına hazırlayan tekerleme bölümü.'], ['Olağanüstülük', 'Dev, peri, cadı, konuşan hayvan gibi gerçek dışı varlık ve olaylar.'], ['Tip', 'Bireysel özellikleri değil, iyilik ya da kötülük gibi genel özellikleri temsil eden kişi.'], ['Varyant', 'Sözlü aktarım sırasında ortaya çıkan farklı anlatımlar.'], ['Dilek formülü', 'Masalın sonunda yer alan kalıp ifade: Onlar ermiş muradına…'], ['Masal anlatıcısı', 'Masalı dinleyicilere sözlü olarak aktaran kişi.']]),
    quiz: [
      { q: 'Masalların başında yer alan, dinleyiciyi hazırlayan bölüme ne ad verilir?', opts: ['Döşeme (tekerleme)', 'Bağlama', 'Matla', 'Dua'], a: 0, ex: 'Masallar döşeme (tekerleme) ile başlar.' },
      { q: 'Aşağıdakilerden hangisi masalın özelliklerinden biri değildir?', opts: ['Zaman ve mekân belirsizdir', 'Olağanüstü varlıklar bulunur', 'Olaylar gerçek tarihî kişilerle anlatılır', 'Kişiler genellikle tiptir'], a: 2, ex: 'Masallar tamamen hayal ürünüdür; tarihî gerçeklik aranmaz.' },
      { q: '"Onlar ermiş muradına, biz çıkalım kerevetine." cümlesi masalın hangi bölümünde yer alır?', opts: ['Döşeme', 'Giriş', 'Gelişme', 'Sonuç'], a: 3, ex: 'Bu dilek formülü masalın sonunda yer alır.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
