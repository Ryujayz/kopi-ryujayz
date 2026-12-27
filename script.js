/* =========================================================
   Kopi Ryujayz — Script
   ========================================================= */

/* ---------- Fallback gambar (tersedia global sebelum DOM siap) ---------- */
const FALLBACK_SRC = (function () {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">' +
    '<rect width="800" height="600" fill="#EFE6D8"/>' +
    '<rect x="36" y="36" width="728" height="528" rx="28" fill="#FAF6F0" stroke="#C68B59" stroke-width="4" stroke-dasharray="14 10"/>' +
    '<g fill="none" stroke="#6F4528" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" transform="translate(338 150)">' +
    '<path d="M0 40h108v44a44 44 0 0 1-44 44H44A44 44 0 0 1 0 84V40z"/>' +
    '<path d="M108 52h14a22 22 0 0 1 0 44h-14"/><path d="M34 0v20M74 0v20"/></g>' +
    '<text x="400" y="400" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#2C1A12">Kopi Ryujayz</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
})();

function imgFallback(img) {
  if (!img || img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.onerror = null;
  img.src = FALLBACK_SRC;
}
window.imgFallback = imgFallback;

/* ---------- Data produk ---------- */
const PHOTO = (id, w, h) =>
  'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=' + w + '&h=' + h;

const PRODUCTS = [
  { id: 1, nama: 'Es Kopi Susu Ryujayz', kategori: 'Kopi', harga: 18000, deskripsi: 'Espresso, susu segar, dan gula aren pilihan.', favorit: true, foto: PHOTO(32542054, 640, 480), alt: 'Segelas es kopi susu dengan busa susu dan es batu di atas meja kayu' },
  { id: 2, nama: 'Americano (Hot / Ice)', kategori: 'Kopi', harga: 15000, deskripsi: 'Espresso house blend dengan air mineral dingin atau panas.', favorit: false, foto: PHOTO(34932738, 640, 480), alt: 'Es americano dengan lapisan espresso dalam gelas bening' },
  { id: 3, nama: 'Caffè Latte', kategori: 'Kopi', harga: 22000, deskripsi: 'Perpaduan espresso dan steamed milk lembut.', favorit: false, foto: PHOTO(11385490, 640, 480), alt: 'Secangkir caffè latte dengan latte art dilihat dari atas' },
  { id: 4, nama: 'Kopi Tubruk Nusantara', kategori: 'Kopi', harga: 12000, deskripsi: 'Biji robusta lokal giling segar.', favorit: false, foto: PHOTO(20009430, 640, 480), alt: 'Segelas kopi hitam diseduh dikelilingi biji kopi sangrai' },
  { id: 5, nama: 'Matcha Latte', kategori: 'Non-Kopi', harga: 24000, deskripsi: 'Bubuk matcha murni dengan susu creamy.', favorit: true, foto: PHOTO(38345070, 640, 480), alt: 'Matcha latte dingin berwarna hijau segar di atas meja kayu' },
  { id: 6, nama: 'Cokelat Klasik', kategori: 'Non-Kopi', harga: 20000, deskripsi: 'Cokelat pekat disajikan hangat atau dingin.', favorit: false, foto: PHOTO(29906119, 640, 480), alt: 'Segelas cokelat panas pekat dengan marshmallow' },
  { id: 7, nama: 'Lychee Tea', kategori: 'Non-Kopi', harga: 17000, deskripsi: 'Teh melati dingin dengan buah leci utuh.', favorit: false, foto: PHOTO(32002921, 640, 480), alt: 'Teh dingin dengan buah leci dan daun mint dalam gelas kristal' },
  { id: 8, nama: 'Butter Croissant', kategori: 'Makanan & Pastry', harga: 19000, deskripsi: 'Panggang hangat setiap pagi.', favorit: true, foto: PHOTO(6202224, 640, 480), alt: 'Croissant berlapis keemasan yang baru dipanggang di atas piring' },
  { id: 9, nama: 'Roti Bakar Cokelat Keju', kategori: 'Makanan & Pastry', harga: 16000, deskripsi: 'Roti tebal panggang mentega dengan topping melimpah.', favorit: false, foto: PHOTO(24390477, 640, 480), alt: 'Roti bakar tebal dengan saus cokelat dan topping buah' },
  { id: 10, nama: 'Pisang Goreng Gula Aren', kategori: 'Makanan & Pastry', harga: 15000, deskripsi: 'Camilan renyah teman ngopi sore.', favorit: false, foto: PHOTO(35215468, 640, 480), alt: 'Pisang goreng renyah disajikan di atas piring dengan saus' }
];

/* ---------- Helper ---------- */
function formatRupiah(angka) {
  return 'Rp' + String(Math.round(angka)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', function () {
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Safety net gambar ---------- */
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') imgFallback(e.target);
  }, true);
  $$('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) imgFallback(img);
  });

  /* ---------- Render produk + filter ---------- */
  const grid = $('#productGrid');
  const filterBar = $('#filterBar');
  let activeFilter = 'Semua';

  function renderProducts() {
    const list = activeFilter === 'Semua' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.kategori === activeFilter; });
    grid.innerHTML = list.map(function (p, i) {
      const harga = formatRupiah(p.harga);
      return (
        '<article class="product-card" style="animation-delay:' + (i * 45) + 'ms">' +
          '<div class="product-media">' +
            '<img src="' + p.foto + '" alt="' + escapeHtml(p.alt) + '" width="640" height="480" loading="lazy" onerror="imgFallback(this)">' +
            (p.favorit ? '<span class="badge-fav">Favorit</span>' : '') +
          '</div>' +
          '<div class="product-body">' +
            '<h3>' + escapeHtml(p.nama) + '</h3>' +
            '<p class="product-desc">' + escapeHtml(p.deskripsi) + '</p>' +
            '<div class="product-footer">' +
              '<span class="price">' + harga + '</span>' +
              '<button type="button" class="btn btn-primary order-btn" data-id="' + p.id + '" aria-label="Pesan menu ' + escapeHtml(p.nama) + '">Pesan Menu</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  filterBar.addEventListener('click', function (e) {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;
    activeFilter = tab.dataset.filter;
    $$('.filter-tab', filterBar).forEach(function (t) {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderProducts();
  });

  /* ---------- Form kontak ---------- */
  const form = $('#contactForm');
  const namaInput = $('#nama');
  const pesanInput = $('#pesan');
  const namaError = $('#namaError');
  const pesanError = $('#pesanError');
  const successBox = $('#successBox');

  function setError(input, errEl, msg) {
    errEl.textContent = msg;
    input.classList.toggle('invalid', !!msg);
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }

  [[namaInput, namaError], [pesanInput, pesanError]].forEach(function (pair) {
    pair[0].addEventListener('input', function () { setError(pair[0], pair[1], ''); });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const nama = namaInput.value.trim();
    const pesan = pesanInput.value.trim();
    let valid = true;

    setError(namaInput, namaError, nama ? '' : 'Mohon isi nama Anda terlebih dahulu.');
    setError(pesanInput, pesanError, pesan ? '' : 'Mohon isi menu yang diminati atau pesan Anda.');
    if (!nama) { valid = false; namaInput.focus(); }
    else if (!pesan) { valid = false; pesanInput.focus(); }
    if (!valid) { successBox.hidden = true; return; }

    successBox.innerHTML =
      '<strong>Terima kasih, ' + escapeHtml(nama) + '! ☕</strong>' +
      '<p class="success-sub">Pesan kamu sudah berhasil kami catat:</p>' +
      '<blockquote class="success-quote">“' + escapeHtml(pesan) + '”</blockquote>' +
      '<p class="success-foot">Sampai jumpa di Kopi Ryujayz — kami buka setiap hari pukul 09.00–22.00 WIB.</p>';
    successBox.hidden = false;
    form.reset();
  });

  /* Tombol Pesan Menu */
  grid.addEventListener('click', function (e) {
    const btn = e.target.closest('.order-btn');
    if (!btn) return;
    const produk = PRODUCTS.find(function (p) { return p.id === Number(btn.dataset.id); });
    if (!produk) return;
    pesanInput.value = 'Halo Kopi Ryujayz, saya ingin memesan ' + produk.nama + ' (' + formatRupiah(produk.harga) + ').';
    setError(pesanInput, pesanError, '');
    successBox.hidden = true;
    $('#kontak').scrollIntoView({ behavior: 'smooth', block: 'start' });
    pesanInput.focus({ preventScroll: true });
    const len = pesanInput.value.length;
    try { pesanInput.setSelectionRange(len, len); } catch (err) { /* abaikan */ }
  });

  /* ---------- Hamburger menu ---------- */
  const hamburger = $('#hamburger');
  const mainNav = $('#mainNav');

  function setMenu(open) {
    mainNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  }
  hamburger.addEventListener('click', function () { setMenu(!mainNav.classList.contains('open')); });
  $$('.nav-link', mainNav).forEach(function (l) { l.addEventListener('click', function () { setMenu(false); }); });
  $('.nav-actions .btn').addEventListener('click', function () { setMenu(false); });
  document.addEventListener('click', function (e) {
    if (mainNav.classList.contains('open') && !e.target.closest('#siteHeader')) setMenu(false);
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 768) setMenu(false); });

  /* ---------- Indikator navigasi aktif saat scroll ---------- */
  const sectionIds = ['home', 'tentang', 'produk', 'galeri', 'lokasi', 'kontak'];
  const navLinks = $$('.nav-link');
  let ticking = false;

  function updateActive() {
    const offset = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 68) + 80;
    let current = sectionIds[0];
    sectionIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) current = id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'kontak';
    navLinks.forEach(function (l) {
      const on = l.dataset.section === current;
      l.classList.toggle('active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateActive); }
  }, { passive: true });
  window.addEventListener('resize', updateActive);

  /* ---------- Lightbox galeri ---------- */
  const items = $$('.gallery-item');
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCaption = $('#lbCaption');
  const lbStage = $('#lbStage');
  let lbIndex = 0;
  let lastFocus = null;

  lbImg.addEventListener('error', function () { imgFallback(lbImg); });

  function showImage(i) {
    lbIndex = (i + items.length) % items.length;
    const item = items[lbIndex];
    const thumb = $('img', item);
    lbImg.dataset.fallbackApplied = '0';
    lbImg.src = item.dataset.full;
    lbImg.alt = thumb ? thumb.alt : item.dataset.caption;
    lbCaption.textContent = item.dataset.caption;
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    showImage(i);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  const isOpen = function () { return lightbox.classList.contains('open'); };

  items.forEach(function (item, i) { item.addEventListener('click', function () { openLightbox(i); }); });
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', function () { showImage(lbIndex - 1); });
  $('#lbNext').addEventListener('click', function () { showImage(lbIndex + 1); });
  lbStage.addEventListener('click', function (e) {
    if (e.target === lbStage) closeLightbox();
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showImage(lbIndex - 1);
    else if (e.key === 'ArrowRight') showImage(lbIndex + 1);
  });

  /* ---------- Init ---------- */
  renderProducts();
  updateActive();
});
