/* 2. TEMA — Kelimelerin Ritmi: Gazel, Saf Şiir, Söyleşi */
(function (root) {
  const { K, heceleDize, heceSay, ortakSon, cards, wrap, bullets } = root.LH, L = root.LESSON;
  const TH = 'Tema 2 · Kelimelerin Ritmi';
  const V0 = { x0: 0, x1: 12, y0: 0, y1: 8 };
  const HL = 'rgba(255,224,102,.3)', HL2 = 'rgba(110,231,168,.3)', HL3 = 'rgba(255,126,182,.3)';
  const FZ = ['Beni candan usandırdı cefâdan yâr usanmaz mı', 'Felekler yandı âhımdan murâdım şem\'i yanmaz mı'];
  // dizede ortak sonu vurgula: kafiye (sarı) + redif (yeşil)
  function kafiyeli(S, line, redif, kafiye, x, y, o = {}) {
    const { c } = S, low = line.toLocaleLowerCase('tr'), r = redif ? low.lastIndexOf(redif) : line.length, k = kafiye ? low.lastIndexOf(kafiye, r) : r;
    const parts = [[line.slice(0, k), c.ink], [line.slice(k, r), c.y, o.show ? HL : null], [line.slice(r), c.c, o.show ? HL2 : null]];
    S.rich(x, y, parts, { size: o.size || 24, alpha: o.alpha ?? 1, align: o.align });
  }

  /* ---------- 4. Gazel ---------- */
  L.push({
    id: 'e4', theme: TH, title: 'Gazel ve Divan Şiiri', view: V0,
    steps: [
      {
        id: 'e4-1',
        say: 'İkinci temamız Kelimelerin Ritmi. Türklerin İslamiyeti kabulünden sonra, Arap ve Fars edebiyatlarının etkisiyle Divan edebiyatı gelişti. Bu edebiyatın en sevilen nazım biçimlerinden biri gazeldir. Gazel; aşk, sevgilinin güzelliği, ayrılık acısı, şarap ve hayatın geçiciliği gibi konuları işleyen lirik bir şiirdir. Genellikle 5 ile 15 beyit arasında yazılır.',
        show: K`\text{Gazel: Divan şiiri, lirik, } 5\text{–}15 \text{ beyit}`,
        draw(S, p) {
          const { c } = S;
          S.box(3.4, 4.4, 5.2, 2.2, c.y, 'GAZEL', { size: 34, alpha: S.e(p, .05, .2), fill: .15 });
          S.text(6, 3.9, '5 – 15 beyit · aruz ölçüsü', c.muted, { size: 17, alpha: S.e(p, .2, .3) });
          ['aşk', 'güzellik', 'ayrılık', 'şarap', 'geçicilik'].forEach((t, i) => { const a = S.e(p, .45 + i * .08, .52 + i * .08), ang = Math.PI * (1.15 + i * .175); S.box(6 + 4.3 * Math.cos(ang) - 1.1, 4 + 2.6 * Math.sin(ang) - .4, 2.2, .8, [c.d, c.b, c.a, c.c, c.y][i], t, { size: 16, alpha: a }); });
          S.text(6, 7.4, 'Divan edebiyatı', c.ink, { size: 22, bold: true, alpha: S.e(p, .02, .12) });
        }
      },
      {
        id: 'e4-2',
        say: 'Gazelin nazım birimi beyittir; beyit, iki dizeden oluşur. Gazelin ilk beytine matla denir; matlanın iki dizesi birbiriyle kafiyelidir. Son beyte makta denir ve şair, makta beytinde genellikle mahlasını, yani şiirde kullandığı adını söyler. Gazelin en güzel beytine ise şah beyit denir. Kafiye düzeni a a, b a, c a, d a şeklinde ilerler.',
        show: K`\text{Matla (ilk beyit)} \cdots \text{Şah beyit} \cdots \text{Makta (son beyit, mahlas)} \qquad aa,\ ba,\ ca,\ da`,
        draw(S, p) {
          const { c } = S, R = [['a', 'a', 'Matla', c.y], ['b', 'a', '', c.ink], ['c', 'a', 'Şah beyit (en güzel)', c.b], ['d', 'a', '', c.ink], ['e', 'a', 'Makta (mahlas)', c.c]];
          R.forEach(([x1, x2, t, col], i) => { const a = S.e(p, .1 + i * .12, .18 + i * .12), y = 7 - i * 1.35; S.box(1, y - .45, 4.6, .45, c.muted, '', { fill: .08, alpha: a, w: 1 }); S.box(1, y - 1, 4.6, .45, c.muted, '', { fill: .08, alpha: a, w: 1 }); S.text(6, y - .22, x1, x1 === 'a' ? c.y : c.ink, { size: 20, bold: true, alpha: a }); S.text(6, y - .78, x2, c.y, { size: 20, bold: true, alpha: a }); if (t) S.text(7, y - .5, '← ' + t, col, { size: 18, bold: true, align: 'left', alpha: a }); });
        }
      },
      {
        id: 'e4-3',
        say: 'Kafiye ve redifi bir örnekle görelim. Fuzûlî nin ünlü gazelinin matlası şöyledir: Beni candan usandırdı, cefâdan yâr usanmaz mı; Felekler yandı âhımdan, murâdım şem i yanmaz mı. Dize sonlarındaki mı soru eki ve olumsuzluk eki, aynı görevde tekrarlandığı için rediftir. Rediften önce gelen an sesleri ise kafiyedir. Redif, kafiyeden sonra gelen ve aynı görevdeki ek ya da kelimelerdir.',
        show: K`\text{us}\underline{\textbf{an}}\textit{maz mı} \ /\ \text{y}\underline{\textbf{an}}\textit{maz mı}: \quad \text{kafiye: -an},\ \ \text{redif: -maz mı}`,
        draw(S, p) {
          const { c } = S, sh = p > .45;
          FZ.forEach((l, i) => kafiyeli(S, l, 'maz mı', 'an', 6, 5.8 - i * 1.3, { show: sh, alpha: S.e(p, .08 + i * .12, .18 + i * .12), align: 'center', size: 25 }));
          S.text(6, 7.3, 'Fuzûlî', c.muted, { size: 18, bold: true, alpha: S.e(p, .05, .15) });
          if (sh) { S.rich(6, 2.6, [['kafiye: ', c.ink], [' -an ', c.y, HL], ['     redif: ', c.ink], [' -maz mı ', c.c, HL2]], { size: 24, align: 'center', alpha: S.e(p, .5, .62) }); }
        }
      },
      {
        id: 'e4-4',
        say: 'Divan şiirinde aruz ölçüsü kullanılır. Aruz, hecelerin sayısına değil, açık ve kapalı olmasına dayanır. Ünlüyle biten heceler açık, kısa hecelerdir ve nokta ile gösterilir. Ünsüzle biten ya da uzun ünlü taşıyan heceler kapalı, uzun hecelerdir ve çizgi ile gösterilir. Bu hecelerin belirli dizilişlerine kalıp denir. Fuzûlî nin bu gazeli, mefâîlün kalıbının dört kez tekrarıyla yazılmıştır.',
        show: K`\text{açık hece } (\cdot) \quad \text{kapalı hece } (-) \qquad \text{Mefâîlün Mefâîlün Mefâîlün Mefâîlün}`,
        draw(S, p) {
          const { c } = S, W = [['ka', '·'], ['lem', '–'], ['ya', '·'], ['zı', '·'], ['yâr', '–']];
          W.forEach(([h, s], i) => { const a = S.e(p, .1 + i * .07, .16 + i * .07); S.box(1.4 + i * 1.9, 5, 1.6, 1.3, s === '·' ? c.a : c.b, h, { size: 26, alpha: a }); S.text(2.2 + i * 1.9, 4.4, s, s === '·' ? c.a : c.b, { size: 34, bold: true, alpha: a }); });
          S.text(6, 7.2, 'açık hece ·  —  kapalı hece –', c.ink, { size: 21, bold: true, alpha: S.e(p, .05, .15) });
          const k = S.e(p, .62, .75); if (k > 0) { ['Mefâîlün', 'Mefâîlün', 'Mefâîlün', 'Mefâîlün'].forEach((t, i) => S.box(.4 + i * 2.85, 1.6, 2.65, 1.2, c.y, t, { size: 17, alpha: k })); S.text(6, 1.1, '· – – –   ×4', c.y, { size: 18, bold: true, alpha: k }); }
        }
      }
    ],
    lab: {
      hint: 'İki dize yaz: ortak son sesler (kafiye + redif) bulunur. Divan, halk ya da kendi şiirlerinle dene.',
      pts: {}, view: V0, inputs: [{ k: 'a', label: '1. dize', val: FZ[0], rows: 2 }, { k: 'b', label: '2. dize', val: FZ[1], rows: 2 }],
      draw(S, P, V) {
        const { c } = S, o = ortakSon(V.a, V.b);
        [V.a, V.b].forEach((l, i) => { const low = String(l).toLocaleLowerCase('tr'), idx = o ? low.lastIndexOf(o.split(' ')[0]) : -1; const L1 = String(l); S.rich(.4, 5.6 - i * 1.4, idx >= 0 ? [[L1.slice(0, idx), c.ink], [L1.slice(idx), c.y, HL]] : [[L1, c.ink]], { size: 22 }); });
      },
      info(P, V) {
        const o = ortakSon(V.a, V.b);
        return `<div class="big">Ortak ses: <b>${o || '—'}</b></div><p class="muted">Ortak sesin sonundaki aynı görevli ek ve kelimeler <b>redif</b>, rediften önceki ses benzerliği <b>kafiye</b>dir. (Ses benzerliği otomatik bulunur; redif–kafiye ayrımını sen yap!)</p>`;
      }
    },
    quiz: [
      { q: 'Gazelin ilk beytine ne ad verilir?', opts: ['Makta', 'Matla', 'Şah beyit', 'Nakarat'], a: 1, ex: 'Gazelin ilk beyti matladır; iki dizesi kafiyelidir.' },
      { q: 'Gazelin kafiye düzeni hangisidir?', opts: ['aa bb cc', 'aa ba ca', 'abab', 'aaab'], a: 1, ex: 'Gazel aa, ba, ca, da… düzeniyle kafiyelenir.' },
      { q: 'Aruz ölçüsü neye dayanır?', opts: ['Hece sayısına', 'Hecelerin açık–kapalı (kısa–uzun) oluşuna', 'Kelime sayısına', 'Durak yerine'], a: 1, ex: 'Aruz, hecelerin açık–kapalı değerlerine dayanır.' }
    ]
  });

  /* ---------- 5. Saf şiir ---------- */
  L.push({
    id: 'e5', theme: TH, title: 'Saf (Öz) Şiir', view: V0,
    steps: [
      {
        id: 'e5-1',
        say: 'Saf şiir ya da öz şiir anlayışı, şiiri bir düşünce aktarma aracı olarak değil, kelimelerin sesinden ve çağrışımlarından doğan bir sanat olarak görür. Bu anlayışa göre şiir, musikiye yakındır. Fransız sembolist şairlerden etkilenen bu anlayış, edebiyatımızda Ahmet Haşim, Necip Fazıl Kısakürek ve Ahmet Muhip Dıranas gibi şairlerin şiirlerinde görülür.',
        show: K`\text{Saf şiir: şiir} \approx \text{musiki; ses, imge, çağrışım}`,
        draw(S, p) {
          const { c } = S;
          S.box(3.6, 4.6, 4.8, 1.8, c.a, 'Saf (öz) şiir', { size: 28, alpha: S.e(p, .05, .2) });
          S.text(6, 3.9, 'şiir ≈ musiki', c.y, { size: 22, bold: true, alpha: S.e(p, .25, .35) });
          ['Ahmet Haşim', 'Necip Fazıl Kısakürek', 'Ahmet Muhip Dıranas'].forEach((t, i) => S.box(.5 + i * 3.8, 1.4, 3.4, 1, c.c, t, { size: 15, alpha: S.e(p, .65 + i * .08, .72 + i * .08) }));
          S.text(6, 7.3, 'Fransız sembolistlerinin etkisi', c.muted, { size: 18, bold: true, alpha: S.e(p, .45, .55) });
        }
      },
      {
        id: 'e5-2',
        say: 'Şiirde ahengi, yani ses uyumunu sağlayan unsurlar şunlardır: ölçü, kafiye, redif, tekrarlar ve ses tekrarları. Aynı ünsüzün tekrarına aliterasyon, aynı ünlünün tekrarına asonans denir. Saf şiirde bu unsurlar, anlamdan da önce şiirin müziğini kurar.',
        show: K`\text{Ahenk: ölçü, kafiye, redif, tekrar, aliterasyon (ünsüz), asonans (ünlü)}`,
        draw(S, p) {
          const { c } = S, A = [['ölçü', c.a], ['kafiye', c.y], ['redif', c.c], ['tekrar', c.b], ['aliterasyon', c.d], ['asonans', c.a]];
          A.forEach(([t, col], i) => { const a = S.e(p, .1 + i * .09, .17 + i * .09), x = .7 + (i % 3) * 3.75, y = i < 3 ? 4.6 : 2.4; S.box(x, y, 3.2, 1.4, col, t, { size: 22, alpha: a }); });
          S.text(6, 7.3, 'Ahenk unsurları', c.ink, { size: 24, bold: true });
          S.text(6, 1.4, 'aliterasyon: ünsüz tekrarı  ·  asonans: ünlü tekrarı', c.muted, { size: 16, alpha: S.e(p, .7, .8) });
        }
      },
      {
        id: 'e5-3',
        say: 'Saf şiirin bir diğer özelliği imge ve sembol kullanımıdır. İmge, şairin duyularla algılanan bir tabloyu zihnimizde canlandırmasıdır. Sembol ise bir kavramı temsil eden somut varlıktır; örneğin gece yalnızlığı, kaldırım şehirde kaybolmuşluğu simgeleyebilir. Bu yüzden saf şiirde ileti çoğu zaman örtüktür; okur, anlamı kendisi keşfeder.',
        show: K`\text{İmge: zihinde canlanan tablo} \quad \text{Sembol: kavramı temsil eden somut varlık} \quad \text{örtük ileti}`,
        draw(S, p) {
          const { c } = S, a = S.e(p, .1, .25), b = S.e(p, .4, .55), d = S.e(p, .72, .85);
          S.box(.5, 4.2, 5.2, 2.6, c.a, '', { alpha: a }); S.text(3.1, 6.1, 'İmge', c.a, { size: 26, bold: true, alpha: a }); S.text(3.1, 5, 'duyularla zihinde canlanan tablo', c.ink, { size: 15, alpha: a });
          S.box(6.3, 4.2, 5.2, 2.6, c.b, '', { alpha: b }); S.text(8.9, 6.1, 'Sembol', c.b, { size: 26, bold: true, alpha: b }); S.text(8.9, 5.2, 'gece → yalnızlık', c.ink, { size: 16, alpha: b }); S.text(8.9, 4.6, 'kaldırım → kaybolmuşluk', c.ink, { size: 16, alpha: b });
          S.box(2.4, 1.2, 7.2, 1.6, c.c, 'açık ileti ↔ örtük ileti', { size: 21, alpha: d });
        }
      },
      {
        id: 'e5-4',
        say: 'Kitabındaki Kaldırımlar şiiri, Necip Fazıl Kısakürek in 1928 de yayımlanan ünlü şiiridir. Şiirde, gecenin karanlığında şehrin kaldırımlarında yürüyen yalnız bir insanın iç dünyası anlatılır. Kaldırımlar kişileştirilir ve şairin tek dostu gibi sunulur. Hece ölçüsünün ahengi, tekrarlar ve karanlık imgeler, yalnızlık duygusunu güçlendirir. Şiiri okurken açık ve örtük iletileri ayırt etmeye çalış.',
        show: K`\textit{Kaldırımlar} \ (1928):\ \text{yalnızlık, şehir, gece, kişileştirme}`,
        draw(S, p) {
          const { c } = S;
          for (let i = 0; i < 12; i++) { const x = .3 + i, a = S.e(p, .05 + i * .02, .1 + i * .02); S.poly([[x, 2], [x + .9, 2], [x + 1.1, 2.6], [x + .2, 2.6]], c.muted, { fill: .15, w: 1.2, alpha: a }); }
          const w = 1 + 9 * S.e(p, .15, .9); S.circle(w, 3.2, .18, c.ink, { fill: .9 }); S.seg(w, 3, w, 2.65, c.ink, { w: 3 });
          for (let i = 0; i < 4; i++) { const x = 2 + i * 2.7; S.seg(x, 2.6, x, 5.4, c.muted, { w: 2 }); S.circle(x, 5.55, .22, c.y, { fill: .6, alpha: .6 + .4 * Math.sin(S.t * 2 + i) }); }
          bullets(S, p, .6, 7.5, [['Necip Fazıl Kısakürek · 1928', c.y], ['yalnızlık · şehir · gece', c.a]], { t0: .2, dt: .2, size: 19, gap: .7 });
          S.text(6, .9, 'kaldırımlar kişileştirilir', c.b, { size: 18, bold: true, alpha: S.e(p, .6, .7) });
        }
      }
    ],
    lab: cards([['Saf (öz) şiir', 'Şiiri düşünce aktarma aracı değil, ses ve çağrışım sanatı olarak gören anlayış.'], ['Ahenk', 'Şiirde ölçü, kafiye, redif ve ses tekrarlarıyla sağlanan ses uyumu.'], ['Aliterasyon', 'Aynı ünsüzün dizelerde tekrarlanmasıyla ahenk sağlama.'], ['Asonans', 'Aynı ünlünün dizelerde tekrarlanmasıyla ahenk sağlama.'], ['İmge', 'Duyular yoluyla zihinde canlanan tablo.'], ['Sembol', 'Soyut bir kavramı temsil eden somut varlık.'], ['Örtük ileti', 'Açıkça söylenmeyen, okurun çıkarması gereken anlam.']]),
    quiz: [
      { q: 'Saf şiir anlayışına göre şiir en çok neye yakındır?', opts: ['Tarih anlatısına', 'Musikiye', 'Bilimsel metne', 'Habere'], a: 1, ex: 'Saf şiir, şiiri musikiye yakın görür.' },
      { q: 'Dizelerde aynı ünsüzün tekrarlanmasına ne ad verilir?', opts: ['Asonans', 'Aliterasyon', 'Redif', 'Kafiye'], a: 1, ex: 'Ünsüz tekrarı aliterasyon, ünlü tekrarı asonanstır.' },
      { q: '"Kaldırımlar" şiirinin şairi kimdir?', opts: ['Ahmet Haşim', 'Necip Fazıl Kısakürek', 'Namık Kemal', 'Fuzûlî'], a: 1, ex: 'Kaldırımlar, Necip Fazıl Kısakürek\'in şiiridir.' }
    ]
  });

  /* ---------- 6. Söyleşi ---------- */
  L.push({
    id: 'e6', theme: TH, title: 'Söyleşi (Edebî Sohbet)', view: V0,
    steps: [
      {
        id: 'e6-1',
        say: 'Söyleşi, yazarın bir konudaki düşüncelerini, okurla karşılıklı konuşuyormuş gibi samimi bir dille anlattığı öğretici edebî metinlerdir. Sohbet olarak da adlandırılır. Yazar, okura doğrudan seslenebilir, sorular sorabilir; günlük konuşma dilinin sıcaklığını kullanır.',
        show: K`\text{Söyleşi (sohbet): samimi, konuşur gibi, okura seslenen öğretici metin}`,
        draw(S, p) {
          const { c } = S;
          S.box(.8, 3.6, 4.4, 2.4, c.a, 'Yazar', { size: 26, alpha: S.e(p, .05, .2) }); S.box(6.8, 3.6, 4.4, 2.4, c.b, 'Okur', { size: 26, alpha: S.e(p, .1, .25) });
          const a = S.e(p, .3, .5); S.arrow(5.3, 5.3, 6.7, 5.3, c.y, { alpha: a, w: 3 }); S.arrow(6.7, 4.3, 5.3, 4.3, c.y, { alpha: S.e(p, .5, .6), w: 3 });
          S.text(6, 6.9, '“Siz de böyle düşünmez misiniz?”', c.y, { size: 22, bold: true, alpha: S.e(p, .6, .72) });
          S.text(6, 2.5, 'samimi · içten · konuşur gibi', c.c, { size: 20, bold: true, alpha: S.e(p, .78, .88) });
        }
      },
      {
        id: 'e6-2',
        say: 'Söyleşinin özellikleri şunlardır: Birinci tekil ya da birinci çoğul kişi ağzıyla yazılır. Konuşma dilinin rahatlığı ve sıcaklığı vardır. Konu derinlemesine incelenmez; yazar, düşüncelerini kanıtlamaya çalışmaz. Günlük hayattan, sanattan, edebiyattan her konu söyleşiye malzeme olabilir.',
        show: K`\text{1. kişi ağzı} \cdot \text{konuşma dili} \cdot \text{kanıtlama yok} \cdot \text{her konu}`,
        draw(S, p) { bullets(S, p, .8, 6.8, [['Birinci kişi ağzıyla yazılır', S.c.a], ['Konuşma dilinin rahatlığı ve sıcaklığı', S.c.c], ['Okura doğrudan seslenme, soru sorma', S.c.y], ['Konu derinlemesine incelenmez', S.c.b], ['Düşünceler kanıtlanmaya çalışılmaz', S.c.d], ['Her konu malzeme olabilir', S.c.muted]], { t0: .08, dt: .13 }); }
      },
      {
        id: 'e6-3',
        say: 'Söyleşi, deneme ile sık karıştırılır. Deneme de kişisel düşüncelerin anlatıldığı bir türdür; ancak denemede yazar kendisiyle konuşur gibidir ve konuyu daha ciddi, daha derin işler. Söyleşide ise yazar okurla konuşur gibidir ve anlatım daha samimi, daha hafiftir. İkisinde de yazar düşüncelerini kanıtlamaya çalışmaz.',
        show: K`\text{Deneme: kendisiyle konuşur, derin} \qquad \text{Söyleşi: okurla konuşur, samimi}`,
        draw(S, p) {
          const { c } = S, R = [['', 'Deneme', 'Söyleşi'], ['Kiminle konuşur?', 'kendisiyle', 'okurla'], ['Anlatım', 'ciddi, derin', 'samimi, hafif'], ['Kanıtlama', 'yok', 'yok']];
          R.forEach((row, r) => { const a = S.e(p, .08 + r * .16, .16 + r * .16); row.forEach((t, k) => S.box(.4 + k * 3.85, 6.3 - r * 1.5, 3.65, 1.3, r === 0 || k === 0 ? c.muted : k === 1 ? c.a : c.b, t, { size: r === 0 ? 22 : 17, alpha: a, fill: r === 0 || k === 0 ? .12 : .06 })); });
        }
      },
      {
        id: 'e6-4',
        say: 'Edebiyatımızda söyleşi türünün öncülerinden biri Ahmet Rasim dir. Nurullah Ataç, Suut Kemal Yetkin ve Salâh Birsel de bu türde eserler vermiştir. Edebî söyleşiler, iki kişinin karşılıklı konuşması şeklinde, röportaja benzer biçimde de yazılabilir. Kitabındaki söyleşiyi dinlerken, konuşanların samimi üslubuna ve konuya bakış açılarına dikkat et.',
        show: K`\text{Temsilciler: Ahmet Rasim, Nurullah Ataç, Suut Kemal Yetkin, Salâh Birsel}`,
        draw(S, p) {
          const { c } = S;
          ['Ahmet Rasim', 'Nurullah Ataç', 'Suut Kemal Yetkin', 'Salâh Birsel'].forEach((t, i) => { const a = S.e(p, .1 + i * .1, .17 + i * .1); S.box(.6 + (i % 2) * 5.6, i < 2 ? 4.8 : 3, 5, 1.3, [c.y, c.a, c.c, c.b][i], t, { size: 21, alpha: a }); });
          S.text(6, 7.2, 'Söyleşi türünde eser verenler', c.ink, { size: 22, bold: true });
          S.text(6, 1.6, 'iki kişinin karşılıklı konuşması biçiminde de yazılabilir', c.muted, { size: 17, alpha: S.e(p, .6, .7) });
        }
      }
    ],
    lab: cards([['Söyleşi (sohbet)', 'Yazarın düşüncelerini okurla konuşur gibi samimi bir dille anlattığı öğretici edebî metin.'], ['Deneme', 'Yazarın kendisiyle konuşur gibi, kişisel düşüncelerini ciddi ve derin işlediği metin.'], ['Konuşma dili', 'Söyleşide kullanılan rahat, sıcak ve içten anlatım.'], ['Kanıtlama', 'Söyleşi ve denemede yazar düşüncelerini kanıtlamaya çalışmaz.'], ['Ahmet Rasim', 'Söyleşi türünün edebiyatımızdaki öncü isimlerinden.']]),
    quiz: [
      { q: 'Söyleşinin en belirgin özelliği hangisidir?', opts: ['Bilimsel kanıtlar sunması', 'Okurla konuşur gibi samimi bir dil', 'Ölçülü ve kafiyeli olması', 'Olağanüstü olaylar anlatması'], a: 1, ex: 'Söyleşide yazar okurla konuşur gibi samimi bir dil kullanır.' },
      { q: 'Söyleşiyi denemeden ayıran özellik hangisidir?', opts: ['Kişisel düşünce içermesi', 'Okurla konuşur gibi yazılması', 'Kanıtlama yapılmaması', 'Öğretici olması'], a: 1, ex: 'Denemede yazar kendisiyle, söyleşide okurla konuşur gibidir.' },
      { q: 'Aşağıdakilerden hangisi söyleşi türünün öncülerindendir?', opts: ['Ahmet Rasim', 'Fuzûlî', 'Kaşgarlı Mahmud', 'Şeyhî'], a: 0, ex: 'Ahmet Rasim söyleşi türünün öncülerindendir.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
