export type Lang = 'id' | 'en';
export type ProjectCategory = 'all' | 'ai-data' | 'networking' | 'web' | 'iot';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  tools: string[];
  bullets: string[];
}

export interface ProjectMedia {
  src: string;
  alt: string;
  label: string;
  frameMode: 'dark-contain' | 'light-contain' | 'cream-contain' | 'photo';
}

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  period: string;
  role: string;
  title: string;
  shortTitle: string;
  metric: string;
  summary: string;
  context: string;
  highlights: string[];
  honestNote?: string;
  stack: string[];
  media: ProjectMedia[];
  repoUrl?: string;
  repoLabel?: string;
}

export interface CapabilityDomain {
  code: string;
  title: string;
  level: string;
  description: string;
  items: string[];
}

export interface CredentialItem {
  id: string;
  year: string;
  category: string;
  title: string;
  issuer: string;
  detail: string;
  links: { label: string; url: string }[];
}

export interface PortfolioCopy {
  metaTitle: string;
  skipToContent: string;
  systemBar: {
    location: string;
    status: string;
    cmdHint: string;
  };
  nav: {
    home: string;
    experience: string;
    projects: string;
    capabilities: string;
    credentials: string;
    contact: string;
    downloadCv: string;
    menuOpen: string;
    menuClose: string;
    themeDark: string;
    themeLight: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineAccent: string;
    headlineLine2: string;
    bio: string;
    ctaCv: string;
    ctaProjects: string;
    ctaPalette: string;
    portraitCaptionTitle: string;
    portraitCaptionSub: string;
    metrics: { label: string; value: string; note: string }[];
  };
  experience: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    tabWork: string;
    tabLeadership: string;
    workItems: ExperienceItem[];
    leadershipItems: ExperienceItem[];
  };
  projects: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    filters: { id: ProjectCategory; label: string }[];
    inspectCta: string;
    previewLabel: string;
    drawerRole: string;
    drawerContext: string;
    drawerHighlights: string;
    drawerStack: string;
    drawerHonestScope: string;
    drawerClose: string;
    items: ProjectItem[];
  };
  capabilities: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    languagesLabel: string;
    languagesValue: string;
    domains: CapabilityDomain[];
  };
  credentials: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    driveLabel: string;
    items: CredentialItem[];
  };
  contact: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    availabilityNote: string;
    copyBtn: string;
    copiedEmail: string;
    copiedMessage: string;
    copyFailed: string;
    whatsappLabel: string;
    formTitle: string;
    formHelp: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    feedbackText: string;
    copyMessageBtn: string;
    whatsappFallbackBtn: string;
  };
  palette: {
    placeholder: string;
    empty: string;
    groupNav: string;
    groupProjects: string;
    groupActions: string;
    actionToggleTheme: string;
    actionSwitchLang: string;
    actionCopyEmail: string;
    actionDownloadCvId: string;
    actionDownloadCvEn: string;
    closeHint: string;
  };
  footer: {
    copyright: string;
    colophon: string;
    backToTop: string;
  };
}

export const STATIC_LINKS = {
  email: 'ma9552905@gmail.com',
  phoneDisplay: '+62 812-8599-7396',
  whatsappUrl: 'https://wa.me/6281285997396',
  linkedinUrl: 'https://www.linkedin.com/in/muhammadamirsyarifuddin/',
  githubUrl: 'https://github.com/El-Syarief',
  driveFolderUrl: 'https://drive.google.com/drive/folders/1hZIPcOw9kBIDKaBugrrt15URQZ8dvWEq?usp=sharing',
  cvIdPath: 'Assets/Muhammad-Amir-Syarifuddin-CV-ID.pdf',
  cvEnPath: 'Assets/Muhammad-Amir-Syarifuddin-CV-EN.pdf',
};

export const PORTFOLIO_DATA: Record<Lang, PortfolioCopy> = {
  id: {
    metaTitle: 'Muhammad Amir Syarifuddin - Infrastruktur TI, Integrasi Sistem & AI Workflow',
    skipToContent: 'Langsung ke konten utama',
    systemBar: {
      location: 'BEKASI, ID',
      status: 'TERBUKA UNTUK MAGANG & PERAN JUNIOR',
      cmdHint: 'Perintah Cepat',
    },
    nav: {
      home: 'Beranda',
      experience: 'Pengalaman',
      projects: 'Arsip Proyek',
      capabilities: 'Keahlian',
      credentials: 'Sertifikasi',
      contact: 'Kontak',
      downloadCv: 'Unduh CV',
      menuOpen: 'Buka menu navigasi',
      menuClose: 'Tutup menu navigasi',
      themeDark: 'Ubah ke mode gelap',
      themeLight: 'Ubah ke mode terang',
    },
    hero: {
      eyebrow: 'S1 TEKNOLOGI INFORMASI · SEMESTER 7 · UNIVERSITAS BINA SARANA INFORMATIKA',
      headlineLine1: 'Membangun sistem jaringan,',
      headlineAccent: 'integrasi backend,',
      headlineLine2: 'dan tata kelola kerja.',
      bio: 'Saya Muhammad Amir Syarifuddin. Mahasiswa S1 Teknologi Informasi (IPK 4.00/4.00, 127 SKS) dengan pengalaman magang IT Infrastructure di United Tractors School, sertifikasi MikroTik MTCNA, serta pengembangan alur kerja AI Agent berbasis Python dan Langflow. Di luar proyek teknis, saya pernah memimpin divisi PSDM HMTI dan mengelola administrasi organisasi.',
      ctaCv: 'Unduh CV (ID - PDF)',
      ctaProjects: 'Lihat Arsip Proyek',
      ctaPalette: 'Buka Indeks (Ctrl+K)',
      portraitCaptionTitle: 'Muhammad Amir Syarifuddin',
      portraitCaptionSub: 'Bekasi, Jawa Barat · Est. Lulus Agu 2027',
      metrics: [
        { label: 'REKAM AKADEMIK', value: '4.00 / 4.00', note: '127 SKS · 42 Mata Kuliah Nilai A' },
        { label: 'MAGANG UT SCHOOL', value: '91,25 / 100', note: 'IT Infrastructure · 6 API & SSO JWT' },
        { label: 'CAPSTONE IBM & HACKTIV8', value: '94,15 / 100', note: 'AI Agent Profit Leak & Telegram Bot' },
        { label: 'JARINGAN & HMTI', value: 'MTCNA + 60+', note: 'Sertifikasi MikroTik · Peserta Workshop' },
      ],
    },
    experience: {
      index: '01',
      eyebrow: 'REKAM PENGALAMAN',
      title: 'Pengalaman Kerja & Organisasi',
      intro: 'Pengalaman langsung menangani integrasi sistem internal perusahaan, operasional toko, kepemimpinan divisi PSDM, hingga administrasi sekretariat.',
      tabWork: 'Pengalaman Kerja & Magang (02)',
      tabLeadership: 'Organisasi & Kepemimpinan (03)',
      workItems: [
        {
          id: 'ut-school',
          role: 'IT Infrastructure Intern (Magang)',
          organization: 'United Tractors School (Yayasan Karya Bakti United Tractors)',
          location: 'Jakarta',
          period: 'Agustus 2026 - Oktober 2026',
          badge: 'PKL · 3 BULAN · SKOR 91,25',
          tools: ['PHP', 'MySQL', 'REST API', 'Webhook', 'SSO RS256 JWT', 'RBAC', 'Cron Job', 'OpenAPI 3.0', 'ERP & Payment API'],
          bullets: [
            'Membangun integrasi sekitar 6 endpoint REST API dan outgoing webhook antar 2 sistem internal untuk sinkronisasi otomatis data proyek, invoice, dan dokumen pertanggungjawaban, dilengkapi background cron job (auto-retry), token SHA-256, serta migrasi basis data.',
            'Mengimplementasikan autentikasi Single Sign-On (SSO) berbasis RS256 (RSA-SHA256) JWT beserta Role-Based Access Control (RBAC) dan pengamanan kunci kredensial untuk menyatukan akses lintas aplikasi.',
            'Menormalisasi struktur basis data modul e-learning serta menyelesaikan alur pendaftaran hingga akses materi daring publik, termasuk penyesuaian integrasi payment gateway dan sinkronisasi status pembayaran ke ERP keuangan.',
            'Menyusun portal dokumentasi API interaktif (OpenAPI 3.0 / Swagger UI) berproteksi autentikasi server beserta analisis sistem berjalan (skema jaringan, UML, dan struktur database) untuk operasional pelatihan lintas cabang.',
          ],
        },
        {
          id: 'damai-motor',
          role: 'Pelayan Toko & Kasir',
          organization: 'Bengkel Damai Motor (Bengkel Motor & Suku Cadang)',
          location: 'Jakarta Timur',
          period: 'Juli 2024 - September 2024',
          badge: 'OPERASIONAL · 3 BULAN',
          tools: ['Point of Sales (POS)', 'Pengecekan Stok', 'Layanan Pelanggan'],
          bullets: [
            'Melayani pelanggan secara langsung di area toko untuk informasi produk dan pembelian suku cadang motor.',
            'Mengoperasikan sistem Point of Sales (POS) untuk memproses transaksi pembayaran harian dan mengecek ketersediaan stok inventaris.',
            'Menjaga kerapian display barang dan kebersihan area toko sepanjang jam operasional.',
          ],
        },
      ],
      leadershipItems: [
        {
          id: 'hmti-psdm',
          role: 'Kepala Divisi Pengembangan Sumber Daya Manusia (PSDM)',
          organization: 'Himpunan Mahasiswa Teknologi Informasi (HMTI) - DPC Kaliabang',
          location: 'Bekasi, Jawa Barat',
          period: 'Februari 2025 - Desember 2025',
          badge: 'TIM 5 ORANG',
          tools: ['Manajemen Program', 'Seleksi Wawancara', 'Public Speaking', 'Microsoft Excel'],
          bullets: [
            'Memimpin tim divisi PSDM beranggotakan 5 orang dalam merancang dan mengeksekusi 3 program kerja pengembangan kemampuan teknis dan soft skill mahasiswa TI.',
            'Menyelenggarakan Workshop Microsoft Excel yang diikuti 60+ peserta serta Studi Banding antar organisasi dengan 50+ peserta sekaligus bertugas sebagai moderator acara.',
            'Menjalankan wawancara seleksi calon anggota baru HMTI dan mengoordinasikan kolaborasi turnamen e-sport antar 3 cabang HMTI.',
          ],
        },
        {
          id: 'hss-ma',
          role: 'Sekretaris I',
          organization: 'Habsy Shulthonus Sholawat (HSS) MA Al-Mahrusiyyah',
          location: 'Kediri, Jawa Timur',
          period: '2022 - 2023',
          badge: 'SEKRETARIAT',
          tools: ['Administrasi Organisasi', 'Pengarsipan Dokumen'],
          bullets: [
            'Menangani pencatatan administrasi kesekretariatan dan dokumentasi kegiatan organisasi selama masa kepengurusan di MA Al-Mahrusiyyah.',
          ],
        },
        {
          id: 'asrama-alghozali',
          role: 'Sekretaris Umum',
          organization: 'Pengurus Asrama Putra Al-Ghozali',
          location: 'Kota Kediri, Jawa Timur',
          period: 'September 2021 - Juli 2022',
          badge: 'ADMINISTRASI TERPUSAT',
          tools: ['Microsoft Word', 'Microsoft Excel', 'Notulen Rapat', 'LPJ & Sidang Pleno'],
          bullets: [
            'Mengelola administrasi asrama secara terpusat, meliputi pencatatan, penomoran, dan pengarsipan surat masuk maupun surat keluar.',
            'Menyusun notulensi rapat, Berkas Sidang Pleno, dan Laporan Pertanggungjawaban (LPJ) program kerja sesuai standar organisasi.',
          ],
        },
      ],
    },
    projects: {
      index: '02',
      eyebrow: 'ARSIP PROYEK TEKNIS',
      title: 'Enam Proyek Utama',
      intro: 'Arahkan kursor pada baris proyek untuk melihat pratinjau langsung, atau klik untuk membuka catatan teknis dan arsitektur lengkapnya.',
      filters: [
        { id: 'all', label: 'Semua (6)' },
        { id: 'ai-data', label: 'AI & Data' },
        { id: 'networking', label: 'Jaringan' },
        { id: 'web', label: 'Web Dev' },
        { id: 'iot', label: 'IoT' },
      ],
      inspectCta: 'Buka Catatan Teknis',
      previewLabel: 'PRATINJAU TERPILIH',
      drawerRole: 'PERAN',
      drawerContext: 'RINGKASAN & TANTANGAN',
      drawerHighlights: 'IMPLEMENTASI & HASIL NYATA',
      drawerStack: 'TEKNOLOGI & PERANGKAT',
      drawerHonestScope: 'BATASAN LINGKUP PROYEK',
      drawerClose: 'Tutup panel',
      items: [
        {
          id: 'ai-umkm-analyst',
          index: '01',
          category: 'ai-data',
          categoryLabel: 'AI Agent & Data',
          period: 'Desember 2026',
          role: 'Pengembang Tunggal (AI Workflow & Bot)',
          title: 'AI UMKM Sales & Profit Leak Analyst + Telegram Bot',
          shortTitle: 'AI UMKM Profit Leak Analyst',
          metric: 'Skor Capstone 94,15/100 · ~72 dtk',
          summary: 'Hybrid Neuro-Symbolic AI Agent di Langflow 1.14.0 dengan mesin hitung Pandas deterministik dan integrasi Telegram Bot untuk audit kebocoran profit UMKM 4 marketplace.',
          context: 'Proyek Capstone IBM SkillsBuild University Education & Hacktiv8 (nilai 94,15/100), dilanjutkan ke integrasi Telegram Bot lokal. Tantangan utamanya adalah mencegah kesalahan hitung aritmetika oleh LLM saat mengaudit 396 pesanan lintas Shopee, TikTok Shop, Tokopedia, dan Lazada, sekaligus mengatasi timeout (>300 detik) saat memakai model reasoning beruntun.',
          highlights: [
            'Membangun Custom Python Component (Pandas) untuk menyaring status pesanan (Completed, Returned_COD, Cancelled) dan menghitung profit waterfall, potongan 4 marketplace, rugi retur COD, ACOS/ROAS, Break-Even ACOS, dead stock, harga minimum margin 20%, simulasi bundling, serta PPh Pasal 22 0,5% (PMK 37/2025) secara deterministik.',
            'Menerapkan 2 tahap penalaran LLM dengan direct numeric grounding: Forensic Profit Leak Auditor (temp 0.10) dan Pricing & Turnaround Strategist (temp 0.15) untuk menyusun tabel re-pricing dan rencana aksi 30 hari.',
            'Melakukan model tiering (gemini-3.5-flash-lite pada tahap 1 dan gemini-3.6-flash pada tahap 2), memangkas durasi alur penuh dari gagal timeout (>300 detik) menjadi sekitar 72 detik dengan 1 API key.',
            'Menghubungkan Telegram Bot Python asinkron (httpx) ke REST API Langflow dengan unggah CSV satuan, arsip ZIP tervalidasi, dan Excel .xlsx multi-sheet, ekspor laporan ke PDF (ReportLab), serta 4 modul unit test (pytest).',
          ],
          stack: ['Langflow 1.14.0', 'Python 3.12', 'Pandas', 'Gemini API', 'python-telegram-bot', 'httpx', 'ReportLab', 'pytest'],
          media: [
            {
              src: 'Assets/optimized/project-ai-umkm-flow.webp',
              alt: 'Diagram arsitektur Multi-Stage AI Agent di Langflow 1.14.0 untuk audit profit UMKM',
              label: 'Alur Langflow',
              frameMode: 'dark-contain',
            },
            {
              src: 'Assets/optimized/project-ai-umkm-output.webp',
              alt: 'Hasil laporan audit kebocoran profit, tabel harga minimum, dan rencana kerja 30 hari',
              label: 'Output Audit (72 dtk)',
              frameMode: 'dark-contain',
            },
          ],
          repoUrl: 'https://students.hacktiv8.com/certificates/6fa337d7-5371-4a9e-b64e-a23328ce8bbc',
          repoLabel: 'Transkrip Capstone Hacktiv8',
        },
        {
          id: 'mikrotik-winbox',
          index: '02',
          category: 'networking',
          categoryLabel: 'Jaringan · MikroTik',
          period: 'Des 2024 - Jan 2026',
          role: 'MTCNA Certified (2601NA9711)',
          title: 'Implementasi Jaringan MikroTik & Winbox (8-Router Lab)',
          shortTitle: 'Jaringan MikroTik & Winbox',
          metric: '2 Router di Topologi 8 Router · MTCNA',
          summary: 'Konfigurasi langsung 2 router MikroTik melalui Winbox pada topologi praktikum berantai 8 router, mulai dari VLAN, firewall, Simple Queue, hingga OSPF dan tunneling.',
          context: 'Praktikum jaringan perangkat keras secara langsung yang berlanjut hingga kelulusan uji sertifikasi MikroTik Certified Network Associate (MTCNA) pada Januari 2026.',
          highlights: [
            'Mengonfigurasi 2 unit router MikroTik menggunakan Winbox dalam topologi laboratorium berantai yang menghubungkan 8 router.',
            'Menyiapkan IP addressing, DHCP Server, NAT, Bridge, VLAN, aturan firewall, manajemen bandwidth (Simple Queue), serta akses Wireless/Hotspot.',
            'Menerapkan static routing, dynamic routing (OSPF), dan koneksi tunnel antar-router.',
            'Menangani pemasangan fisik perangkat, crimping kabel LAN (RJ45), dan pengujian konektivitas host Windows (ping, ipconfig).',
          ],
          stack: ['MikroTik RouterOS', 'Winbox', 'OSPF', 'VLAN & Bridge', 'NAT & Firewall', 'Simple Queue', 'Tunneling', 'RJ45'],
          media: [
            {
              src: 'Assets/optimized/project-mikrotik.webp',
              alt: 'Dokumentasi uji sertifikasi kompetensi MikroTik MTCNA di UBSI',
              label: 'Sertifikasi MTCNA',
              frameMode: 'photo',
            },
          ],
          repoUrl: 'https://drive.google.com/drive/folders/1P2F1hbiNj3DC56w4YQ5DUrhCsK9sN7OP?usp=sharing',
          repoLabel: 'Folder Dokumentasi',
        },
        {
          id: 'school-network',
          index: '03',
          category: 'networking',
          categoryLabel: 'Jaringan · Cisco',
          period: 'Desember 2025',
          role: 'Anggota Tim (5 Orang)',
          title: 'Perancangan Infrastruktur Jaringan Sekolah (8 VLAN)',
          shortTitle: 'Infrastruktur Jaringan Sekolah',
          metric: '8 Subnet /24 · WLC + 7 AP',
          summary: 'Simulasi topologi Star untuk lingkungan sekolah di Cisco Packet Tracer dengan Core Switch Catalyst 3650, 8 segmen VLAN, DHCP Relay, serta WLC-2504 dan 7 Access Point.',
          context: 'Proyek mata kuliah Manajemen Proyek Teknologi Informasi (Semester 5) untuk memisahkan lalu lintas jaringan tiap unit sekolah agar alokasi alamat IP dan akses Wi-Fi lebih teratur.',
          highlights: [
            'Merancang simulasi topologi Star skala menengah di Cisco Packet Tracer dengan 8 segmen VLAN IPv4 /24: Guru, Kepala Sekolah, Staf, Tata Usaha, Lab Komputer, Murid, Tamu, dan Control Panel.',
            'Mengonfigurasi inter-VLAN routing pada Core Switch Layer 3 (Catalyst 3650) serta DHCP Relay (IP Helper) terpusat untuk distribusi IP otomatis lintas seluruh 8 VLAN.',
            'Menghubungkan Wireless LAN Controller (WLC-2504) dengan 7 Lightweight Access Point untuk distribusi jaringan nirkabel tersegmentasi.',
          ],
          honestNote: 'Catatan lingkup jujur: simulasi ini berfokus pada segmentasi 8 VLAN, inter-VLAN routing, DHCP Relay, dan WLC, serta belum mencakup implementasi ACL maupun server RADIUS 802.1X.',
          stack: ['Cisco Packet Tracer', 'Catalyst 3650 (L3)', '8 Multi-VLAN (/24)', 'Inter-VLAN Routing', 'DHCP Relay', 'WLC-2504', '7 Access Point'],
          media: [
            {
              src: 'Assets/optimized/project-topology.webp',
              alt: 'Diagram topologi jaringan sekolah 8 VLAN di Cisco Packet Tracer',
              label: 'Topologi 8 VLAN',
              frameMode: 'light-contain',
            },
          ],
          repoUrl: 'https://github.com/El-Syarief/Perancangan-Infastruktur-Jaringan-Sekolah---MPTI',
          repoLabel: 'Repositori GitHub',
        },
        {
          id: 'iot-fire-alarm',
          index: '04',
          category: 'iot',
          categoryLabel: 'IoT · Embedded',
          period: '2026',
          role: 'Pengembang IoT & Perakitan Fisik',
          title: 'Prototipe Alarm Indikasi Kebakaran IoT (ESP32)',
          shortTitle: 'Alarm Kebakaran IoT ESP32',
          metric: 'Ambang >= 45°C · Rakit Fisik',
          summary: 'Perakitan fisik mikrokontroler ESP32 DevKit V1, sensor DHT22, dan Active Buzzer dengan firmware C++ PlatformIO serta notifikasi waktu nyata ke aplikasi Blynk.',
          context: 'Proyek mata kuliah Internet of Things (Semester 6) yang dikerjakan mulai dari validasi rangkaian common-ground di Wokwi hingga perakitan perangkat keras fisik dan demonstrasi langsung di kelas.',
          highlights: [
            'Merakit rangkaian fisik ESP32 DevKit V1, sensor suhu dan kelembapan DHT22 (GPIO 15), serta Active Buzzer (GPIO 25) menggunakan konsep common-ground.',
            'Memvalidasi logika dan wiring di simulator Wokwi terlebih dahulu sebelum perakitan fisik dan demonstrasi kelas.',
            'Menulis firmware C++ di PlatformIO yang membunyikan alarm lokal otomatis sekaligus mengirim push notification ke Blynk IoT ketika suhu mencapai >= 45°C.',
          ],
          stack: ['ESP32 DevKit V1', 'Sensor DHT22', 'Active Buzzer', 'C++ (PlatformIO)', 'Wokwi', 'Blynk IoT'],
          media: [
            {
              src: 'Assets/optimized/project-iot.webp',
              alt: 'Skema rangkaian ESP32, sensor DHT22, dan active buzzer',
              label: 'Skema Rangkaian',
              frameMode: 'dark-contain',
            },
          ],
          repoUrl: 'https://github.com/El-Syarief/IoT-Alarm-Mitigasi-Kebakaran---ESP32',
          repoLabel: 'Repositori GitHub',
        },
        {
          id: 'moodify-nlp',
          index: '05',
          category: 'web',
          categoryLabel: 'Web · Flask & NLP',
          period: '2025 - 2026',
          role: 'Kolaborator Pengembang Web',
          title: 'Moodify - Analisis Sentimen & Emosi Platform X',
          shortTitle: 'Moodify (Flask + IndoBERT)',
          metric: 'IndoBERT · Chart.js & WordCloud',
          summary: 'Aplikasi web Python Flask untuk mengklasifikasikan sentimen dan emosi cuitan bahasa Indonesia dari platform X dengan model IndoBERT, Sastrawi, dan visualisasi interaktif.',
          context: 'Proyek kolaborasi pengembangan web yang menghubungkan alur pembersihan teks bahasa Indonesia informal dengan model klasifikasi transformer dan tampilan laporan grafis.',
          highlights: [
            'Berkolaborasi membangun aplikasi web Flask untuk memproses data cuitan platform X berbahasa Indonesia menggunakan model IndoBERT.',
            'Mengintegrasikan pipeline preprocessing teks: pembersihan teks, normalisasi kamus kata tidak baku, serta stemming Sastrawi.',
            'Menampilkan distribusi sentimen dan emosi ke pengguna lewat grafik Chart.js dan Word Cloud hingga tahap presentasi proyek.',
          ],
          stack: ['Python', 'Flask', 'Transformers (IndoBERT)', 'Sastrawi', 'Pandas', 'Chart.js', 'WordCloud'],
          media: [
            {
              src: 'Assets/optimized/project-moodify.webp',
              alt: 'Antarmuka halaman utama aplikasi analisis sentimen Moodify',
              label: 'Tampilan Web',
              frameMode: 'cream-contain',
            },
          ],
          repoUrl: 'https://github.com/idrishaidir/analisis-sentimen-dan-emosi',
          repoLabel: 'Repositori GitHub',
        },
        {
          id: 'simanis-laravel',
          index: '06',
          category: 'web',
          categoryLabel: 'Web · Laravel',
          period: '2025',
          role: 'Kolaborator Web & Database',
          title: 'SIMANIS - Aplikasi Manajemen Inventaris',
          shortTitle: 'SIMANIS (Laravel + MySQL)',
          metric: 'Laravel · Migrasi Database',
          summary: 'Aplikasi web manajemen stok barang, transaksi, dan laporan usaha berbasis Laravel dan MySQL dengan pengelolaan skema migrasi basis data dan kontrol versi GitHub.',
          context: 'Proyek kolaborasi kuliah Semester 4 untuk membangun aplikasi operasional pencatatan inventaris dan transaksi secara terpusat.',
          highlights: [
            'Berkolaborasi mengembangkan aplikasi web manajemen inventaris menggunakan framework Laravel, PHP, dan kolaborasi kode di GitHub.',
            'Merancang skema relasional serta mengelola migrasi basis data MySQL di lingkungan pengembangan Laragon.',
            'Menguji alur fungsi aplikasi bersama tim hingga tahap presentasi dan demonstrasi proyek.',
          ],
          stack: ['Laravel', 'PHP', 'MySQL', 'Laragon', 'Git & GitHub', 'VS Code'],
          media: [
            {
              src: 'Assets/optimized/project-simanis.webp',
              alt: 'Tampilan halaman utama aplikasi manajemen inventaris SIMANIS',
              label: 'Tampilan Web',
              frameMode: 'light-contain',
            },
          ],
          repoUrl: 'https://github.com/El-Syarief/Laravel-Smt-4',
          repoLabel: 'Repositori GitHub',
        },
      ],
    },
    capabilities: {
      index: '03',
      eyebrow: 'MATRIKS KEMAMPUAN',
      title: 'Keahlian & Perangkat',
      intro: 'Disusun berdasarkan tingkat penguasaan yang jujur dari pekerjaan magang, proyek kuliah, dan sertifikasi yang telah diselesaikan.',
      languagesLabel: 'BAHASA',
      languagesValue: 'Bahasa Indonesia (Aktif / Bahasa Ibu) · Bahasa Inggris (Membaca: Menengah, Berbicara: Dasar)',
      domains: [
        {
          code: 'A1',
          title: 'Backend, Web & Integrasi Sistem',
          level: 'MENENGAH',
          description: 'Membangun endpoint REST API, webhook, autentikasi lintas aplikasi, serta normalisasi dan migrasi basis data relasional.',
          items: ['PHP & Laravel', 'Python & Flask', 'REST API & Webhook', 'SSO RS256 JWT & RBAC', 'MySQL / MariaDB', 'OpenAPI 3.0 (Swagger)', 'Apache & Postman', 'Git & UML'],
        },
        {
          code: 'A2',
          title: 'Analisis Data & AI Workflow',
          level: 'PEMULA - MENENGAH',
          description: 'Pembersihan dataset CSV/Excel multi-sheet, kalkulasi unit economics di Pandas, orkestrasi multi-stage AI Agent, serta otomasi Telegram Bot.',
          items: ['Langflow', 'Pandas & OpenPyXL', 'Google Gemini API', 'IBM Granite', 'python-telegram-bot', 'httpx Async', 'ReportLab PDF', 'pytest'],
        },
        {
          code: 'A3',
          title: 'Jaringan Komputer & Perangkat',
          level: 'PEMULA - MENENGAH',
          description: 'Konfigurasi router MikroTik (MTCNA), perancangan topologi Cisco multi-VLAN, crimping kabel RJ45, perakitan sensor ESP32, dan troubleshooting dasar Windows.',
          items: ['MikroTik & Winbox', 'OSPF & Static Routing', 'VLAN, NAT & Firewall', 'Simple Queue & Tunnel', 'Cisco Packet Tracer', 'WLC & DHCP Relay', 'ESP32 & PlatformIO', 'RJ45 & Windows Ping'],
        },
        {
          code: 'A4',
          title: 'Administrasi, SDM & Operasi',
          level: 'MENENGAH',
          description: 'Pengelolaan program kerja SDM, wawancara seleksi anggota, moderasi acara, penyusunan notulensi dan LPJ, serta operasional POS.',
          items: ['Microsoft Excel & Word', 'ProjectLibre', 'Seleksi & Wawancara', 'Public Speaking', 'Pengarsipan Surat', 'Notulen & LPJ', 'Sistem POS', 'Canva'],
        },
      ],
    },
    credentials: {
      index: '04',
      eyebrow: 'SERTIFIKASI & AKADEMIK',
      title: 'Kredensial Terverifikasi',
      intro: 'Seluruh sertifikat, transkrip nilai, dan piagam organisasi dapat diakses dan diverifikasi langsung melalui tautan resmi maupun folder bukti.',
      driveLabel: 'Buka Folder Bukti Google Drive',
      items: [
        {
          id: 'ibm-hacktiv8',
          year: 'Des 2026',
          category: 'AI & DATA',
          title: 'IBM SkillsBuild University Education - AI Agent for Data Analysis',
          issuer: 'Hacktiv8 Indonesia & IBM SkillsBuild · No. 17615/H8/CSR/ISUE/V/2026',
          detail: 'Skor Capstone Project 94,15 / 100 (9 Jam / 12 JP). Termasuk Credly Badge "Getting Started with Data", "Classifying Data Using IBM Granite", dan "Unleashing the Power of AI Agents".',
          links: [
            { label: 'Sertifikat', url: 'https://students.hacktiv8.com/certificates/c2037512-f7dc-46a3-a784-0fe252ceb31d' },
            { label: 'Transkrip', url: 'https://students.hacktiv8.com/certificates/6fa337d7-5371-4a9e-b64e-a23328ce8bbc' },
            { label: 'Credly Badge', url: 'https://www.credly.com/badges/e9fb12ac-7b89-47e3-9ae1-942e80c28788' },
            { label: 'Arsip Drive', url: 'https://drive.google.com/drive/folders/1DCwJXLXhQ4EuXfF92ZuYfLcH5K9nB1c_?usp=sharing' },
          ],
        },
        {
          id: 'pkl-ut',
          year: 'Okt 2026',
          category: 'MAGANG / PKL',
          title: 'Sertifikat Praktik Kerja Lapangan (Unit Social UT School)',
          issuer: 'Yayasan Karya Bakti United Tractors (Member of ASTRA)',
          detail: 'Periode 03 Agustus - 31 Oktober 2026. Predikat Baik dengan nilai rata-rata 91,25 (Kehadiran 95, Pengetahuan 90, Keterampilan 90, Sikap 90).',
          links: [
            { label: 'Lihat Sertifikat', url: 'https://drive.google.com/file/d/18qht0QLsYdc4mPVlT7X74DcoYyuVA3xN/view?usp=sharing' },
          ],
        },
        {
          id: 'ubsi-khs',
          year: '2023 - Sekarang',
          category: 'PENDIDIKAN',
          title: 'S1 Teknologi Informasi (Semester 7) - IPK 4.00 / 4.00',
          issuer: 'Universitas Bina Sarana Informatika, Bekasi · NIM 17230462',
          detail: '127 SKS per KHS November 2026 dengan seluruh 42 mata kuliah bernilai A (Basis Data, Jaringan Komputer, Routing & Switching, Web Programming, Cloud Computing, Machine Learning, IoT, RPL). Estimasi lulus Agustus 2027.',
          links: [
            { label: 'Transkrip KHS', url: 'https://drive.google.com/file/d/1mYxomMSz5UQmqec4pGNJpxhZCQbPR8g_/view?usp=sharing' },
          ],
        },
        {
          id: 'hmti-cert',
          year: 'Apr 2026',
          category: 'ORGANISASI',
          title: 'Piagam Penghargaan Pengurus Inti HMTI (Executive Board)',
          issuer: 'Himpunan Mahasiswa Teknologi Informasi UBSI - DPC Kaliabang',
          detail: 'Menjabat sebagai Kepala Divisi Pengembangan Sumber Daya Manusia (PSDM) periode kepengurusan 2025.',
          links: [
            { label: 'Lihat Dokumen', url: 'https://drive.google.com/file/d/14Yx-GBGvvRh-q7z-7GWIEBBWa0GKyUlU/view?usp=sharing' },
          ],
        },
        {
          id: 'mtcna',
          year: 'Jan 2026',
          category: 'JARINGAN',
          title: 'MikroTik Certified Network Associate (MTCNA)',
          issuer: 'MikroTik (Mikrotikls SIA, Riga, Latvia) · No. 2601NA9711',
          detail: 'Berlaku 3 tahun (Januari 2026 - Januari 2029) dan dapat divalidasi di mikrotik.com/certificates.',
          links: [
            { label: 'Lihat Sertifikat', url: 'https://drive.google.com/file/d/18Jy-mk0KXWgKng14anXTG6i9NZbymkPt/view?usp=sharing' },
          ],
        },
        {
          id: 'jidoka-db',
          year: 'Des 2024',
          category: 'BASIS DATA',
          title: 'Uji Kompetensi Basis Data (Database Foundation)',
          issuer: 'PT Jidoka System Indonesia & Universitas Bina Sarana Informatika',
          detail: 'Lulus uji kompetensi perancangan dan pengelolaan basis data relasional dengan skor 90.',
          links: [
            { label: 'Lihat Sertifikat', url: 'https://drive.google.com/file/d/1WmC2dXhTLft-IbdRBNQB9CJWcapgpM1B/view?usp=sharing' },
          ],
        },
        {
          id: 'pcap-python',
          year: 'Jul 2024',
          category: 'PYTHON',
          title: 'PCAP: Programming Essentials in Python (Statement of Achievement)',
          issuer: 'Cisco Networking Academy & OpenEDG Python Institute · UBSI',
          detail: 'Sertifikat penyelesaian kursus Python 3 dengan skor Final Test 59/60 (98%), mencakup struktur data, algoritma, fungsi, exception handling, modul & paket, pemrosesan file, generators, dan dasar OOP (bukan ujian sertifikasi eksternal PCAP-31-03).',
          links: [
            { label: 'Lihat Sertifikat', url: 'https://drive.google.com/file/d/1b5y-Zt2luUC3Kf2vvw4rUlXCcj7fyCj_/view?usp=sharing' },
          ],
        },
      ],
    },
    contact: {
      index: '05',
      eyebrow: 'KONTAK & KOLABORASI',
      title: 'Hubungi Saya',
      intro: 'Terbuka untuk peluang magang, peran junior, atau kerja sama proyek di bidang IT Infrastructure, Backend/Web, Data & AI Automation, maupun HR & Administrasi.',
      availabilityNote: 'Berdomisili di Bekasi. Bersedia bekerja on-site (WFO) di area Bekasi dan Jakarta / Jabodetabek, serta siap penugasan shift bila diperlukan.',
      copyBtn: 'Salin',
      copiedEmail: 'Alamat email disalin ke clipboard.',
      copiedMessage: 'Format pesan disalin ke clipboard.',
      copyFailed: 'Gagal menyalin otomatis. Silakan salin manual.',
      whatsappLabel: 'Telepon / WhatsApp',
      formTitle: 'Siapkan Pesan',
      formHelp: 'Isi formulir ini untuk membuka draf email. Jika perangkat Anda tidak memakai aplikasi email bawaan, gunakan tombol salin atau kirim lewat WhatsApp.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Nama Anda atau instansi',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@perusahaan.com',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis detail posisi, jadwal, atau proyek yang ingin dibahas...',
      submitBtn: 'Buka Draf Email',
      feedbackText: 'Draf email telah disiapkan. Jika aplikasi email tidak terbuka otomatis, pilih salah satu jalur di bawah:',
      copyMessageBtn: 'Salin Pesan',
      whatsappFallbackBtn: 'Kirim via WhatsApp',
    },
    palette: {
      placeholder: 'Cari proyek, navigasi, atau aksi cepat...',
      empty: 'Tidak ada perintah yang cocok.',
      groupNav: 'NAVIGASI',
      groupProjects: 'PROYEK',
      groupActions: 'AKSI CEPAT',
      actionToggleTheme: 'Ganti Tema (Terang / Gelap)',
      actionSwitchLang: 'Ganti Bahasa ke English (EN)',
      actionCopyEmail: 'Salin Email (ma9552905@gmail.com)',
      actionDownloadCvId: 'Buka CV Bahasa Indonesia (PDF)',
      actionDownloadCvEn: 'Buka CV Bahasa Inggris (PDF)',
      closeHint: 'ESC untuk tutup',
    },
    footer: {
      copyright: '© 2026 Muhammad Amir Syarifuddin',
      colophon: 'Bekasi, Indonesia · Dibangun dengan React, Tailwind & GitHub Pages',
      backToTop: 'Ke Atas ↑',
    },
  },
  en: {
    metaTitle: 'Muhammad Amir Syarifuddin - IT Infrastructure, System Integration & AI Workflow',
    skipToContent: 'Skip to main content',
    systemBar: {
      location: 'BEKASI, ID',
      status: 'OPEN TO INTERNSHIPS & JUNIOR ROLES',
      cmdHint: 'Command Index',
    },
    nav: {
      home: 'Home',
      experience: 'Experience',
      projects: 'Projects',
      capabilities: 'Skills',
      credentials: 'Credentials',
      contact: 'Contact',
      downloadCv: 'Download CV',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      themeDark: 'Switch to dark mode',
      themeLight: 'Switch to light mode',
    },
    hero: {
      eyebrow: 'B.S. INFORMATION TECHNOLOGY · SEMESTER 7 · UNIVERSITAS BINA SARANA INFORMATIKA',
      headlineLine1: 'Building network systems,',
      headlineAccent: 'backend integrations,',
      headlineLine2: 'and structured operations.',
      bio: 'I am Muhammad Amir Syarifuddin, a 7th-semester Information Technology undergraduate (4.00/4.00 GPA across 127 credits). My background covers an IT Infrastructure internship at United Tractors School, MikroTik MTCNA certification, and Python/Langflow AI agent workflows, alongside student HR division leadership and centralized administration.',
      ctaCv: 'Download CV (EN - PDF)',
      ctaProjects: 'Explore Project Archive',
      ctaPalette: 'Open Index (Ctrl+K)',
      portraitCaptionTitle: 'Muhammad Amir Syarifuddin',
      portraitCaptionSub: 'Bekasi, West Java · Est. Graduation Aug 2027',
      metrics: [
        { label: 'ACADEMIC RECORD', value: '4.00 / 4.00', note: '127 Credits · All 42 Courses Grade A' },
        { label: 'UT SCHOOL INTERNSHIP', value: '91.25 / 100', note: 'IT Infrastructure · 6 APIs & RS256 SSO' },
        { label: 'IBM & HACKTIV8 CAPSTONE', value: '94.15 / 100', note: 'AI Profit Leak Agent & Telegram Bot' },
        { label: 'NETWORKING & HMTI', value: 'MTCNA + 60+', note: 'MikroTik Certified · Workshop Attendees' },
      ],
    },
    experience: {
      index: '01',
      eyebrow: 'EXPERIENCE LEDGER',
      title: 'Work & Leadership History',
      intro: 'Hands-on experience across enterprise system integration, retail store operations, HR student division leadership, and formal organizational administration.',
      tabWork: 'Work & Internship (02)',
      tabLeadership: 'Leadership & Organization (03)',
      workItems: [
        {
          id: 'ut-school',
          role: 'IT Infrastructure Intern',
          organization: 'United Tractors School (Yayasan Karya Bakti United Tractors)',
          location: 'Jakarta',
          period: 'August 2026 - October 2026',
          badge: 'INTERNSHIP · 3 MOS · SCORE 91.25',
          tools: ['PHP', 'MySQL', 'REST API', 'Webhook', 'RS256 JWT SSO', 'RBAC', 'Cron Job', 'OpenAPI 3.0', 'ERP & Payment API'],
          bullets: [
            'Built around 6 REST API endpoints and outgoing webhooks connecting 2 internal systems to sync project records, invoices, and accountability reports, backed by auto-retry cron jobs, SHA-256 bearer tokens, and database migrations.',
            'Implemented RS256 (RSA-SHA256) JWT Single Sign-On (SSO) with Role-Based Access Control (RBAC) and secured credential key handling to unify access across internal applications.',
            'Normalized the e-learning database schema and completed public registration through course access flows, including payment gateway optimization and payment status sync to the finance ERP.',
            'Created a server-authenticated OpenAPI 3.0 (Swagger UI) documentation portal and drafted system analysis docs (network diagrams, UML, and database schemas) supporting multi-branch training operations.',
          ],
        },
        {
          id: 'damai-motor',
          role: 'Store Attendant & Cashier',
          organization: 'Bengkel Damai Motor (Motorcycle Repair & Spare Parts)',
          location: 'East Jakarta',
          period: 'July 2024 - September 2024',
          badge: 'OPERATIONS · 3 MOS',
          tools: ['Point of Sales (POS)', 'Inventory Check', 'Customer Service'],
          bullets: [
            'Assisted walk-in customers directly with motorcycle spare part inquiries and front-counter purchases.',
            'Operated the Point of Sales (POS) terminal to process daily payment transactions and verified spare part stock availability.',
            'Maintained clean shelves and orderly store counters throughout operating hours.',
          ],
        },
      ],
      leadershipItems: [
        {
          id: 'hmti-psdm',
          role: 'Head of Human Resource Development (PSDM)',
          organization: 'Information Technology Student Association (HMTI) - Kaliabang Chapter',
          location: 'Bekasi, West Java',
          period: 'February 2025 - December 2025',
          badge: 'TEAM OF 5',
          tools: ['Program Management', 'Candidate Interviews', 'Public Speaking', 'Microsoft Excel'],
          bullets: [
            'Led a 5-member HR development team to plan and run 3 technical and soft-skill development programs for IT undergraduates.',
            'Organized a Microsoft Excel Workshop for 60+ participants and an inter-organization benchmarking forum for 50+ attendees while serving as event moderator.',
            'Conducted direct selection interviews for new HMTI applicants and coordinated a joint e-sport tournament across 3 HMTI chapters.',
          ],
        },
        {
          id: 'hss-ma',
          role: 'First Secretary',
          organization: 'Habsy Shulthonus Sholawat (HSS) MA Al-Mahrusiyyah',
          location: 'Kediri, East Java',
          period: '2022 - 2023',
          badge: 'SECRETARIAT',
          tools: ['Administration', 'Document Archiving'],
          bullets: [
            'Handled secretariat records and activity documentation throughout the organizational term at MA Al-Mahrusiyyah.',
          ],
        },
        {
          id: 'asrama-alghozali',
          role: 'General Secretary',
          organization: 'Al-Ghozali Boys Dormitory Executive Board',
          location: 'Kediri City, East Java',
          period: 'September 2021 - July 2022',
          badge: 'CENTRAL ADMIN',
          tools: ['Microsoft Word', 'Microsoft Excel', 'Meeting Minutes', 'Plenary & LPJ Reports'],
          bullets: [
            'Managed centralized dormitory administration covering logging, numbering, and archiving of incoming and outgoing official letters.',
            'Prepared standardized meeting minutes, Plenary Session dossiers, and Accountability Reports (LPJ) for completed work programs.',
          ],
        },
      ],
    },
    projects: {
      index: '02',
      eyebrow: 'TECHNICAL ARCHIVE',
      title: 'Six Selected Projects',
      intro: 'Hover over any project row to inspect the live preview, or select a row to open the full technical breakdown and architecture notes.',
      filters: [
        { id: 'all', label: 'All (6)' },
        { id: 'ai-data', label: 'AI & Data' },
        { id: 'networking', label: 'Networking' },
        { id: 'web', label: 'Web Dev' },
        { id: 'iot', label: 'IoT' },
      ],
      inspectCta: 'Open Technical Notes',
      previewLabel: 'SELECTED PREVIEW',
      drawerRole: 'ROLE',
      drawerContext: 'OVERVIEW & PROBLEM',
      drawerHighlights: 'IMPLEMENTATION & MEASURED OUTPUT',
      drawerStack: 'TECHNOLOGIES & TOOLS',
      drawerHonestScope: 'HONEST SCOPE NOTE',
      drawerClose: 'Close drawer',
      items: [
        {
          id: 'ai-umkm-analyst',
          index: '01',
          category: 'ai-data',
          categoryLabel: 'AI Agent & Data',
          period: 'December 2026',
          role: 'Solo Developer (AI Workflow & Bot)',
          title: 'AI UMKM Sales & Profit Leak Analyst + Telegram Bot',
          shortTitle: 'AI UMKM Profit Leak Analyst',
          metric: 'Capstone 94.15/100 · ~72s Run',
          summary: 'Hybrid Neuro-Symbolic AI Agent in Langflow 1.14.0 pairing a deterministic Pandas calculation engine with a Python Telegram Bot to audit multi-marketplace SMB profit leaks.',
          context: 'Capstone project for IBM SkillsBuild University Education & Hacktiv8 (94.15/100 final score), extended with a local Telegram Bot interface. The main engineering hurdle was eliminating LLM math errors across 396 simulated orders from Shopee, TikTok Shop, Tokopedia, and Lazada while fixing workflow timeouts (>300s).',
          highlights: [
            'Built a Custom Python Component in Pandas to clean order statuses (Completed, Returned_COD, Cancelled) and compute profit waterfall, 4-marketplace fee layers, COD return losses, ACOS/ROAS, Break-Even ACOS, dead stock, 20% margin floor prices, bundling simulations, and 0.5% PPh 22 tax (PMK 37/2025) deterministically.',
            'Structured 2-stage LLM reasoning with dual-path numeric grounding: Forensic Profit Leak Auditor (temp 0.10) followed by Pricing & Turnaround Strategist (temp 0.15) producing re-pricing tables and a 30-day action plan.',
            'Applied model tiering (gemini-3.5-flash-lite for stage 1 audit and gemini-3.6-flash for stage 2 strategy), cutting full execution time from timeout failures (>300s) down to ~72 seconds using a single API key.',
            'Built an async Python Telegram Bot (httpx) connected to the Langflow REST API supporting single CSV, validated ZIP, and multi-sheet .xlsx uploads, ReportLab PDF export, and 4 pytest unit test modules.',
          ],
          stack: ['Langflow 1.14.0', 'Python 3.12', 'Pandas', 'Gemini API', 'python-telegram-bot', 'httpx', 'ReportLab', 'pytest'],
          media: [
            {
              src: 'Assets/optimized/project-ai-umkm-flow.webp',
              alt: 'Multi-Stage AI Agent workflow diagram built in Langflow 1.14.0',
              label: 'Langflow Architecture',
              frameMode: 'dark-contain',
            },
            {
              src: 'Assets/optimized/project-ai-umkm-output.webp',
              alt: 'Profit leak audit output showing pricing recommendations and 30-day plan',
              label: 'Audit Report (72s)',
              frameMode: 'dark-contain',
            },
          ],
          repoUrl: 'https://students.hacktiv8.com/certificates/6fa337d7-5371-4a9e-b64e-a23328ce8bbc',
          repoLabel: 'Hacktiv8 Capstone Transcript',
        },
        {
          id: 'mikrotik-winbox',
          index: '02',
          category: 'networking',
          categoryLabel: 'Networking · MikroTik',
          period: 'Dec 2024 - Jan 2026',
          role: 'MTCNA Certified (2601NA9711)',
          title: 'MikroTik & Winbox Network Lab (8-Router Chain)',
          shortTitle: 'MikroTik & Winbox Network',
          metric: '2 Routers in 8-Router Lab · MTCNA',
          summary: 'Hands-on configuration of 2 MikroTik routers via Winbox inside a chained 8-router lab topology covering VLANs, firewall rules, Simple Queue, OSPF, and tunneling.',
          context: 'Hardware lab configuration practiced directly on physical MikroTik routers and validated through passing the MikroTik Certified Network Associate (MTCNA) examination in January 2026.',
          highlights: [
            'Configured 2 physical MikroTik routers directly through Winbox inside a chained lab topology linking 8 routers.',
            'Set up IP addressing, DHCP Server, NAT, Bridge, VLANs, firewall filtering, Simple Queue bandwidth limits, and Wireless/Hotspot access.',
            'Configured static routing, OSPF dynamic routing, and router-to-router tunneling.',
            'Handled physical hardware installation, RJ45 Ethernet cable crimping, and Windows host connectivity diagnostics (ping, ipconfig).',
          ],
          stack: ['MikroTik RouterOS', 'Winbox', 'OSPF', 'VLAN & Bridge', 'NAT & Firewall', 'Simple Queue', 'Tunneling', 'RJ45'],
          media: [
            {
              src: 'Assets/optimized/project-mikrotik.webp',
              alt: 'MikroTik MTCNA competency assessment documentation at UBSI',
              label: 'MTCNA Assessment',
              frameMode: 'photo',
            },
          ],
          repoUrl: 'https://drive.google.com/drive/folders/1P2F1hbiNj3DC56w4YQ5DUrhCsK9sN7OP?usp=sharing',
          repoLabel: 'Documentation Folder',
        },
        {
          id: 'school-network',
          index: '03',
          category: 'networking',
          categoryLabel: 'Networking · Cisco',
          period: 'December 2025',
          role: 'Team Member (5-Person Group)',
          title: 'School Network Infrastructure Design (8 VLANs)',
          shortTitle: 'School Network Topology',
          metric: '8 /24 Subnets · WLC + 7 APs',
          summary: 'Mid-scale Star network simulation for a school environment in Cisco Packet Tracer using a Catalyst 3650 L3 Core Switch, 8 VLANs, DHCP Relay, and WLC-2504 with 7 APs.',
          context: 'Semester 5 IT Project Management coursework focused on segmenting school network traffic across departments and automating wireless and IP management.',
          highlights: [
            'Designed a Star topology in Cisco Packet Tracer segmented into 8 IPv4 /24 VLANs: Teachers, Principal, Staff, Administration, Computer Lab, Students, Guests, and Control Panel.',
            'Configured inter-VLAN routing on a Layer 3 Catalyst 3650 Core Switch alongside centralized DHCP Relay (IP Helper) serving all 8 VLANs.',
            'Connected a Wireless LAN Controller (WLC-2504) managing 7 Lightweight Access Points for segmented campus Wi-Fi.',
          ],
          honestNote: 'Scope transparency: this simulation covers 8-VLAN segmentation, inter-VLAN routing, DHCP Relay, and WLC management; ACL filtering and 802.1X RADIUS were not implemented in the final file.',
          stack: ['Cisco Packet Tracer', 'Catalyst 3650 (L3)', '8 Multi-VLANs (/24)', 'Inter-VLAN Routing', 'DHCP Relay', 'WLC-2504', '7 Access Points'],
          media: [
            {
              src: 'Assets/optimized/project-topology.webp',
              alt: '8-VLAN school network topology diagram in Cisco Packet Tracer',
              label: '8-VLAN Topology',
              frameMode: 'light-contain',
            },
          ],
          repoUrl: 'https://github.com/El-Syarief/Perancangan-Infastruktur-Jaringan-Sekolah---MPTI',
          repoLabel: 'GitHub Repository',
        },
        {
          id: 'iot-fire-alarm',
          index: '04',
          category: 'iot',
          categoryLabel: 'IoT · Embedded',
          period: '2026',
          role: 'IoT Developer & Hardware Assembly',
          title: 'ESP32 IoT Fire Indication Alarm Prototype',
          shortTitle: 'ESP32 Fire Alarm Prototype',
          metric: 'Threshold >= 45°C · Hardware Demo',
          summary: 'Physical hardware prototype combining an ESP32 DevKit V1, DHT22 sensor, and Active Buzzer programmed in C++ (PlatformIO) with live Blynk mobile push alerts.',
          context: 'Semester 6 Internet of Things project carried from Wokwi circuit verification through physical breadboard assembly and live classroom demonstration.',
          highlights: [
            'Assembled a physical common-ground circuit linking an ESP32 DevKit V1, DHT22 temperature/humidity sensor (GPIO 15), and Active Buzzer (GPIO 25).',
            'Validated pin wiring and logic in the Wokwi simulator prior to physical hardware build and live class demonstration.',
            'Wrote C++ firmware via PlatformIO triggering the audible buzzer and real-time Blynk push notifications once ambient temperature reaches >= 45°C.',
          ],
          stack: ['ESP32 DevKit V1', 'DHT22 Sensor', 'Active Buzzer', 'C++ (PlatformIO)', 'Wokwi', 'Blynk IoT'],
          media: [
            {
              src: 'Assets/optimized/project-iot.webp',
              alt: 'ESP32 wiring schematic with DHT22 temperature sensor and active buzzer',
              label: 'Wiring Diagram',
              frameMode: 'dark-contain',
            },
          ],
          repoUrl: 'https://github.com/El-Syarief/IoT-Alarm-Mitigasi-Kebakaran---ESP32',
          repoLabel: 'GitHub Repository',
        },
        {
          id: 'moodify-nlp',
          index: '05',
          category: 'web',
          categoryLabel: 'Web · Flask & NLP',
          period: '2025 - 2026',
          role: 'Web Collaborator',
          title: 'Moodify - X Sentiment & Emotion Analysis',
          shortTitle: 'Moodify (Flask + IndoBERT)',
          metric: 'IndoBERT · Chart.js & WordCloud',
          summary: 'Python Flask web application classifying sentiment and emotion from Indonesian X posts using IndoBERT models, Sastrawi stemming, and Chart.js reporting.',
          context: 'Collaborative web development project linking Indonesian informal-text preprocessing with transformer-based sentiment classification and interactive charts.',
          highlights: [
            'Collaborated on building the Flask web interface analyzing Indonesian X posts using custom IndoBERT sentiment and emotion models.',
            'Integrated text cleaning, slang normalization dictionary lookup, and Sastrawi stemming prior to model inference.',
            'Presented classification distributions through Chart.js charts and Word Cloud graphics through final project defense.',
          ],
          stack: ['Python', 'Flask', 'Transformers (IndoBERT)', 'Sastrawi', 'Pandas', 'Chart.js', 'WordCloud'],
          media: [
            {
              src: 'Assets/optimized/project-moodify.webp',
              alt: 'Moodify sentiment and emotion web application landing view',
              label: 'Web Interface',
              frameMode: 'cream-contain',
            },
          ],
          repoUrl: 'https://github.com/idrishaidir/analisis-sentimen-dan-emosi',
          repoLabel: 'GitHub Repository',
        },
        {
          id: 'simanis-laravel',
          index: '06',
          category: 'web',
          categoryLabel: 'Web · Laravel',
          period: '2025',
          role: 'Web & Database Collaborator',
          title: 'SIMANIS - Inventory Management Web App',
          shortTitle: 'SIMANIS (Laravel + MySQL)',
          metric: 'Laravel · Database Migrations',
          summary: 'Web-based inventory, transaction logging, and reporting application built with Laravel and MySQL using GitHub version control and schema migrations.',
          context: 'Semester 4 collaborative software engineering project focused on centralizing stock records and daily store transactions.',
          highlights: [
            'Collaborated on developing the inventory management application with Laravel, PHP, and GitHub version workflows.',
            'Designed relational tables and maintained MySQL database migrations locally using Laragon.',
            'Tested core application flows with the team through final project presentation and demonstration.',
          ],
          stack: ['Laravel', 'PHP', 'MySQL', 'Laragon', 'Git & GitHub', 'VS Code'],
          media: [
            {
              src: 'Assets/optimized/project-simanis.webp',
              alt: 'SIMANIS inventory management web application screen',
              label: 'Web Interface',
              frameMode: 'light-contain',
            },
          ],
          repoUrl: 'https://github.com/El-Syarief/Laravel-Smt-4',
          repoLabel: 'GitHub Repository',
        },
      ],
    },
    capabilities: {
      index: '03',
      eyebrow: 'CAPABILITY MATRIX',
      title: 'Skills & Tooling',
      intro: 'Grouped by actual working proficiency across enterprise internship tasks, lab coursework, and verified certifications.',
      languagesLabel: 'LANGUAGES',
      languagesValue: 'Indonesian (Native) · English (Reading: Intermediate, Speaking: Basic)',
      domains: [
        {
          code: 'A1',
          title: 'Backend, Web & System Integration',
          level: 'INTERMEDIATE',
          description: 'REST API integration, outgoing webhooks, cross-application JWT authentication, and relational database normalization and migrations.',
          items: ['PHP & Laravel', 'Python & Flask', 'REST API & Webhook', 'RS256 JWT SSO & RBAC', 'MySQL / MariaDB', 'OpenAPI 3.0 (Swagger)', 'Apache & Postman', 'Git & UML'],
        },
        {
          code: 'A2',
          title: 'Data Analysis & AI Workflow',
          level: 'BEGINNER - INTERMEDIATE',
          description: 'Multi-sheet CSV/Excel cleaning, deterministic Pandas unit-economics engines, multi-stage AI agent flows, and async Telegram bots.',
          items: ['Langflow', 'Pandas & OpenPyXL', 'Google Gemini API', 'IBM Granite', 'python-telegram-bot', 'httpx Async', 'ReportLab PDF', 'pytest'],
        },
        {
          code: 'A3',
          title: 'Networking & Hardware Labs',
          level: 'BEGINNER - INTERMEDIATE',
          description: 'MikroTik router administration (MTCNA), Cisco multi-VLAN topologies, RJ45 crimping, ESP32 sensor assembly, and basic Windows diagnostics.',
          items: ['MikroTik & Winbox', 'OSPF & Static Routing', 'VLAN, NAT & Firewall', 'Simple Queue & Tunnel', 'Cisco Packet Tracer', 'WLC & DHCP Relay', 'ESP32 & PlatformIO', 'RJ45 & Windows Ping'],
        },
        {
          code: 'A4',
          title: 'Administration, HR & Operations',
          level: 'INTERMEDIATE',
          description: 'Student HR program planning, member recruitment interviews, event moderation, formal meeting minutes and LPJ reports, plus POS store operations.',
          items: ['Microsoft Excel & Word', 'ProjectLibre', 'Recruitment Interviews', 'Public Speaking', 'Document Archiving', 'Minutes & LPJ Reports', 'POS Systems', 'Canva'],
        },
      ],
    },
    credentials: {
      index: '04',
      eyebrow: 'CERTIFICATIONS & EDUCATION',
      title: 'Verified Credentials',
      intro: 'All certificates, grade transcripts, and organizational records are backed by official verification links or the shared evidence folder.',
      driveLabel: 'Open Google Drive Evidence Folder',
      items: [
        {
          id: 'ibm-hacktiv8',
          year: 'Dec 2026',
          category: 'AI & DATA',
          title: 'IBM SkillsBuild University Education - AI Agent for Data Analysis',
          issuer: 'Hacktiv8 Indonesia & IBM SkillsBuild · Cert. 17615/H8/CSR/ISUE/V/2026',
          detail: 'Capstone Project final score 94.15 / 100 (9 Hours / 12 JP). Includes Credly Badge "Getting Started with Data", "Classifying Data Using IBM Granite", and "Unleashing the Power of AI Agents".',
          links: [
            { label: 'Certificate', url: 'https://students.hacktiv8.com/certificates/c2037512-f7dc-46a3-a784-0fe252ceb31d' },
            { label: 'Transcript', url: 'https://students.hacktiv8.com/certificates/6fa337d7-5371-4a9e-b64e-a23328ce8bbc' },
            { label: 'Credly Badge', url: 'https://www.credly.com/badges/e9fb12ac-7b89-47e3-9ae1-942e80c28788' },
            { label: 'Drive Archive', url: 'https://drive.google.com/drive/folders/1DCwJXLXhQ4EuXfF92ZuYfLcH5K9nB1c_?usp=sharing' },
          ],
        },
        {
          id: 'pkl-ut',
          year: 'Oct 2026',
          category: 'INTERNSHIP',
          title: 'Internship Completion Certificate (Unit Social UT School)',
          issuer: 'Yayasan Karya Bakti United Tractors (Member of ASTRA)',
          detail: 'August 3 - October 31, 2026. Good predicate with 91.25 average score (Attendance 95, Knowledge 90, Skills 90, Attitude 90).',
          links: [
            { label: 'View Certificate', url: 'https://drive.google.com/file/d/18qht0QLsYdc4mPVlT7X74DcoYyuVA3xN/view?usp=sharing' },
          ],
        },
        {
          id: 'ubsi-khs',
          year: '2023 - Present',
          category: 'EDUCATION',
          title: 'B.S. Information Technology (Semester 7) - GPA 4.00 / 4.00',
          issuer: 'Universitas Bina Sarana Informatika, Bekasi · Student ID 17230462',
          detail: '127 credits as of November 2026 transcript with all 42 completed courses graded A (Databases, Computer Networks, Routing & Switching, Web Programming, Cloud Computing, Machine Learning, IoT, Software Engineering). Est. graduation August 2027.',
          links: [
            { label: 'Transcript', url: 'https://drive.google.com/file/d/1mYxomMSz5UQmqec4pGNJpxhZCQbPR8g_/view?usp=sharing' },
          ],
        },
        {
          id: 'hmti-cert',
          year: 'Apr 2026',
          category: 'LEADERSHIP',
          title: 'HMTI Executive Board Certification',
          issuer: 'IT Student Association (HMTI) UBSI - Kaliabang Chapter',
          detail: 'Awarded for serving as Head of Human Resource Development (PSDM) during the 2025 board term.',
          links: [
            { label: 'View Document', url: 'https://drive.google.com/file/d/14Yx-GBGvvRh-q7z-7GWIEBBWa0GKyUlU/view?usp=sharing' },
          ],
        },
        {
          id: 'mtcna',
          year: 'Jan 2026',
          category: 'NETWORKING',
          title: 'MikroTik Certified Network Associate (MTCNA)',
          issuer: 'MikroTik (Mikrotikls SIA, Riga, Latvia) · Cert. 2601NA9711',
          detail: 'Valid for 3 years (January 2026 - January 2029), verifiable at mikrotik.com/certificates.',
          links: [
            { label: 'View Certificate', url: 'https://drive.google.com/file/d/18Jy-mk0KXWgKng14anXTG6i9NZbymkPt/view?usp=sharing' },
          ],
        },
        {
          id: 'jidoka-db',
          year: 'Dec 2024',
          category: 'DATABASE',
          title: 'Database Foundation Competency Certification',
          issuer: 'PT Jidoka System Indonesia & Universitas Bina Sarana Informatika',
          detail: 'Passed relational database design and administration competency exam with a score of 90.',
          links: [
            { label: 'View Certificate', url: 'https://drive.google.com/file/d/1WmC2dXhTLft-IbdRBNQB9CJWcapgpM1B/view?usp=sharing' },
          ],
        },
        {
          id: 'pcap-python',
          year: 'Jul 2024',
          category: 'PYTHON',
          title: 'PCAP: Programming Essentials in Python (Statement of Achievement)',
          issuer: 'Cisco Networking Academy & OpenEDG Python Institute · UBSI',
          detail: 'Course completion certificate for Python 3 with a Final Test score of 59/60 (98%), covering data structures, algorithms, functions, exception handling, modules & packages, file I/O, generators, and OOP fundamentals (Statement of Achievement, not the external PCAP-31-03 exam).',
          links: [
            { label: 'View Certificate', url: 'https://drive.google.com/file/d/1b5y-Zt2luUC3Kf2vvw4rUlXCcj7fyCj_/view?usp=sharing' },
          ],
        },
      ],
    },
    contact: {
      index: '05',
      eyebrow: 'CONTACT',
      title: 'Get in Touch',
      intro: 'Open to internships, junior roles, and project collaborations in IT Infrastructure, Backend/Web Development, Data & AI Automation, or HR & Administration.',
      availabilityNote: 'Based in Bekasi. Available for on-site (WFO) placement in Bekasi and Greater Jakarta (Jabodetabek), including shift schedules when required.',
      copyBtn: 'Copy',
      copiedEmail: 'Email address copied to clipboard.',
      copiedMessage: 'Formatted message copied to clipboard.',
      copyFailed: 'Automatic copy failed. Please copy manually.',
      whatsappLabel: 'Phone / WhatsApp',
      formTitle: 'Prepare a Message',
      formHelp: 'Fill in the form to open an email draft. If your device has no default mail app configured, copy the formatted text or send via WhatsApp.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name or company',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Share role details, schedule, or project context...',
      submitBtn: 'Open Email Draft',
      feedbackText: 'Email draft ready. If your mail client did not launch automatically, use either option below:',
      copyMessageBtn: 'Copy Message',
      whatsappFallbackBtn: 'Send via WhatsApp',
    },
    palette: {
      placeholder: 'Search projects, sections, or quick actions...',
      empty: 'No matching command found.',
      groupNav: 'SECTIONS',
      groupProjects: 'PROJECTS',
      groupActions: 'QUICK ACTIONS',
      actionToggleTheme: 'Toggle Theme (Light / Dark)',
      actionSwitchLang: 'Switch Language to Bahasa Indonesia (ID)',
      actionCopyEmail: 'Copy Email (ma9552905@gmail.com)',
      actionDownloadCvId: 'Open Indonesian CV (PDF)',
      actionDownloadCvEn: 'Open English CV (PDF)',
      closeHint: 'ESC to close',
    },
    footer: {
      copyright: '© 2026 Muhammad Amir Syarifuddin',
      colophon: 'Bekasi, Indonesia · Built with React, Tailwind & GitHub Pages',
      backToTop: 'Top ↑',
    },
  },
};
