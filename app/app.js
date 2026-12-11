/* GroundBible iOS / iPad Universal PWA v4.4.0 */
(() => {
  'use strict';

  const THEMES = [
    { id: 'sepia', cls: 'theme-sepia', name: '세피아', color: '#F3EAD8' },
    { id: 'paper', cls: 'theme-paper', name: '종이', color: '#FAF7F0' },
    { id: 'white', cls: 'theme-white', name: '화이트', color: '#FFFFFF' },
    { id: 'night', cls: 'theme-night', name: '나이트', color: '#111318' },
  ];
  const LANG_MODES = [
    { id: 'ko', label: '한글' },
    { id: 'bi', label: '한+영' },
    { id: 'en', label: '영어' },
  ];
  const LINE_MODES = [
    { id: 'optimal', label: '줄·최적', lh: 1.56 },
    { id: 'wide', label: '줄·넓게', lh: 1.78 },
    { id: 'tight', label: '줄·좁게', lh: 1.38 },
  ];
  const MUSIC_TRACKS = [
    { id: 0, icon: '⛪', file: './audio/bgm_0_cathedral_organ.m4a', name: '성당 파이프오르간', sub: '고딕 성당의 웅장한 실제 파이프오르간 4부 코랄' },
    { id: 1, icon: '🕊️', file: './audio/bgm_1_cathedral_choir.m4a', name: '성당 성가대 합창', sub: '맑고 거룩한 4부 성가대 합창과 은은한 현악 반주' },
    { id: 2, icon: '🎻', file: './audio/bgm_2_cinematic_strings.m4a', name: '영화 웅장한 스트링', sub: '심포니 현악·첼로·바이올린·호른 감동 영화 OST' },
    { id: 3, icon: '🎹', file: './audio/bgm_3_chapel_piano.m4a', name: '고요한 예배당 피아노', sub: '따뜻한 예배당 피아노와 하프 선율의 묵상' },
    { id: 4, icon: '✨', file: './audio/bgm_4_dawn_chimes.m4a', name: '새벽 별빛 묵상', sub: '고요한 새벽 패드와 하프, 은은한 성당 종소리' },
  ];
  const BIBLE_GLOSSARY = {
    '유월절': '유월절(逾越節, Passover)은 이스라엘 백성이 애굽(이집트)의 종살이에서 해방되던 밤, 어린 양의 피를 문설주에 바른 집을 죽음의 재앙이 넘어간(유월) 구원을 기념하는 절기입니다. 신약에서는 예수 그리스도의 십자가 대속을 예표합니다. (출 12장, 고전 5:7)',
    '안식일': '안식일(Sabbath)은 하나님께서 천지를 엿새 동안 창조하시고 일곱째 날에 쉬신 것을 기념하여 거룩히 지키는 날입니다. 예수님께서는 "안식일이 사람을 위하여 있는 것"이며 인자가 안식일의 주인임을 선포하셨습니다. (창 2:2-3, 막 2:27-28)',
    '바리새인': '바리새인(Pharisees)은 구약 율법과 장로들의 전통을 엄격히 지키던 유대교 경건파입니다. 외식과 형식주의로 예수님의 책망을 받기도 했으나 니고데모나 바울처럼 복음을 받아들인 이들도 있었습니다.',
    '세례': '세례(침례)는 죄 씻음과 옛 자아의 죽음, 그리고 그리스도와 연합하여 새 생명으로 다시 태어남을 고백하는 거룩한 예식입니다. (롬 6:3-4)',
    '복음': '복음(福音, Gospel)은 "기쁜 소식"이라는 뜻으로, 예수 그리스도의 십자가 죽으심과 부활을 통해 죄 사함과 영생을 얻는 하나님의 구원 소식을 의미합니다. (롬 1:16)',
    '은혜': '은혜(Grace)는 자격 없는 인간에게 하나님께서 값없이 베푸시는 사랑과 구원의 선물입니다. (엡 2:8)',
    '십자가': '십자가는 로마 제국의 사형 도구였으나, 예수 그리스도께서 인류의 죄를 대신 지고 죽으심으로 하나님 사랑과 구원의 상징이 되었습니다. (고전 1:18)',
    '성령': '성령(Holy Spirit)은 성부·성자와 한 본체이신 삼위일체 하나님으로, 믿는 이 안에 거하시며 진리로 인도하고 위로·능력을 주시는 보혜사입니다. (요 14:26)',
    '할례': '할례는 하나님께서 아브라함과 세우신 언약의 표징(창 17장)이며, 신약에서는 육체의 의식을 넘어 성령으로 행하는 마음의 할례를 강조합니다. (롬 2:29)',
    '갈릴리': '갈릴리(Galilee)는 이스라엘 북부의 비옥한 호수 지역으로, 예수님께서 나사렛에서 자라시고 제자들을 부르며 대부분의 공생애 사역을 펼치신 곳입니다.',
    '아멘': '아멘(Amen)은 히브리어로 "진실로 그러합니다", "그렇게 이루어지기를 원합니다"라는 믿음과 동의의 고백입니다.',
  };

  // State with exact requested defaults: 64px Max Font, Sepia, Sans Gothic, Optimal Line, Korean
  const PREFS_KEY = 'groundbible_ios_prefs_v44';
  const NOTES_KEY = 'groundbible_ios_notes_v44';
  const BM_KEY = 'groundbible_ios_bookmarks_v44';

  const prefs = Object.assign({
    fontSize: 64,
    themeIdx: 0,      // 0 = 세피아
    fontSerif: false, // false = 고딕
    lineIdx: 0,       // 0 = 줄·최적
    langIdx: 0,       // 0 = 한글
    slideMode: false,
    bookIdx: 0,
    chapter: 1,
    verse: 1,
    musicTrackId: 0,
    musicVol: 62,
  }, JSON.parse(localStorage.getItem(PREFS_KEY) || '{}'));

  let booksMeta = [];
  const bookCache = new Map(); // bookIdx -> Array of chapters
  let activeStream = { mode: 'book', title: '', sub: '', items: [], anchors: [] };
  let focusedIdx = 0;
  let drawerTestament = 'OT';
  let drawerActiveBook = -1;
  const pickedChapters = new Set(); // "bookIdx:ch"
  let bookmarks = JSON.parse(localStorage.getItem(BM_KEY) || '[]');
  let ttsPlaying = false;
  let ttsSeq = 0;

  // Audio player (iOS native AAC .m4a)
  const bgmAudio = new Audio();
  bgmAudio.loop = true;
  bgmAudio.preload = 'none';
  let bgmWanted = false;
  let bgmDucked = false;

  // DOM refs
  const $ = (id) => document.getElementById(id);
  const viewport = $('streamViewport');
  const topChipStrip = $('topChipStrip');
  const locTitle = $('locTitle');
  const locSub = $('locSub');
  const progressFill = $('progressFill');
  const zoomBadge = $('zoomBadge');
  const toastEl = $('toast');

  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2000);
  }

  // --- Data Loader ---
  async function loadBook(bookIdx) {
    if (bookCache.has(bookIdx)) return bookCache.get(bookIdx);
    const pad = String(bookIdx).padStart(2, '0');
    const resp = await fetch(`./data/b${pad}.json`);
    const data = await resp.json();
    bookCache.set(bookIdx, data);
    return data;
  }

  // --- Typography & Theme ---
  function applyVisualPrefs() {
    const th = THEMES[prefs.themeIdx % THEMES.length];
    document.body.classList.remove('theme-sepia', 'theme-paper', 'theme-white', 'theme-night', 'font-serif', 'flow-slide');
    document.body.classList.add(th.cls);
    if (prefs.fontSerif) document.body.classList.add('font-serif');
    if (prefs.slideMode) document.body.classList.add('flow-slide');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', th.color);

    const lineSpec = LINE_MODES[prefs.lineIdx % LINE_MODES.length];
    document.documentElement.style.setProperty('--body-size', `${prefs.fontSize}px`);
    document.documentElement.style.setProperty('--body-lh', String(lineSpec.lh));

    $('dockFontVal').textContent = String(Math.round(prefs.fontSize));
    $('btnLang').textContent = LANG_MODES[prefs.langIdx % LANG_MODES.length].label;
    $('btnFlow').textContent = prefs.slideMode ? '슬라이드 →' : '스크롤 ↓';
    $('btnNextVerse').textContent = prefs.slideMode ? '다음 절 →' : '다음 절 ↓';
    $('btnTheme').textContent = th.name;
    $('btnFontFam').textContent = prefs.fontSerif ? '명조' : '고딕';
    $('btnLine').textContent = lineSpec.label;
    $('btnMusic').textContent = bgmWanted ? '음악 ♪' : '음악';
    $('btnMusic').classList.toggle('active', bgmWanted);
    $('btnNotes').classList.toggle('active', $('studySplitPane').classList.contains('open'));
    $('btnFullscreen').classList.toggle('active', document.body.classList.contains('fullscreen'));
  }

  // --- Stream Builders ---
  async function openBookChapter(bookIdx, chNum, targetVerse = 1) {
    const meta = booksMeta[bookIdx];
    const chapters = await loadBook(bookIdx);
    const ch = Math.max(1, Math.min(meta.ch, chNum));
    const verses = chapters[ch - 1] || [];

    const items = [];
    items.push({
      type: 'banner',
      badge: meta.nt ? '신약성경 27권' : '구약성경 39권',
      title: `${meta.ko} (${meta.en})`,
      sub: `총 ${meta.ch}장 · ${meta.vs}절`,
    });
    items.push({
      type: 'chapter',
      bookIdx, chapter: ch,
      title: `${meta.ko} ${ch}장`,
      count: `${verses.length}절`,
    });
    let targetIdx = 2;
    verses.forEach(([vNum, flags, ko, en]) => {
      if (vNum === targetVerse) targetIdx = items.length;
      items.push({ type: 'verse', bookIdx, chapter: ch, verse: vNum, flags, ko, en });
    });

    activeStream = {
      mode: 'book',
      bookIdx,
      chapter: ch,
      title: `${meta.ko} ${ch}장`,
      sub: `🇰🇷 개역한글 · ${meta.ko} (${ch}/${meta.ch}장)`,
      items,
      anchors: [],
    };
    prefs.bookIdx = bookIdx;
    prefs.chapter = ch;
    prefs.verse = targetVerse;
    savePrefs();
    renderStream(targetIdx);
  }

  function formatRangeLabel(r) {
    const m = booksMeta[r.bookIdx];
    if (!m) return '';
    if (r.startCh === r.endCh) {
      if (r.startVs > 1 || r.endVs > 0) {
        return r.endVs > r.startVs ? `${m.ks} ${r.startCh}:${r.startVs}-${r.endVs}` : `${m.ks} ${r.startCh}:${r.startVs}`;
      }
      return `${m.ks} ${r.startCh}장`;
    }
    return `${m.ks} ${r.startCh}-${r.endCh}장`;
  }

  async function openCustomRanges(ranges, prefixLabel = '맞춤') {
    const uniqueBooks = [...new Set(ranges.map((r) => r.bookIdx))];
    await Promise.all(uniqueBooks.map((b) => loadBook(b)));

    const items = [];
    const anchors = [];
    const totalCh = ranges.reduce((acc, r) => acc + (r.endCh - r.startCh + 1), 0);
    items.push({
      type: 'banner',
      badge: 'AI · 검색 · 다중 구절 스트림',
      title: `${prefixLabel}: ${ranges.map(formatRangeLabel).join(' · ')}`,
      sub: `총 ${totalCh}개 장 · 위 구절 버튼을 누르면 바로 이동합니다`,
      isCustom: true,
    });

    for (const r of ranges) {
      const m = booksMeta[r.bookIdx];
      const chData = bookCache.get(r.bookIdx);
      const sCh = Math.max(1, Math.min(m.ch, r.startCh));
      const eCh = Math.max(sCh, Math.min(m.ch, r.endCh));
      const rangeStart = items.length;
      let firstVerseIdx = -1;

      for (let ch = sCh; ch <= eCh; ch++) {
        const vs = chData[ch - 1] || [];
        const sVs = ch === sCh ? Math.max(1, Math.min(vs.length, r.startVs || 1)) : 1;
        const eVs = (ch === eCh && r.endVs > 0) ? Math.max(sVs, Math.min(vs.length, r.endVs)) : vs.length;
        const hdr = (sVs === 1 && eVs === vs.length) ? `${m.ko} ${ch}장` : `${m.ko} ${ch}:${sVs}-${eVs}`;
        items.push({ type: 'chapter', bookIdx: r.bookIdx, chapter: ch, title: hdr, count: `${eVs - sVs + 1}절` });
        for (let vi = sVs - 1; vi < eVs; vi++) {
          const row = vs[vi];
          if (!row) continue;
          if (firstVerseIdx < 0) firstVerseIdx = items.length;
          items.push({ type: 'verse', bookIdx: r.bookIdx, chapter: ch, verse: row[0], flags: row[1], ko: row[2], en: row[3] });
        }
      }
      if (items.length > rangeStart) {
        anchors.push({ range: r, label: formatRangeLabel(r), startIdx: firstVerseIdx >= 0 ? firstVerseIdx : rangeStart, endIdx: items.length - 1 });
      }
    }

    activeStream = {
      mode: 'custom',
      title: ranges.map(formatRangeLabel).join(' · '),
      sub: `${ranges.length}개 구절 맞춤 스트림`,
      items,
      anchors,
    };
    renderStream(0);
  }

  // --- Renderer ---
  function isBookmarked(bookIdx, ch, vs) {
    return bookmarks.some((b) => b.b === bookIdx && b.c === ch && b.v === vs);
  }

  function renderStream(initialFocusIdx = 0) {
    stopTts();
    viewport.innerHTML = '';
    const langMode = LANG_MODES[prefs.langIdx % LANG_MODES.length].id;

    // Top Quick-Jump Chip Strip (visible when custom stream has >= 2 passages)
    topChipStrip.innerHTML = '';
    if (activeStream.anchors.length >= 2) {
      topChipStrip.classList.add('show');
      activeStream.anchors.forEach((anc, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jump-chip' + (i === 0 ? ' active' : '');
        btn.textContent = anc.label;
        btn.dataset.aidx = String(i);
        btn.addEventListener('click', () => jumpToItem(anc.startIdx, true));
        topChipStrip.appendChild(btn);
      });
    } else {
      topChipStrip.classList.remove('show');
    }

    const frag = document.createDocumentFragment();
    activeStream.items.forEach((item, idx) => {
      if (item.type === 'banner') {
        const div = document.createElement('div');
        div.className = 'stream-banner';
        div.dataset.idx = String(idx);
        div.innerHTML = `<div class="banner-badge">${item.badge}</div>`;
        if (item.isCustom && activeStream.anchors.length > 0) {
          const wrap = document.createElement('div');
          wrap.className = 'banner-chips';
          activeStream.anchors.forEach((anc) => {
            const c = document.createElement('button');
            c.type = 'button';
            c.className = 'banner-chip';
            c.textContent = anc.label;
            c.addEventListener('click', (e) => {
              e.stopPropagation();
              jumpToItem(anc.startIdx, true);
            });
            wrap.appendChild(c);
          });
          div.appendChild(wrap);
        } else {
          const t = document.createElement('div');
          t.className = 'banner-title';
          t.textContent = item.title;
          div.appendChild(t);
        }
        const s = document.createElement('div');
        s.className = 'banner-sub';
        s.textContent = item.sub;
        div.appendChild(s);
        frag.appendChild(div);
      } else if (item.type === 'chapter') {
        const hdr = document.createElement('div');
        hdr.className = 'chapter-hdr';
        hdr.dataset.idx = String(idx);
        hdr.innerHTML = `<h2>${item.title}</h2><span>${item.count}</span>`;
        frag.appendChild(hdr);
      } else if (item.type === 'verse') {
        const m = booksMeta[item.bookIdx];
        const card = document.createElement('article');
        card.className = 'verse-card';
        card.dataset.idx = String(idx);
        const bm = isBookmarked(item.bookIdx, item.chapter, item.verse);
        const isSpeech = (item.flags & 1) !== 0;

        const metaRow = document.createElement('div');
        metaRow.className = 'verse-meta';
        metaRow.innerHTML = `
          <span class="verse-ref">${m.ks} ${item.chapter}:${item.verse}</span>
          ${isSpeech ? '<span class="jesus-pill">예수님 말씀</span>' : ''}
          <div class="verse-actions">
            <button type="button" class="v-act ${bm ? 'bookmarked' : ''}" data-act="bm">${bm ? '★' : '☆'}</button>
            <button type="button" class="v-act" data-act="speak">듣기</button>
            <button type="button" class="v-act" data-act="copy">복사</button>
          </div>
        `;
        card.appendChild(metaRow);

        if (langMode === 'ko' || langMode === 'bi') {
          const body = document.createElement('div');
          body.className = 'verse-body' + (isSpeech ? ' speech' : '');
          body.textContent = item.ko;
          card.appendChild(body);
        }
        if (langMode === 'en' || langMode === 'bi') {
          const enEl = document.createElement('div');
          enEl.className = langMode === 'en' ? ('verse-body' + (isSpeech ? ' speech' : '')) : 'verse-en';
          enEl.textContent = item.en;
          card.appendChild(enEl);
        }

        card.addEventListener('click', (e) => {
          const actBtn = e.target.closest('[data-act]');
          if (actBtn) {
            e.stopPropagation();
            const act = actBtn.dataset.act;
            if (act === 'bm') toggleBookmark(item, actBtn);
            else if (act === 'speak') startTtsFrom(idx);
            else if (act === 'copy') copyVerse(item);
            return;
          }
          if (idx === focusedIdx) {
            document.body.classList.toggle('chrome-hidden');
          } else {
            jumpToItem(idx, true);
          }
        });
        frag.appendChild(card);
      }
    });

    // Previous / Next Chapter navigation footer in single-book mode
    if (activeStream.mode === 'book') {
      const footer = document.createElement('div');
      footer.className = 'chapter-nav-footer';
      const btnPrev = document.createElement('button');
      btnPrev.type = 'button';
      btnPrev.textContent = '← 이전 장';
      btnPrev.addEventListener('click', () => stepChapter(-1));
      const btnNext = document.createElement('button');
      btnNext.type = 'button';
      btnNext.textContent = '다음 장 →';
      btnNext.addEventListener('click', () => stepChapter(+1));
      footer.appendChild(btnPrev);
      footer.appendChild(btnNext);
      frag.appendChild(footer);
    }

    viewport.appendChild(frag);
    setFocusIndex(Math.max(0, Math.min(activeStream.items.length - 1, initialFocusIdx)));
    requestAnimationFrame(() => jumpToItem(focusedIdx, false));
  }

  async function stepChapter(delta) {
    if (activeStream.mode !== 'book') return;
    let b = activeStream.bookIdx;
    let c = activeStream.chapter + delta;
    if (c < 1) {
      if (b > 0) { b--; c = booksMeta[b].ch; } else return;
    } else if (c > booksMeta[b].ch) {
      if (b < 65) { b++; c = 1; } else return;
    }
    await openBookChapter(b, c, 1);
  }

  function setFocusIndex(idx) {
    if (idx < 0 || idx >= activeStream.items.length) return;
    const prev = viewport.querySelector(`.verse-card.focused`);
    if (prev) prev.classList.remove('focused');
    focusedIdx = idx;
    const cur = viewport.querySelector(`.verse-card[data-idx="${idx}"]`);
    if (cur) cur.classList.add('focused');

    const item = activeStream.items[idx];
    if (item && item.type === 'verse') {
      const m = booksMeta[item.bookIdx];
      locTitle.textContent = `${m.ko} ${item.chapter}:${item.verse} ▾`;
      locSub.textContent = activeStream.mode === 'custom' ? activeStream.title : `🇰🇷 개역한글 · ${m.en} ${item.chapter}`;
      if (activeStream.mode === 'book') {
        prefs.bookIdx = item.bookIdx; prefs.chapter = item.chapter; prefs.verse = item.verse;
        savePrefs();
      }
    } else {
      locTitle.textContent = `${activeStream.title} ▾`;
      locSub.textContent = activeStream.sub;
    }

    const pct = Math.max(2, Math.min(100, ((idx + 1) / Math.max(1, activeStream.items.length)) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;

    // Highlight active quick-jump chip
    if (activeStream.anchors.length >= 2) {
      let aIdx = 0;
      for (let i = 0; i < activeStream.anchors.length; i++) {
        const a = activeStream.anchors[i];
        if (idx >= a.startIdx && idx <= a.endIdx) { aIdx = i; break; }
        if (idx >= a.startIdx) aIdx = i;
      }
      topChipStrip.querySelectorAll('.jump-chip').forEach((el, i) => {
        el.classList.toggle('active', i === aIdx);
        if (i === aIdx) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    }
  }

  function jumpToItem(idx, smooth = true) {
    const safe = Math.max(0, Math.min(activeStream.items.length - 1, idx));
    setFocusIndex(safe);
    const el = viewport.querySelector(`[data-idx="${safe}"]`);
    if (!el) return;
    el.scrollIntoView({
      behavior: smooth ? 'smooth' : 'auto',
      block: prefs.slideMode ? 'nearest' : 'center',
      inline: prefs.slideMode ? 'center' : 'nearest',
    });
  }

  // Sync focus while scrolling
  let scrollRaf = 0;
  viewport.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      const vRect = viewport.getBoundingClientRect();
      const targetCenter = prefs.slideMode ? (vRect.left + vRect.width * 0.5) : (vRect.top + vRect.height * 0.36);
      let bestIdx = focusedIdx;
      let bestDist = Infinity;
      const cards = viewport.querySelectorAll('.verse-card');
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        const center = prefs.slideMode ? (r.left + r.width * 0.5) : (r.top + r.height * 0.5);
        const d = Math.abs(center - targetCenter);
        if (d < bestDist) { bestDist = d; bestIdx = Number(c.dataset.idx); }
      }
      if (bestIdx !== focusedIdx) setFocusIndex(bestIdx);
    });
  }, { passive: true });

  // --- Two-Finger Pinch-to-Zoom (18..64) ---
  let pinchStartDist = 0;
  let pinchStartSize = 64;
  let zoomBadgeTimer = null;
  viewport.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist = Math.hypot(dx, dy);
      pinchStartSize = prefs.fontSize;
    }
  }, { passive: true });
  viewport.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinchStartDist > 10) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const scale = Math.hypot(dx, dy) / pinchStartDist;
      const next = Math.max(18, Math.min(64, Math.round(pinchStartSize * scale)));
      if (next !== prefs.fontSize) {
        prefs.fontSize = next;
        applyVisualPrefs();
        zoomBadge.textContent = String(next);
        zoomBadge.style.display = 'block';
        clearTimeout(zoomBadgeTimer);
        zoomBadgeTimer = setTimeout(() => { zoomBadge.style.display = 'none'; savePrefs(); }, 700);
      }
    }
  }, { passive: true });

  // --- Copy & Bookmarks & Split Notes ---
  function copyVerse(item) {
    const m = booksMeta[item.bookIdx];
    const txt = `[${m.ko} ${item.chapter}:${item.verse}] ${item.ko}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(`복사됨: ${m.ks} ${item.chapter}:${item.verse}`));
    } else {
      showToast(txt);
    }
  }

  function toggleBookmark(item, btnEl) {
    const idx = bookmarks.findIndex((b) => b.b === item.bookIdx && b.c === item.chapter && b.v === item.verse);
    if (idx >= 0) {
      bookmarks.splice(idx, 1);
      if (btnEl) { btnEl.textContent = '☆'; btnEl.classList.remove('bookmarked'); }
      showToast('책갈피 해제됨');
    } else {
      const m = booksMeta[item.bookIdx];
      bookmarks.unshift({ b: item.bookIdx, c: item.chapter, v: item.verse, ref: `${m.ko} ${item.chapter}:${item.verse}`, text: item.ko });
      if (btnEl) { btnEl.textContent = '★'; btnEl.classList.add('bookmarked'); }
      showToast('책갈피 저장됨 ★');
    }
    try { localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); } catch (_) {}
    renderBookmarksList();
  }

  function renderBookmarksList() {
    const list = $('bookmarksList');
    if (bookmarks.length === 0) {
      list.innerHTML = '<div style="padding:20px;color:var(--muted);text-align:center;font-size:13.5px;">저장된 책갈피가 없습니다.<br>구절의 ☆ 버튼을 눌러 저장해 보세요.</div>';
      return;
    }
    list.innerHTML = '';
    bookmarks.forEach((bm) => {
      const div = document.createElement('div');
      div.className = 'bm-item';
      div.innerHTML = `<div class="bm-head"><span>★ ${bm.ref}</span><span>이동 →</span></div><div class="bm-txt">${bm.text}</div>`;
      div.addEventListener('click', () => openBookChapter(bm.b, bm.c, bm.v));
      list.appendChild(div);
    });
  }

  // --- Sacred Cathedral Music (iOS AAC .m4a) ---
  function updateBgmVolume() {
    const norm = Math.max(0, Math.min(1, prefs.musicVol / 100));
    const curved = Math.pow(norm, 1.35) * 0.92;
    bgmAudio.volume = Math.max(0, Math.min(1, bgmDucked ? curved * 0.52 : curved));
  }

  function playBgmTrack(trackId) {
    prefs.musicTrackId = trackId;
    savePrefs();
    const tr = MUSIC_TRACKS[trackId] || MUSIC_TRACKS[0];
    if (!bgmAudio.src.endsWith(tr.file.replace('./', ''))) {
      bgmAudio.src = tr.file;
    }
    bgmWanted = true;
    updateBgmVolume();
    bgmAudio.play().then(() => {
      applyVisualPrefs();
      renderMusicModal();
    }).catch(() => {
      showToast('화면을 한 번 더 탭해 음악을 시작해 주세요.');
    });
  }

  function stopBgm() {
    bgmWanted = false;
    bgmAudio.pause();
    applyVisualPrefs();
    renderMusicModal();
  }

  function renderMusicModal() {
    const wrap = $('musicTrackList');
    wrap.innerHTML = '';
    MUSIC_TRACKS.forEach((tr) => {
      const active = bgmWanted && prefs.musicTrackId === tr.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'music-card' + (active ? ' active' : '');
      btn.innerHTML = `
        <span class="m-ico">${tr.icon}</span>
        <div class="m-info"><strong>${tr.name}</strong><small>${tr.sub}</small></div>
        <span class="m-mark">${active ? '♪' : (prefs.musicTrackId === tr.id ? '✓' : '')}</span>
      `;
      btn.addEventListener('click', () => playBgmTrack(tr.id));
      wrap.appendChild(btn);
    });
    $('musicVolSlider').value = String(prefs.musicVol);
    $('musicVolPct').textContent = `${prefs.musicVol}%`;
    $('btnMusicPlayToggle').textContent = bgmWanted ? '음악 끄기 ⏹' : '음악 켜기 ▶';
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (bgmWanted) bgmAudio.pause();
    } else {
      if (bgmWanted) bgmAudio.play().catch(() => {});
    }
  });

  // --- Native iOS SpeechSynthesis TTS ---
  function stopTts() {
    ttsSeq++;
    ttsPlaying = false;
    bgmDucked = false;
    updateBgmVolume();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    $('btnTopTts').textContent = '듣기';
    $('btnTopTts').classList.remove('active');
  }

  function startTtsFrom(idx) {
    if (!('speechSynthesis' in window)) {
      showToast('이 브라우저에서는 음성 낭독을 지원하지 않습니다.');
      return;
    }
    stopTts();
    let cur = idx;
    while (cur < activeStream.items.length && activeStream.items[cur].type !== 'verse') cur++;
    if (cur >= activeStream.items.length) return;

    ttsPlaying = true;
    const mySeq = ++ttsSeq;
    bgmDucked = true;
    updateBgmVolume();
    $('btnTopTts').textContent = '정지';
    $('btnTopTts').classList.add('active');

    function speakNext(pos) {
      if (!ttsPlaying || mySeq !== ttsSeq) return;
      while (pos < activeStream.items.length && activeStream.items[pos].type !== 'verse') pos++;
      if (pos >= activeStream.items.length) {
        stopTts();
        showToast('낭독이 완료되었습니다.');
        return;
      }
      jumpToItem(pos, true);
      const item = activeStream.items[pos];
      const langMode = LANG_MODES[prefs.langIdx % LANG_MODES.length].id;
      const utt = new SpeechSynthesisUtterance(langMode === 'en' ? item.en : item.ko);
      utt.lang = langMode === 'en' ? 'en-US' : 'ko-KR';
      utt.rate = 0.94;
      utt.pitch = 0.96;
      utt.onend = () => { if (ttsPlaying && mySeq === ttsSeq) speakNext(pos + 1); };
      utt.onerror = () => { if (ttsPlaying && mySeq === ttsSeq) stopTts(); };
      window.speechSynthesis.speak(utt);
    }
    speakNext(cur);
  }

  // --- Smart Multi-Passage Parser & Keyword Search ---
  function parsePassageRanges(raw) {
    const aliasMap = new Map();
    booksMeta.forEach((m) => {
      aliasMap.set(m.ko, m.i);
      aliasMap.set(m.ks, m.i);
      aliasMap.set(m.en.toLowerCase(), m.i);
      aliasMap.set(m.es.toLowerCase(), m.i);
    });
    const keys = [...aliasMap.keys()].sort((a, b) => b.length - a.length);
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pat = new RegExp(`(${keys.map(esc).join('|')})\\s*(\\d+)(?:\\s*[:장편]\\s*(\\d+))?(?:\\s*[-~부터]\\s*(\\d+))?`, 'gi');
    const out = [];
    let match;
    while ((match = pat.exec(raw)) !== null) {
      const bKey = match[1];
      const bIdx = aliasMap.get(bKey) ?? aliasMap.get(bKey.toLowerCase());
      if (bIdx === undefined) continue;
      const n1 = parseInt(match[2], 10);
      const n2 = match[3] ? parseInt(match[3], 10) : 0;
      const n3 = match[4] ? parseInt(match[4], 10) : 0;
      const fullSeg = match[0];
      if (fullSeg.includes(':')) {
        out.push({ bookIdx: bIdx, startCh: n1, endCh: n1, startVs: n2 || 1, endVs: n3 || n2 || 1 });
      } else if (n3 > 0) {
        out.push({ bookIdx: bIdx, startCh: n1, endCh: Math.max(n1, n3), startVs: 1, endVs: 0 });
      } else {
        out.push({ bookIdx: bIdx, startCh: n1, endCh: n1, startVs: 1, endVs: 0 });
      }
    }
    return out;
  }

  async function runSearchQuery(raw) {
    const q = (raw || '').trim();
    if (!q) return;
    const ranges = parsePassageRanges(q);
    if (ranges.length > 0) {
      closeAllModals();
      await openCustomRanges(ranges, '검색');
      showToast(`${ranges.length}개 구절을 불러왔습니다.`);
      return;
    }
    // Full 66-book offline keyword search
    showToast('성경 66권에서 검색 중...');
    const matches = [];
    const low = q.toLowerCase();
    for (let b = 0; b < 66; b++) {
      const chs = await loadBook(b);
      for (let ci = 0; ci < chs.length; ci++) {
        for (const row of chs[ci]) {
          if (row[2].includes(q) || row[3].toLowerCase().includes(low)) {
            matches.push({ type: 'verse', bookIdx: b, chapter: ci + 1, verse: row[0], flags: row[1], ko: row[2], en: row[3] });
            if (matches.length >= 60) break;
          }
        }
        if (matches.length >= 60) break;
      }
      if (matches.length >= 60) break;
    }
    closeAllModals();
    if (matches.length === 0) {
      showToast(`"${q}" 검색 결과가 없습니다.`);
      return;
    }
    activeStream = {
      mode: 'search',
      title: `검색: "${q}"`,
      sub: `${matches.length}개 구절 발견`,
      items: [{ type: 'banner', badge: '성경 66권 오프라인 검색', title: `"${q}" 검색 결과`, sub: `${matches.length}개 구절이 검색되었습니다.` }, ...matches],
      anchors: [],
    };
    renderStream(0);
  }

  // --- 66 Books Drawer & Multi-Chapter Picker ---
  function renderDrawerBooks() {
    const grid = $('bookGrid');
    grid.innerHTML = '';
    const list = booksMeta.filter((m) => (drawerTestament === 'OT' ? !m.nt : m.nt));
    list.forEach((m) => {
      let pickedCnt = 0;
      pickedChapters.forEach((k) => { if (k.startsWith(`${m.i}:`)) pickedCnt++; });
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'book-cell' + (pickedCnt > 0 ? ' picked' : '');
      btn.innerHTML = `<strong>${m.ko}</strong><small>${pickedCnt > 0 ? `${pickedCnt}장 선택됨 ✓` : `${m.ch}장`}</small>`;
      btn.addEventListener('click', () => openDrawerChapters(m.i));
      grid.appendChild(btn);
    });
    updateStickyPickBar();
  }

  function openDrawerChapters(bookIdx) {
    drawerActiveBook = bookIdx;
    const m = booksMeta[bookIdx];
    $('bookView').style.display = 'none';
    $('chapterView').style.display = 'block';
    $('chViewTitle').textContent = `${m.ko} (${m.ch}장)`;
    const grid = $('chapterGrid');
    grid.innerHTML = '';
    for (let ch = 1; ch <= m.ch; ch++) {
      const key = `${bookIdx}:${ch}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ch-cell' + (pickedChapters.has(key) ? ' picked' : '');
      btn.textContent = String(ch);
      btn.addEventListener('click', () => {
        if (pickedChapters.has(key)) pickedChapters.delete(key);
        else pickedChapters.add(key);
        btn.classList.toggle('picked', pickedChapters.has(key));
        updateStickyPickBar();
      });
      grid.appendChild(btn);
    }
    updateStickyPickBar();
  }

  function buildPickedRanges() {
    const byBook = new Map();
    pickedChapters.forEach((k) => {
      const [b, c] = k.split(':').map(Number);
      if (!byBook.has(b)) byBook.set(b, []);
      byBook.get(b).push(c);
    });
    const ranges = [];
    [...byBook.keys()].sort((a, b) => a - b).forEach((b) => {
      const chs = byBook.get(b).sort((x, y) => x - y);
      let s = chs[0], p = chs[0];
      for (let i = 1; i < chs.length; i++) {
        if (chs[i] === p + 1) p = chs[i];
        else { ranges.push({ bookIdx: b, startCh: s, endCh: p, startVs: 1, endVs: 0 }); s = p = chs[i]; }
      }
      ranges.push({ bookIdx: b, startCh: s, endCh: p, startVs: 1, endVs: 0 });
    });
    return ranges;
  }

  function updateStickyPickBar() {
    const bar = $('stickyPickBar');
    if (pickedChapters.size === 0) { bar.classList.remove('show'); return; }
    bar.classList.add('show');
    const ranges = buildPickedRanges();
    $('pickSummaryText').textContent = `선택됨 (${pickedChapters.size}장): ${ranges.map(formatRangeLabel).join(' · ')}`;
    $('btnPickGo').textContent = pickedChapters.size === 1 ? '바로읽기 ▶' : `${pickedChapters.size}장 이어읽기 ▶`;
  }

  // --- Bible AI Q&A ---
  async function answerBibleQuestion(qRaw) {
    const q = (qRaw || '').trim();
    if (!q) return;
    const out = $('aiAnswer');
    for (const [term, desc] of Object.entries(BIBLE_GLOSSARY)) {
      if (q.includes(term)) {
        out.textContent = `📖 ${term}\n\n${desc}`;
        return;
      }
    }
    out.textContent = '말씀과 백과에서 답을 찾는 중...';
    const kw = q.replace(/(이|가|은|는|이란|란|뭐야|무엇|인가요|설명해줘|\?)/g, '').trim() || q;
    try {
      const resp = await fetch(`https://ko.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(kw)}`);
      if (resp.ok) {
        const j = await resp.json();
        if (j.extract) {
          out.textContent = `📖 ${j.title}\n\n${j.extract}`;
          return;
        }
      }
    } catch (_) {}
    out.textContent = `"${kw}"에 대한 오프라인 설명을 찾지 못했습니다.\n핵심 성경 단어(예: 유월절, 안식일, 바리새인, 은혜, 성령, 갈릴리)로 물어보시거나 인터넷 연결 상태에서 다시 시도해 주세요.`;
  }

  // --- Modal Helpers ---
  function openModal(id) { $(id).classList.add('open'); }
  function closeAllModals() {
    document.querySelectorAll('.modal-scrim.open').forEach((m) => m.classList.remove('open'));
  }

  // --- Wire Events ---
  function wireUi() {
    // iOS Safari install banner
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    if (isIos && !isStandalone && !localStorage.getItem('gb_ios_tip_dismissed')) {
      $('iosInstallBanner').classList.add('show');
    }
    $('btnDismissIosTip').addEventListener('click', () => {
      $('iosInstallBanner').classList.remove('show');
      localStorage.setItem('gb_ios_tip_dismissed', '1');
    });

    // Modal backdrops & close buttons
    document.querySelectorAll('.modal-scrim').forEach((scrim) => {
      scrim.addEventListener('click', (e) => { if (e.target === scrim) closeAllModals(); });
    });
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => $(btn.dataset.close).classList.remove('open'));
    });

    // Top bar
    $('locBtn').addEventListener('click', () => {
      $('drawerTab66').click();
      $('bookView').style.display = 'block';
      $('chapterView').style.display = 'none';
      renderDrawerBooks();
      openModal('drawerModal');
    });
    $('btnTopSearch').addEventListener('click', () => {
      $('drawerTabSearch').click();
      openModal('drawerModal');
      setTimeout(() => $('searchInput').focus(), 120);
    });
    $('btnTopTts').addEventListener('click', () => {
      if (ttsPlaying) stopTts(); else startTtsFrom(focusedIdx);
    });

    // Symmetric corner FABs
    $('btnNextVerse').addEventListener('click', () => {
      let next = focusedIdx + 1;
      while (next < activeStream.items.length && activeStream.items[next].type !== 'verse') next++;
      if (next < activeStream.items.length) jumpToItem(next, true);
      else if (activeStream.mode === 'book') stepChapter(+1);
    });
    $('btnAiAsk').addEventListener('click', () => {
      const chips = $('aiQuickChips');
      chips.innerHTML = '';
      ['유월절', '안식일', '바리새인', '복음', '은혜', '성령'].forEach((t) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'banner-chip';
        b.style.fontSize = '12.5px';
        b.style.padding = '5px 10px';
        b.textContent = t;
        b.addEventListener('click', () => { $('aiInput').value = t; answerBibleQuestion(t); });
        chips.appendChild(b);
      });
      openModal('aiModal');
    });
    $('btnAiSend').addEventListener('click', () => answerBibleQuestion($('aiInput').value));
    $('aiInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') answerBibleQuestion($('aiInput').value); });

    // Bottom Dock
    $('btnFontDec').addEventListener('click', () => { prefs.fontSize = Math.max(18, prefs.fontSize - 2); applyVisualPrefs(); savePrefs(); });
    $('btnFontInc').addEventListener('click', () => { prefs.fontSize = Math.min(64, prefs.fontSize + 2); applyVisualPrefs(); savePrefs(); });
    $('btnLang').addEventListener('click', () => { prefs.langIdx = (prefs.langIdx + 1) % LANG_MODES.length; applyVisualPrefs(); savePrefs(); renderStream(focusedIdx); });
    $('btnFlow').addEventListener('click', () => { prefs.slideMode = !prefs.slideMode; applyVisualPrefs(); savePrefs(); requestAnimationFrame(() => jumpToItem(focusedIdx, false)); });
    $('btnMusic').addEventListener('click', () => { renderMusicModal(); openModal('musicModal'); });
    $('btnNotes').addEventListener('click', () => { $('studySplitPane').classList.toggle('open'); applyVisualPrefs(); });
    $('btnFullscreen').addEventListener('click', () => { document.body.classList.toggle('fullscreen'); document.body.classList.remove('chrome-hidden'); applyVisualPrefs(); });
    $('exitFullBtn').addEventListener('click', () => { document.body.classList.remove('fullscreen'); applyVisualPrefs(); });
    $('btnTheme').addEventListener('click', () => { prefs.themeIdx = (prefs.themeIdx + 1) % THEMES.length; applyVisualPrefs(); savePrefs(); });
    $('btnFontFam').addEventListener('click', () => { prefs.fontSerif = !prefs.fontSerif; applyVisualPrefs(); savePrefs(); });
    $('btnLine').addEventListener('click', () => { prefs.lineIdx = (prefs.lineIdx + 1) % LINE_MODES.length; applyVisualPrefs(); savePrefs(); });

    // Music modal
    $('musicVolSlider').addEventListener('input', (e) => {
      prefs.musicVol = Number(e.target.value);
      $('musicVolPct').textContent = `${prefs.musicVol}%`;
      updateBgmVolume();
      savePrefs();
      if (prefs.musicVol > 0 && !bgmWanted) playBgmTrack(prefs.musicTrackId);
      else if (prefs.musicVol === 0 && bgmWanted) stopBgm();
    });
    $('btnMusicPlayToggle').addEventListener('click', () => {
      if (bgmWanted) stopBgm(); else playBgmTrack(prefs.musicTrackId);
    });

    // Drawer tabs & actions
    $('drawerTab66').addEventListener('click', () => {
      $('drawerTab66').classList.add('active'); $('drawerTabSearch').classList.remove('active');
      $('drawerPane66').style.display = 'block'; $('drawerPaneSearch').style.display = 'none';
    });
    $('drawerTabSearch').addEventListener('click', () => {
      $('drawerTabSearch').classList.add('active'); $('drawerTab66').classList.remove('active');
      $('drawerPaneSearch').style.display = 'block'; $('drawerPane66').style.display = 'none';
    });
    $('btnOT').addEventListener('click', () => { drawerTestament = 'OT'; $('btnOT').classList.add('active'); $('btnNT').classList.remove('active'); renderDrawerBooks(); });
    $('btnNT').addEventListener('click', () => { drawerTestament = 'NT'; $('btnNT').classList.add('active'); $('btnOT').classList.remove('active'); renderDrawerBooks(); });
    $('btnBackBooks').addEventListener('click', () => { $('chapterView').style.display = 'none'; $('bookView').style.display = 'block'; renderDrawerBooks(); });
    $('btnSelectAllCh').addEventListener('click', () => {
      if (drawerActiveBook < 0) return;
      const m = booksMeta[drawerActiveBook];
      for (let ch = 1; ch <= m.ch; ch++) pickedChapters.add(`${drawerActiveBook}:${ch}`);
      openDrawerChapters(drawerActiveBook);
    });
    $('btnPickClear').addEventListener('click', () => {
      pickedChapters.clear();
      if ($('chapterView').style.display !== 'none' && drawerActiveBook >= 0) openDrawerChapters(drawerActiveBook);
      else renderDrawerBooks();
    });
    $('btnPickGo').addEventListener('click', async () => {
      const ranges = buildPickedRanges();
      pickedChapters.clear();
      closeAllModals();
      if (ranges.length === 1 && ranges[0].startCh === ranges[0].endCh) {
        await openBookChapter(ranges[0].bookIdx, ranges[0].startCh, 1);
      } else if (ranges.length > 0) {
        await openCustomRanges(ranges, '선택');
      }
    });
    $('btnRunSearch').addEventListener('click', () => runSearchQuery($('searchInput').value));
    $('searchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearchQuery($('searchInput').value); });
    document.querySelectorAll('.example-chip').forEach((el) => {
      el.addEventListener('click', () => { $('searchInput').value = el.dataset.q; runSearchQuery(el.dataset.q); });
    });

    // Split Notes & Bookmarks
    const editor = $('noteEditor');
    editor.value = localStorage.getItem(NOTES_KEY) || '';
    editor.addEventListener('input', () => { try { localStorage.setItem(NOTES_KEY, editor.value); } catch (_) {} });
    $('tabStudyNotes').addEventListener('click', () => {
      $('tabStudyNotes').classList.add('active'); $('tabStudyBookmarks').classList.remove('active');
      editor.style.display = 'block'; $('bookmarksList').style.display = 'none';
    });
    $('tabStudyBookmarks').addEventListener('click', () => {
      $('tabStudyBookmarks').classList.add('active'); $('tabStudyNotes').classList.remove('active');
      editor.style.display = 'none'; $('bookmarksList').style.display = 'block';
      renderBookmarksList();
    });
    $('btnInsertVerse').addEventListener('click', () => {
      const item = activeStream.items[focusedIdx];
      if (!item || item.type !== 'verse') return;
      const m = booksMeta[item.bookIdx];
      const quote = `\n> **[${m.ko} ${item.chapter}:${item.verse}]** ${item.ko}\n\n`;
      editor.value += quote;
      localStorage.setItem(NOTES_KEY, editor.value);
      showToast('현재 구절을 노트에 추가했습니다.');
    });
    $('btnExportNotes').addEventListener('click', async () => {
      const bmMd = bookmarks.map((b) => `- **${b.ref}**: ${b.text}`).join('\n');
      const md = `# GroundBible 묵상 노트\n\n${editor.value}\n\n## 책갈피\n${bmMd || '(없음)'}\n`;
      if (navigator.share) {
        try { await navigator.share({ title: 'GroundBible 묵상 노트', text: md }); return; } catch (_) {}
      }
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `GroundBible_Note_${new Date().toISOString().slice(0, 10)}.md`;
      a.click();
      showToast('마크다운(.md) 파일로 저장했습니다.');
    });
    $('btnCloseStudy').addEventListener('click', () => { $('studySplitPane').classList.remove('open'); applyVisualPrefs(); });

    // Resizable split drag handle
    const handle = $('splitDragHandle');
    const pane = $('studySplitPane');
    let dragStartY = 0, dragStartH = 0;
    handle.addEventListener('touchstart', (e) => {
      dragStartY = e.touches[0].clientY;
      dragStartH = pane.getBoundingClientRect().height;
    }, { passive: true });
    handle.addEventListener('touchmove', (e) => {
      const dy = dragStartY - e.touches[0].clientY;
      const nh = Math.max(160, Math.min(window.innerHeight * 0.78, dragStartH + dy));
      pane.style.height = `${nh}px`;
    }, { passive: true });
  }

  // --- Boot ---
  async function init() {
    applyVisualPrefs();
    wireUi();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    const resp = await fetch('./data/books_meta.json');
    booksMeta = await resp.json();
    await openBookChapter(prefs.bookIdx || 0, prefs.chapter || 1, prefs.verse || 1);
    renderBookmarksList();
  }

  init();
})();
