// ==========================================
// 1. VARIABLE GLOBAL & STATE
// ==========================================
let konteksSekarang = ""; 
let pilihanUser = {
  genre: null,
  mc: null,
  setting: null,
  conflict: null,
  ending: null
};

// ==========================================
// 2. FUNGSI NAVIGASI DASAR (SUDAH DIGABUNG)
// ==========================================
function showPage(pageId) {
  // Hapus class active dari page lama
  document.querySelector('.page.active')?.classList.remove('active');
  
  // Tambah class active ke page baru
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
  }

  // LOGIKA NAVIGASI KHUSUS
  if (pageId === 'page-2') {
    showHint();
  }

  // CEK APAKAH PAGE INI BUTUH MASKOT MENU (Genre, MC, dll)
  const pageMenu = ['page-5', 'page-genre', 'page-mc', 'page-setting', 'page-conflict', 'page-ending'];
  if (pageMenu.includes(pageId)) {
    updateMascotContext();
  }

  // CEK APAKAH PAGE INI ADALAH PAGE YAKIN
  if (pageId === 'page-6') {
    updateMascotYakin();
  }
}

function startGame() {
  showPage('page-2');
}

function showHint() {
  const hint = document.getElementById('hint');
  if (!hint) return;
  setTimeout(() => { hint.classList.add('show'); }, 3000);
}

// ==========================================
// 3. LOGIKA RANDOM CONTEXT (FASE LOADING)
// ==========================================
document.getElementById('page-2').addEventListener('click', function(e) {
  if (e.target.closest('button')) return;
  goLoadingToRandom();
});

function goLoadingToRandom() {
  const loading = document.getElementById('page-loading');
  const randomPages = ['page-valentine', 'page-sandwich', 'page-halloween'];
  const randomIndex = Math.floor(Math.random() * randomPages.length);
  
  konteksSekarang = randomPages[randomIndex]; 
  const selectedPage = document.getElementById(konteksSekarang);

  loading.classList.add('active');

  setTimeout(() => {
    loading.classList.remove('active');
    selectedPage.classList.add('fade-random', 'active');
    setTimeout(() => { selectedPage.classList.remove('fade-random'); }, 1000);
  }, 3000);
}

const randomPagesList = ['page-valentine', 'page-sandwich', 'page-halloween'];
randomPagesList.forEach(pageId => {
  const page = document.getElementById(pageId);
  if (page) {
    const btn = document.createElement('button');
    btn.className = 'random-next-btn';
    btn.innerHTML = '<img src="assets/btn-next.svg" alt="Next">';
    btn.addEventListener('click', () => showPage('page-5'));
    page.appendChild(btn);
  }
});

// ==========================================
// 4. FUNGSI PILIH OPSI & VALIDASI
// ==========================================
function pilihOpsi(kategori, nilai) {
  pilihanUser[kategori] = nilai;
  checkAllSelected(); 
  showPage('page-5'); 
}

function checkAllSelected() {
  const values = Object.values(pilihanUser);
  const isComplete = values.every(val => val !== null);
  const nextBtn = document.getElementById('main-next-btn');
  if (isComplete && nextBtn) {
    nextBtn.style.display = 'block'; 
  }
}

// ==========================================
// 5. UPDATE MASKOT (MENU VS YAKIN)
// ==========================================

// Fungsi untuk Maskot di Genre, MC, dll
function updateMascotContext() {
  const mascotImages = {
    'page-halloween': 'assets/mascott-halloween.png', 
    'page-valentine': 'assets/mascott-valentine.png',
    'page-sandwich':  'assets/mascott-sandwich.png'
  };
  const path = mascotImages[konteksSekarang];
  const elemen = document.querySelectorAll('.mascot-context');
  elemen.forEach(img => {
    if (path) { img.src = path; img.style.display = 'block'; }
    else { img.style.display = 'none'; }
  });
}

// Fungsi untuk Maskot di Page Yakin (Gambarnya Beda)
function updateMascotYakin() {
  const mascotYakin = {
    'page-halloween': 'assets/yakin-halloween.png', 
    'page-valentine': 'assets/yakin-valentine.png',
    'page-sandwich':  'assets/yakin-sandwich.png'
  };
  const path = mascotYakin[konteksSekarang];
  const elemen = document.querySelectorAll('.mascot-yakin');
  elemen.forEach(img => {
    if (path) { img.src = path; img.style.display = 'block'; }
    else { img.style.display = 'none'; }
  });
}

// ==========================================
// 6. LOGIKA SCORING
// ==========================================
function prosesHitungSkor() {
  showPage('page-hitung-hasil');
  let score = 0;
  const kunciJawaban = {
    'page-halloween': { genre: 'B', mc: 'A', setting: 'D', conflict: 'B', ending: 'C' },
    'page-valentine': { genre: 'A', mc: 'C', setting: 'C', conflict: 'A', ending: 'B' },
    'page-sandwich':  { genre: 'C', mc: 'B', setting: 'A', conflict: 'C', ending: 'D' },
  };

  const targetKunci = kunciJawaban[konteksSekarang];
  if(pilihanUser.genre === targetKunci.genre) score++;
  if(pilihanUser.mc === targetKunci.mc) score++;
  if(pilihanUser.setting === targetKunci.setting) score++;
  if(pilihanUser.conflict === targetKunci.conflict) score++;
  if(pilihanUser.ending === targetKunci.ending) score++;

  setTimeout(() => {
    showPage('page-bintang' + score); 
  }, 3000); 
}