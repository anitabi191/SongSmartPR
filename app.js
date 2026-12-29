(() => {
  'use strict';

  const STORAGE_KEY = 'roblox_hub_maps_v1';
  const PROFILE_KEY = 'roblox_hub_profile_v1';
  const LIKES_KEY = 'roblox_hub_liked_ids_v1';

  const GENRES = ['ทั้งหมด', 'Obby', 'Simulator', 'Tycoon', 'Horror', 'Fighting', 'RPG', 'Roleplay', 'Minigame'];

  const PALETTES = {
    Obby: ['#0ea5e9', '#6366f1'],
    Simulator: ['#10b981', '#0ea5e9'],
    Tycoon: ['#f59e0b', '#ef4444'],
    Horror: ['#4c1d95', '#be123c'],
    Fighting: ['#ef4444', '#f97316'],
    RPG: ['#8b5cf6', '#ec4899'],
    Roleplay: ['#06b6d4', '#10b981'],
    Minigame: ['#eab308', '#22c55e']
  };

  function makeCoverDataUrl(title, genre) {
    const [c1, c2] = PALETTES[genre] || ['#3b82f6', '#00b06f'];
    const safeTitle = String(title || 'ROBLOX MAP')
      .slice(0, 22)
      .replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const safeGenre = String(genre || 'GAME').toUpperCase();

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g)"/>
        <g opacity="0.16" fill="#fff">
          <rect x="-40" y="60" width="220" height="220" rx="28" transform="rotate(-14 70 170)"/>
          <rect x="610" y="190" width="240" height="240" rx="34" transform="rotate(18 730 310)"/>
          <circle cx="640" cy="90" r="68"/>
        </g>
        <rect x="44" y="42" width="132" height="36" rx="18" fill="rgba(0,0,0,0.34)"/>
        <text x="110" y="66" fill="#fff" font-family="sans-serif" font-weight="700" font-size="16" text-anchor="middle">${safeGenre}</text>
        <text x="44" y="345" fill="#fff" font-family="sans-serif" font-weight="800" font-size="52">${safeTitle}</text>
        <text x="46" y="388" fill="rgba(255,255,255,0.85)" font-family="sans-serif" font-weight="600" font-size="22">ROBLOX EXPERIENCE SHOWCASE</text>
      </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  const DEFAULT_PROFILE = {
    siteName: 'ROBLOX HUB',
    heroTitle: 'รวมแมพ Roblox น่าเล่นของฉัน',
    heroSubtitle: 'อัปโหลดรูปหน้าปก ใส่ลิงก์เข้าเล่น และเขียนรายละเอียดแมพที่คุณสร้างหรืออยากแนะนำ ข้อมูลทั้งหมดจะบันทึกอัตโนมัติในเบราว์เซอร์ของคุณ'
  };

  const DEFAULT_MAPS = [
    {
      id: 'sample-obby',
      title: 'Sky Tower Obby',
      creator: '@BuilderTH',
      genre: 'Obby',
      url: 'https://www.roblox.com/discover/',
      desc: 'แมพกระโดดหอคอยลอยฟ้า 50 ด่าน มีระบบ Checkpoint อัตโนมัติ พร้อมสกินรองเท้าเรืองแสงและจับเวลาแข่งขันกับเพื่อน!',
      badge: 'แนะนำ',
      code: 'SKY50',
      players: 1240,
      likes: 8420,
      image: '',
      featured: true,
      createdAt: Date.now() - 1000 * 60 * 60 * 2
    },
    {
      id: 'sample-sim',
      title: 'Pet Crystal Simulator',
      creator: '@CrystalStudio',
      genre: 'Simulator',
      url: 'https://www.roblox.com/discover/',
      desc: 'ขุดคริสตัลหายาก ฟักไข่สัตว์เลี้ยงระดับ Mythic และปลดล็อกเกาะใหม่ 6 โซน พร้อมระบบเทรดกับผู้เล่นอื่น',
      badge: 'ยอดนิยม',
      code: 'PET2026',
      players: 3560,
      likes: 15210,
      image: '',
      featured: false,
      createdAt: Date.now() - 1000 * 60 * 60 * 24
    },
    {
      id: 'sample-tycoon',
      title: 'Neon City Tycoon',
      creator: '@DevRoom',
      genre: 'Tycoon',
      url: 'https://www.roblox.com/discover/',
      desc: 'สร้างเมืองนีออนในอนาคตของคุณเอง อัปเกรดโรงงานพลังงาน รถยนต์ลอยฟ้า และท้าดวลบอสกลางเมืองทุก 15 นาที',
      badge: 'อัปเดต',
      code: 'NEONUP',
      players: 890,
      likes: 4310,
      image: '',
      featured: false,
      createdAt: Date.now() - 1000 * 60 * 60 * 48
    },
    {
      id: 'sample-horror',
      title: 'Midnight School Doors',
      creator: '@ShadowTH',
      genre: 'Horror',
      url: 'https://www.roblox.com/discover/',
      desc: 'เอาชีวิตรอดในโรงเรียนร้างยามเที่ยงคืนกับเพื่อนสูงสุด 4 คน ไขปริศนาหากุญแจเปิดทางออกก่อนเงามืดจะตามทัน',
      badge: 'ใหม่',
      code: '',
      players: 615,
      likes: 2890,
      image: '',
      featured: false,
      createdAt: Date.now() - 1000 * 60 * 60 * 72
    }
  ];

  // --- DOM ---
  const el = {
    siteTitleHeader: document.getElementById('siteTitleHeader'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    footerCopy: document.getElementById('footerCopy'),
    statTotalMaps: document.getElementById('statTotalMaps'),
    statGenres: document.getElementById('statGenres'),
    statLikes: document.getElementById('statLikes'),
    statUpdated: document.getElementById('statUpdated'),
    featuredSection: document.getElementById('featuredSection'),
    featuredCard: document.getElementById('featuredCard'),
    searchInput: document.getElementById('searchInput'),
    genreFilters: document.getElementById('genreFilters'),
    sortSelect: document.getElementById('sortSelect'),
    resultCount: document.getElementById('resultCount'),
    mapGrid: document.getElementById('mapGrid'),
    emptyState: document.getElementById('emptyState'),
    addMapBtn: document.getElementById('addMapBtn'),
    heroAddBtn: document.getElementById('heroAddBtn'),
    emptyAddBtn: document.getElementById('emptyAddBtn'),
    editProfileBtn: document.getElementById('editProfileBtn'),
    exportBtn: document.getElementById('exportBtn'),
    importInput: document.getElementById('importInput'),
    // Detail modal
    detailModal: document.getElementById('detailModal'),
    detailImg: document.getElementById('detailImg'),
    detailBadge: document.getElementById('detailBadge'),
    detailGenre: document.getElementById('detailGenre'),
    detailTitle: document.getElementById('detailTitle'),
    detailCreator: document.getElementById('detailCreator'),
    detailDesc: document.getElementById('detailDesc'),
    detailPlayers: document.getElementById('detailPlayers'),
    detailRating: document.getElementById('detailRating'),
    detailCode: document.getElementById('detailCode'),
    detailPlayLink: document.getElementById('detailPlayLink'),
    detailLikeBtn: document.getElementById('detailLikeBtn'),
    detailLikeCount: document.getElementById('detailLikeCount'),
    detailCopyBtn: document.getElementById('detailCopyBtn'),
    detailEditBtn: document.getElementById('detailEditBtn'),
    detailDeleteBtn: document.getElementById('detailDeleteBtn'),
    // Form modal
    formModal: document.getElementById('formModal'),
    formTitle: document.getElementById('formTitle'),
    mapForm: document.getElementById('mapForm'),
    mapId: document.getElementById('mapId'),
    fTitle: document.getElementById('fTitle'),
    fCreator: document.getElementById('fCreator'),
    fGenre: document.getElementById('fGenre'),
    fUrl: document.getElementById('fUrl'),
    fDesc: document.getElementById('fDesc'),
    fBadge: document.getElementById('fBadge'),
    fCode: document.getElementById('fCode'),
    fPlayers: document.getElementById('fPlayers'),
    fLikes: document.getElementById('fLikes'),
    fImageUrl: document.getElementById('fImageUrl'),
    fImageFile: document.getElementById('fImageFile'),
    imagePreviewWrap: document.getElementById('imagePreviewWrap'),
    imagePreview: document.getElementById('imagePreview'),
    clearImageBtn: document.getElementById('clearImageBtn'),
    fFeatured: document.getElementById('fFeatured'),
    // Profile modal
    profileModal: document.getElementById('profileModal'),
    profileForm: document.getElementById('profileForm'),
    pSiteName: document.getElementById('pSiteName'),
    pHeroTitle: document.getElementById('pHeroTitle'),
    pHeroSub: document.getElementById('pHeroSub'),
    resetDemoBtn: document.getElementById('resetDemoBtn'),
    toast: document.getElementById('toast')
  };

  // --- State ---
  let maps = loadJson(STORAGE_KEY, DEFAULT_MAPS);
  let profile = loadJson(PROFILE_KEY, DEFAULT_PROFILE);
  let likedIds = new Set(loadJson(LIKES_KEY, []));
  let activeGenre = 'ทั้งหมด';
  let currentDetailId = null;
  let uploadedImageData = '';
  let toastTimer = null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      localStorage.setItem(LIKES_KEY, JSON.stringify([...likedIds]));
    } catch {
      showToast('พื้นที่จัดเก็บเบราว์เซอร์เต็ม ลองลดขนาดรูปภาพ');
    }
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2400);
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"]/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
    }[c]));
  }

  function badgeClass(badge) {
    if (badge === 'ยอดนิยม') return 'badge-hot';
    if (badge === 'ใหม่') return 'badge-new';
    if (badge === 'อัปเดต') return 'badge-update';
    return '';
  }

  function getCover(map) {
    return map.image && map.image.trim() ? map.image.trim() : makeCoverDataUrl(map.title, map.genre);
  }

  function formatNum(n) {
    const v = Number(n) || 0;
    if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
    if (v >= 1000) return `${(v / 1000).toFixed(1)}K`;
    return String(v);
  }

  function applyProfile() {
    el.siteTitleHeader.textContent = profile.siteName;
    el.heroTitle.textContent = profile.heroTitle;
    el.heroSubtitle.textContent = profile.heroSubtitle;
    el.footerCopy.textContent = `${profile.siteName} — เว็บไซต์แนะนำแมพและโชว์เคสเกม Roblox`;
    document.title = `${profile.siteName} — เว็บแนะนำแมพ & โชว์เคสเกม`;
  }

  function renderStats() {
    el.statTotalMaps.textContent = String(maps.length);
    el.statGenres.textContent = String(new Set(maps.map((m) => m.genre)).size);
    el.statLikes.textContent = formatNum(maps.reduce((s, m) => s + (Number(m.likes) || 0), 0));
    el.statUpdated.textContent = new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  }

  function renderGenrePills() {
    el.genreFilters.innerHTML = GENRES.map((g) => `
      <button type="button" class="pill ${g === activeGenre ? 'active' : ''}" data-genre="${g}">
        ${g}
      </button>
    `).join('');

    el.genreFilters.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGenre = btn.dataset.genre;
        renderGenrePills();
        renderMaps();
      });
    });
  }

  function renderFeatured() {
    const feat = maps.find((m) => m.featured) || null;
    if (!feat) {
      el.featuredSection.classList.add('hidden');
      return;
    }
    el.featuredSection.classList.remove('hidden');
    el.featuredCard.innerHTML = `
      <div class="featured-media">
        <img src="${esc(getCover(feat))}" alt="${esc(feat.title)}" />
        ${feat.badge ? `<span class="card-badge ${badgeClass(feat.badge)}">${esc(feat.badge)}</span>` : ''}
      </div>
      <div class="featured-info">
        <span class="genre-tag" style="align-self:flex-start;">${esc(feat.genre)}</span>
        <h3>${esc(feat.title)}</h3>
        <p>${esc(feat.desc)}</p>
        <div class="card-stats" style="color:var(--muted);font-size:0.9rem;">
          <span>👤 ${esc(feat.creator)}</span>
          <span>🟢 ${formatNum(feat.players)}</span>
          <span>♥ ${formatNum(feat.likes)}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
          <a class="btn btn-play" href="${esc(feat.url)}" target="_blank" rel="noopener noreferrer" data-stop="true">▶ เข้าเล่นบน Roblox</a>
          <button class="btn btn-ghost" type="button">ดูรายละเอียด</button>
        </div>
      </div>
    `;
    el.featuredCard.onclick = (e) => {
      if (e.target.closest('[data-stop="true"]')) return;
      openDetail(feat.id);
    };
  }

  function getFilteredMaps() {
    const q = el.searchInput.value.trim().toLowerCase();
    const list = maps.filter((m) => {
      const okGenre = activeGenre === 'ทั้งหมด' || m.genre === activeGenre;
      const okQuery = !q ||
        m.title.toLowerCase().includes(q) ||
        m.creator.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.desc.toLowerCase().includes(q);
      return okGenre && okQuery;
    });

    const sort = el.sortSelect.value;
    if (sort === 'likes') list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    else if (sort === 'players') list.sort((a, b) => (b.players || 0) - (a.players || 0));
    else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
    else list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    return list;
  }

  function renderMaps() {
    const list = getFilteredMaps();
    el.resultCount.textContent = `แสดง ${list.length} แมพ`;

    if (!list.length) {
      el.mapGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      return;
    }

    el.emptyState.classList.add('hidden');
    el.mapGrid.innerHTML = list.map((m) => `
      <article class="map-card" data-id="${esc(m.id)}">
        <div class="card-thumb">
          <img src="${esc(getCover(m))}" alt="${esc(m.title)}" loading="lazy" />
          ${m.badge ? `<span class="card-badge ${badgeClass(m.badge)}">${esc(m.badge)}</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${esc(m.title)}</h3>
            <span class="genre-tag">${esc(m.genre)}</span>
          </div>
          <div class="card-creator">โดย ${esc(m.creator)}</div>
          <p class="card-desc">${esc(m.desc)}</p>
          <div class="card-footer">
            <div class="card-stats">
              <span title="ผู้เล่นออนไลน์">🟢 ${formatNum(m.players)}</span>
              <span title="ยอดถูกใจ">♥ ${formatNum(m.likes)}</span>
            </div>
            <a class="card-play-mini" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer" data-stop="true">▶ เล่น</a>
          </div>
        </div>
      </article>
    `).join('');

    el.mapGrid.querySelectorAll('.map-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop="true"]')) return;
        openDetail(card.dataset.id);
      });
    });
  }

  function renderAll() {
    applyProfile();
    renderStats();
    renderFeatured();
    renderGenrePills();
    renderMaps();
  }

  // --- Modals ---
  function openModal(node) {
    node.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const node = document.getElementById(id);
    if (node) node.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('detailModal');
      closeModal('formModal');
      closeModal('profileModal');
    }
  });

  // --- Detail Modal ---
  function openDetail(id) {
    const m = maps.find((item) => item.id === id);
    if (!m) return;
    currentDetailId = id;
    el.detailImg.src = getCover(m);
    el.detailTitle.textContent = m.title;
    el.detailGenre.textContent = m.genre;
    el.detailCreator.textContent = m.creator;
    el.detailDesc.textContent = m.desc;
    el.detailPlayers.textContent = `${formatNum(m.players)} คน`;
    el.detailRating.textContent = m.likes > 0 ? 'แนะนำ' : 'ใหม่';
    el.detailCode.textContent = m.code || '-';
    el.detailPlayLink.href = m.url;
    el.detailLikeCount.textContent = formatNum(m.likes);
    el.detailLikeBtn.classList.toggle('liked', likedIds.has(m.id));

    if (m.badge) {
      el.detailBadge.textContent = m.badge;
      el.detailBadge.className = `card-badge ${badgeClass(m.badge)}`;
    } else {
      el.detailBadge.className = 'card-badge hidden';
    }

    openModal(el.detailModal);
  }

  el.detailLikeBtn.addEventListener('click', () => {
    const m = maps.find((item) => item.id === currentDetailId);
    if (!m) return;
    if (likedIds.has(m.id)) {
      likedIds.delete(m.id);
      m.likes = Math.max(0, (Number(m.likes) || 0) - 1);
    } else {
      likedIds.add(m.id);
      m.likes = (Number(m.likes) || 0) + 1;
    }
    el.detailLikeCount.textContent = formatNum(m.likes);
    el.detailLikeBtn.classList.toggle('liked', likedIds.has(m.id));
    saveState();
    renderAll();
  });

  el.detailCopyBtn.addEventListener('click', async () => {
    const m = maps.find((item) => item.id === currentDetailId);
    if (!m) return;
    try {
      await navigator.clipboard.writeText(m.url);
      showToast('คัดลอกลิงก์แมพแล้ว');
    } catch {
      showToast('ไม่สามารถคัดลอกอัตโนมัติได้');
    }
  });

  el.detailEditBtn.addEventListener('click', () => {
    const id = currentDetailId;
    closeModal('detailModal');
    openFormModal(id);
  });

  el.detailDeleteBtn.addEventListener('click', () => {
    const m = maps.find((item) => item.id === currentDetailId);
    if (!m) return;
    if (!confirm(`ต้องการลบแมพ "${m.title}" ออกจากรายการใช่ไหม?`)) return;
    maps = maps.filter((item) => item.id !== m.id);
    likedIds.delete(m.id);
    saveState();
    closeModal('detailModal');
    renderAll();
    showToast('ลบแมพเรียบร้อยแล้ว');
  });

  // --- Form Modal ---
  function updatePreview(src) {
    if (src) {
      el.imagePreview.src = src;
      el.imagePreviewWrap.classList.remove('hidden');
    } else {
      el.imagePreview.src = '';
      el.imagePreviewWrap.classList.add('hidden');
    }
  }

  function openFormModal(editId = null) {
    el.mapForm.reset();
    uploadedImageData = '';
    el.fImageFile.value = '';

    if (editId) {
      const m = maps.find((item) => item.id === editId);
      if (!m) return;
      el.formTitle.textContent = 'แก้ไขข้อมูลแมพ';
      el.mapId.value = m.id;
      el.fTitle.value = m.title;
      el.fCreator.value = m.creator;
      el.fGenre.value = m.genre;
      el.fUrl.value = m.url;
      el.fDesc.value = m.desc;
      el.fBadge.value = m.badge || '';
      el.fCode.value = m.code || '';
      el.fPlayers.value = m.players || 0;
      el.fLikes.value = m.likes || 0;
      el.fFeatured.checked = !!m.featured;
      if (m.image && m.image.startsWith('data:')) {
        uploadedImageData = m.image;
        el.fImageUrl.value = '';
        updatePreview(m.image);
      } else {
        el.fImageUrl.value = m.image || '';
        updatePreview(m.image || '');
      }
    } else {
      el.formTitle.textContent = 'เพิ่มแมพ Roblox ใหม่';
      el.mapId.value = '';
      updatePreview('');
    }
    openModal(el.formModal);
  }

  el.fImageFile.addEventListener('change', () => {
    const file = el.fImageFile.files?.[0];
    if (!file) return;
    if (file.size > 1.8 * 1024 * 1024) {
      showToast('แนะนำให้ใช้รูปขนาดไม่เกิน 1.8MB เพื่อให้บันทึกได้ลื่นไหล');
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedImageData = String(reader.result || '');
      el.fImageUrl.value = '';
      updatePreview(uploadedImageData);
    };
    reader.readAsDataURL(file);
  });

  el.fImageUrl.addEventListener('input', () => {
    const v = el.fImageUrl.value.trim();
    if (v) uploadedImageData = '';
    updatePreview(v);
  });

  el.clearImageBtn.addEventListener('click', () => {
    uploadedImageData = '';
    el.fImageUrl.value = '';
    el.fImageFile.value = '';
    updatePreview('');
  });

  el.mapForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = el.mapId.value.trim();
    const featured = el.fFeatured.checked;

    const entry = {
      id: id || `map-${Date.now()}`,
      title: el.fTitle.value.trim(),
      creator: el.fCreator.value.trim(),
      genre: el.fGenre.value,
      url: el.fUrl.value.trim(),
      desc: el.fDesc.value.trim(),
      badge: el.fBadge.value,
      code: el.fCode.value.trim(),
      players: Math.max(0, Number(el.fPlayers.value) || 0),
      likes: Math.max(0, Number(el.fLikes.value) || 0),
      image: uploadedImageData || el.fImageUrl.value.trim(),
      featured,
      createdAt: id ? (maps.find((m) => m.id === id)?.createdAt || Date.now()) : Date.now()
    };

    if (featured) {
      maps.forEach((m) => { m.featured = false; });
    }

    if (id) {
      const idx = maps.findIndex((m) => m.id === id);
      if (idx !== -1) maps[idx] = entry;
      showToast('อัปเดตข้อมูลแมพเรียบร้อย');
    } else {
      maps.unshift(entry);
      showToast('เพิ่มแมพใหม่เรียบร้อย');
    }

    saveState();
    closeModal('formModal');
    renderAll();
  });

  // --- Profile Modal ---
  el.editProfileBtn.addEventListener('click', () => {
    el.pSiteName.value = profile.siteName;
    el.pHeroTitle.value = profile.heroTitle;
    el.pHeroSub.value = profile.heroSubtitle;
    openModal(el.profileModal);
  });

  el.profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    profile = {
      siteName: el.pSiteName.value.trim() || DEFAULT_PROFILE.siteName,
      heroTitle: el.pHeroTitle.value.trim() || DEFAULT_PROFILE.heroTitle,
      heroSubtitle: el.pHeroSub.value.trim() || DEFAULT_PROFILE.heroSubtitle
    };
    saveState();
    closeModal('profileModal');
    applyProfile();
    showToast('บันทึกการตั้งค่าเว็บแล้ว');
  });

  el.resetDemoBtn.addEventListener('click', () => {
    if (!confirm('รีเซ็ตข้อมูลกลับเป็นแมพตัวอย่างเริ่มต้นทั้งหมดใช่ไหม?')) return;
    maps = structuredClone(DEFAULT_MAPS);
    profile = structuredClone(DEFAULT_PROFILE);
    likedIds = new Set();
    saveState();
    closeModal('profileModal');
    renderAll();
    showToast('รีเซ็ตข้อมูลตัวอย่างแล้ว');
  });

  // --- Export / Import JSON ---
  el.exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ profile, maps }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'roblox-hub-backup.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('ส่งออกไฟล์สำรองข้อมูลแล้ว');
  });

  el.importInput.addEventListener('change', () => {
    const file = el.importInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.maps)) {
          maps = data.maps;
          if (data.profile) profile = { ...DEFAULT_PROFILE, ...data.profile };
          saveState();
          renderAll();
          showToast('นำเข้าข้อมูลเรียบร้อย');
        } else {
          showToast('รูปแบบไฟล์ JSON ไม่ถูกต้อง');
        }
      } catch {
        showToast('อ่านไฟล์ JSON ไม่สำเร็จ');
      }
    };
    reader.readAsText(file);
    el.importInput.value = '';
  });

  // --- Events ---
  el.addMapBtn.addEventListener('click', () => openFormModal());
  el.heroAddBtn.addEventListener('click', () => openFormModal());
  el.emptyAddBtn.addEventListener('click', () => openFormModal());
  el.searchInput.addEventListener('input', renderMaps);
  el.sortSelect.addEventListener('change', renderMaps);

  // Init
  renderAll();
})();
