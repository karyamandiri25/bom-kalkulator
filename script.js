// ==========================================
// KONFIGURASI UTAMA BENGKEL
// ==========================================
const NOMOR_WHATSAPP = "6281234567890"; // Ganti nomor WA Anda (diawali 62)
const NOMOR_WA_TAMPIL = "0812-3456-7890"; // Format tampilan di poster E-Catalog
const PIN_ADMIN = "123";                // PIN rahasia untuk membuka Panel Admin
const NAMA_BENGKEL_WATERMARK = "BENGKEL LAS KARYA MANDIRI";
const ALAMAT_SINGKAT = "Bandung & Sekitarnya • Gratis Survei Lokasi";

// Data awal bawaan (otomatis diisi ke Supabase jika tabel masih kosong pertama kali)
const DEFAULT_PRODUK = [
    {
        kode: "kanopi",
        nama: "Kanopi Carport / Teras",
        satuan_ukur: "Luas Area (m²)",
        gambar_penerapan: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80",
        gambar_hasil: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
    },
    {
        kode: "railing",
        nama: "Railing Tangga / Balkon",
        satuan_ukur: "Panjang Railing (meter)",
        gambar_penerapan: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
        gambar_hasil: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
    },
    {
        kode: "pagar",
        nama: "Pagar Minimalis / Sliding",
        satuan_ukur: "Luas Pagar (m²)",
        gambar_penerapan: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80",
        gambar_hasil: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=900&q=80"
    }
];

const DEFAULT_KATEGORI = [
    { id: "kat_1", produk: "kanopi", kode: "rangka", nama: "1. Material Rangka Utama" },
    { id: "kat_2", produk: "kanopi", kode: "atap", nama: "2. Material Penutup Atap" },
    { id: "kat_3", produk: "kanopi", kode: "finishing", nama: "3. Finishing & Jasa Pasang" },

    { id: "kat_4", produk: "railing", kode: "tiang", nama: "1. Tiang & Handrail Utama" },
    { id: "kat_5", produk: "railing", kode: "isian", nama: "2. Jari-Jari / Panel Tengah" },
    { id: "kat_6", produk: "railing", kode: "finishing", nama: "3. Finishing & Jasa Pasang" },

    { id: "kat_7", produk: "pagar", kode: "frame", nama: "1. Frame Utama Pagar" },
    { id: "kat_8", produk: "pagar", kode: "kisi", nama: "2. Kisi-Kisi / Motif Plat" },
    { id: "kat_9", produk: "pagar", kode: "aksesoris", nama: "3. Rel, Roda & Finishing" }
];

const DEFAULT_MATERIAL = [
    {
        id: "mat_1", produk: "kanopi", kategori: "rangka",
        nama_material: "Hollow Galvanis 4x6 (Tebal 1.2mm)", satuan: "batang", koefisien: 0.65, harga_satuan: 165000,
        img_komponen: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
        img_penerapan: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80",
        img_hasil: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "mat_2", produk: "kanopi", kategori: "atap",
        nama_material: "Atap Alderon Twinwall (Dingin & Kedap)", satuan: "m2", koefisien: 1.05, harga_satuan: 185000,
        img_komponen: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=600&q=80",
        img_penerapan: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80",
        img_hasil: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "mat_3", produk: "kanopi", kategori: "finishing",
        nama_material: "Cat Epoxy + Duco + Jasa Pasang", satuan: "m2", koefisien: 1, harga_satuan: 150000,
        img_komponen: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
        img_penerapan: "",
        img_hasil: ""
    },
    {
        id: "mat_4", produk: "railing", kategori: "tiang",
        nama_material: "Pipa Stainless Steel 304 (1.5 inch)", satuan: "batang", koefisien: 0.5, harga_satuan: 290000,
        img_komponen: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80",
        img_penerapan: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
        img_hasil: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "mat_5", produk: "railing", kategori: "isian",
        nama_material: "Kaca Tempered 8mm + Glass Clamp Stainless", satuan: "m2", koefisien: 0.9, harga_satuan: 480000,
        img_komponen: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
        img_penerapan: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
        img_hasil: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
    }
];

let daftarProduk = [];
let daftarKategori = [];
let daftarMaterial = [];
let daftarAturanKepatutan = [];
let daftarProyekCache = [];
let hasilBomSaatIni = [];
let peringatanAktifSaatIni = [];
let adminTerautentikasi = false;

// State Mode Edit di Panel Admin
let editProyekId = null;
let editProdukKode = null;
let editKategoriId = null;
let editMaterialId = null;
let editAturanId = null;

// Penampung Gambar Sementara (untuk Tambah & Edit)
let gambarProyekEstetik = "";
let imgDefaultPenerapan = "";
let imgDefaultHasil = "";
let matImgKomp = "";
let matImgPen = "";
let matImgHas = "";

// ==========================================
// 1. MANAJEMEN DATA SUPABASE
// ==========================================
async function muatSemuaData() {
    const dbStatus = document.getElementById('dbStatus');
    try {
        if (dbStatus) {
            dbStatus.style.color = "#f97316";
            dbStatus.textContent = "Menghubungkan ke database Supabase...";
        }

        const data = await SupabaseDB.fetchAllData();

        // Jika tabel Supabase masih kosong saat pertama kali dibuka, isi dengan data bawaan
        if (data.produk.length === 0) {
            for (const p of DEFAULT_PRODUK) await SupabaseDB.upsertProduk(p);
            for (const k of DEFAULT_KATEGORI) await SupabaseDB.upsertKategori(k);
            for (const m of DEFAULT_MATERIAL) await SupabaseDB.upsertMaterial(m);

            const seeded = await SupabaseDB.fetchAllData();
            daftarProduk = seeded.produk;
            daftarKategori = seeded.kategori;
            daftarMaterial = seeded.material;
            daftarAturanKepatutan = seeded.aturan;
        } else {
            daftarProduk = data.produk;
            daftarKategori = data.kategori;
            daftarMaterial = data.material;
            daftarAturanKepatutan = data.aturan;
        }

        perbaruiStatusDatabase();
    } catch (err) {
        console.error("Gagal memuat data dari Supabase:", err);
        if (dbStatus) {
            dbStatus.style.color = "#ef4444";
            dbStatus.textContent = "Gagal terhubung ke Supabase (Periksa URL / Anon Key di supabase-db.js)";
        }
    }
}

function perbaruiStatusDatabase() {
    const dbStatus = document.getElementById('dbStatus');
    if (dbStatus) {
        dbStatus.style.color = "#22c55e";
        dbStatus.textContent = `Ready..: ${daftarProduk.length} Produk • ${daftarMaterial.length} Material • ${daftarAturanKepatutan.length} Aturan Rakit`;
    }
}

function prosesKompresGambar(file, maxWidth, maxHeight, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            callback(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

// ==========================================
// 2. WADAH VISUALISASI PERAKITAN DINAMIS
// ==========================================
function siapkanWadahSimulatorVisual() {
    if (document.getElementById('bomVisualStage')) return;

    const styleEl = document.createElement('style');
    styleEl.textContent = `
        .sim-wrapper {
            background: #0b0d10;
            border: 1px solid #2d333d;
            border-radius: 10px;
            padding: 1.1rem;
            margin-bottom: 1.5rem;
        }
        .sim-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.9rem;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .sim-header h4 {
            font-size: 0.95rem;
            color: #f3f4f6;
            font-family: 'Montserrat', sans-serif;
        }
        .sim-status-pill {
            font-size: 0.74rem;
            background: rgba(249, 115, 22, 0.16);
            color: #f97316;
            padding: 0.25rem 0.7rem;
            border-radius: 50px;
            font-weight: 600;
        }
        .sim-step-label {
            font-size: 0.74rem;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            color: #9ca3af;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }
        .sim-components-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
            gap: 0.7rem;
            margin-bottom: 1rem;
        }
        .sim-comp-card {
            background: #141820;
            border: 1px solid #2d333d;
            border-radius: 8px;
            padding: 0.6rem;
            text-align: center;
            transition: all 0.25s ease;
        }
        .sim-comp-card.highlight {
            border-color: #f97316;
            box-shadow: 0 0 14px rgba(249, 115, 22, 0.25);
        }
        .sim-comp-card.warning-card {
            border-color: #ef4444;
            background: rgba(239, 68, 68, 0.08);
        }
        .sim-photo-slot {
            width: 100%;
            height: 88px;
            border-radius: 6px;
            background: #0d1015;
            border: 1px dashed #374151;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            margin-bottom: 0.45rem;
            color: #6b7280;
            font-size: 0.74rem;
        }
        .sim-photo-slot.has-photo {
            border-style: solid;
            border-color: #2d333d;
        }
        .sim-photo-slot img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .sim-comp-title {
            font-size: 0.73rem;
            color: #f97316;
            font-weight: 700;
            display: block;
        }
        .sim-comp-desc {
            font-size: 0.72rem;
            color: #e5e7eb;
            line-height: 1.25;
            display: block;
            margin-top: 3px;
        }
        .sim-stage-grid {
            display: grid;
            grid-template-columns: 1fr 1.25fr;
            gap: 0.8rem;
        }
        .sim-box {
            background: #141820;
            border: 1px solid #2d333d;
            border-radius: 8px;
            padding: 0.75rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .sim-stage-slot {
            width: 100%;
            height: 175px;
            border-radius: 6px;
            background: #0d1015;
            border: 1px dashed #374151;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            color: #6b7280;
            font-size: 0.8rem;
            text-align: center;
            padding: 0.5rem;
        }
        .sim-stage-slot.has-photo {
            border-style: solid;
            border-color: #2d333d;
            padding: 0;
        }
        .sim-stage-slot img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .sim-caption {
            margin-top: 0.55rem;
            font-size: 0.77rem;
            color: #9ca3af;
            line-height: 1.38;
        }
        .sim-caption strong { color: #f3f4f6; }

        /* Kotak Info Rekomendasi & Peringatan Kepatutan di Form Konsumen */
        .compat-hint-info {
            margin-top: 0.35rem;
            font-size: 0.76rem;
            color: #22c55e;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.28);
            padding: 0.38rem 0.65rem;
            border-radius: 6px;
            display: none;
        }
        .compat-warning-box {
            margin-top: 0.45rem;
            font-size: 0.79rem;
            color: #fecaca;
            background: rgba(220, 38, 38, 0.18);
            border: 1px solid #ef4444;
            padding: 0.55rem 0.75rem;
            border-radius: 6px;
            line-height: 1.4;
            display: none;
            animation: shakeWarn 0.3s ease;
        }
        .compat-warning-box strong {
            color: #fca5a5;
            display: block;
            margin-bottom: 0.2rem;
        }
        .btn-fix-compat {
            margin-top: 0.4rem;
            background: #f97316;
            color: #fff;
            border: none;
            padding: 0.28rem 0.65rem;
            border-radius: 4px;
            font-size: 0.74rem;
            font-weight: 600;
            cursor: pointer;
        }
        select.select-not-recommended {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.25);
        }
        @keyframes shakeWarn {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-4px); }
            75% { transform: translateX(4px); }
        }

        .empty-portfolio-box {
            grid-column: 1 / -1;
            text-align: center;
            padding: 3rem 1.5rem;
            background: #141820;
            border: 1px dashed #374151;
            border-radius: 10px;
            color: #9ca3af;
        }

        /* Modal Admin Tersembunyi */
        .admin-modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.86);
            backdrop-filter: blur(4px);
            z-index: 9999;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }
        .admin-modal-backdrop.open { display: flex; }
        .admin-modal {
            background: #1a1e24;
            border: 1px solid #374151;
            border-radius: 12px;
            width: 100%;
            max-width: 880px;
            max-height: 92vh;
            overflow-y: auto;
            padding: 1.5rem;
            color: #f3f4f6;
            box-shadow: 0 20px 45px rgba(0,0,0,0.7);
        }
        .admin-modal-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #2d333d;
            padding-bottom: 0.85rem;
            margin-bottom: 1rem;
        }
        .admin-close-btn {
            background: #2d333d;
            border: none;
            color: #fff;
            width: 32px;
            height: 32px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 1.1rem;
        }
        .admin-tabs {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.4rem;
            margin-bottom: 1.2rem;
        }
        .admin-tab-btn {
            padding: 0.6rem 0.35rem;
            background: #0b0d10;
            border: 1px solid #2d333d;
            color: #9ca3af;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            font-size: 0.75rem;
            text-align: center;
        }
        .admin-tab-btn.active {
            background: #f97316;
            color: #fff;
            border-color: #f97316;
        }
        .admin-panel-section { display: none; }
        .admin-panel-section.active { display: block; }
        .admin-sub-box {
            background: #12151a;
            border: 1px solid #2d333d;
            border-radius: 8px;
            padding: 1rem;
            margin-bottom: 1rem;
            transition: border-color 0.25s ease;
        }
        .admin-sub-box.editing-active {
            border-color: #3b82f6;
            box-shadow: 0 0 18px rgba(59, 130, 246, 0.16);
        }
        .admin-sub-box h4 {
            color: #f97316;
            font-size: 0.92rem;
            margin-bottom: 0.75rem;
        }
        .admin-preview-img {
            width: 100%;
            max-height: 220px;
            object-fit: cover;
            border-radius: 8px;
            border: 1px solid #f97316;
            margin-top: 0.75rem;
            display: none;
        }
        .admin-thumb-mini {
            width: 44px;
            height: 34px;
            object-fit: cover;
            border-radius: 4px;
            border: 1px solid #374151;
            margin-right: 0.6rem;
            vertical-align: middle;
        }
        .admin-list-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #0b0d10;
            padding: 0.55rem 0.75rem;
            border-radius: 6px;
            border: 1px solid #2d333d;
            margin-top: 0.45rem;
            font-size: 0.81rem;
            gap: 0.6rem;
        }
        .admin-list-item.is-editing-row {
            border-color: #3b82f6;
            background: rgba(59, 130, 246, 0.1);
        }
        .admin-action-group {
            display: flex;
            align-items: center;
            gap: 0.35rem;
            flex-shrink: 0;
        }
        .btn-edit-sm {
            background: #2563eb;
            color: #fff;
            border: none;
            padding: 0.3rem 0.62rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.74rem;
            font-weight: 600;
        }
        .btn-edit-sm:hover {
            background: #1d4ed8;
        }
        .btn-danger-sm {
            background: #dc2626;
            color: #fff;
            border: none;
            padding: 0.3rem 0.62rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.74rem;
            font-weight: 600;
        }
        .btn-danger-sm:hover {
            background: #b91c1c;
        }
        .btn-cancel-edit {
            background: #374151;
            color: #f3f4f6;
            border: none;
            padding: 0.65rem 1rem;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.85rem;
            font-weight: 600;
            display: none;
        }
        .btn-cancel-edit:hover {
            background: #4b5563;
        }
        .edit-img-note {
            font-size: 0.73rem;
            color: #60a5fa;
            margin-top: 0.25rem;
            display: block;
        }

        /* Checklist Kepatutan Material di Admin */
        .compat-checklist-box {
            background: #0b0d10;
            border: 1px solid #2d333d;
            border-radius: 6px;
            padding: 0.75rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .compat-check-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #141820;
            padding: 0.5rem 0.7rem;
            border-radius: 6px;
            border: 1px solid #2d333d;
            cursor: pointer;
            font-size: 0.82rem;
        }
        .compat-check-row:hover {
            border-color: #f97316;
        }
        .compat-check-left {
            display: flex;
            align-items: center;
            gap: 0.55rem;
        }
        .compat-check-left input[type="checkbox"] {
            width: 17px;
            height: 17px;
            accent-color: #22c55e;
            cursor: pointer;
        }
        .badge-ok-mini {
            font-size: 0.7rem;
            background: rgba(34, 197, 94, 0.16);
            color: #22c55e;
            padding: 0.15rem 0.5rem;
            border-radius: 4px;
            font-weight: 600;
        }
        .badge-warn-mini {
            font-size: 0.7rem;
            background: rgba(239, 68, 68, 0.16);
            color: #f87171;
            padding: 0.15rem 0.5rem;
            border-radius: 4px;
            font-weight: 600;
        }

        /* Layout Generator E-Catalog Sosmed */
        .ecatalog-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.2rem;
            align-items: start;
        }
        .ecat-prompt-row {
            display: flex;
            gap: 0.5rem;
        }
        .ecat-prompt-row input {
            flex: 1;
            font-size: 0.95rem;
        }
        .btn-ai-gen {
            background: #f97316;
            color: #fff;
            border: none;
            padding: 0 1.1rem;
            border-radius: 6px;
            font-weight: 700;
            font-size: 0.85rem;
            cursor: pointer;
            white-space: nowrap;
            transition: all 0.2s;
            box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
        }
        .btn-ai-gen:hover {
            background: #ea580c;
            transform: translateY(-1px);
        }
        .ecat-ai-status {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.4rem;
            font-size: 0.75rem;
            color: #22c55e;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.28);
            padding: 0.45rem 0.7rem;
            border-radius: 6px;
            margin-top: 0.6rem;
        }
        .ecat-ai-status.loading {
            color: #f97316;
            background: rgba(249, 115, 22, 0.12);
            border-color: rgba(249, 115, 22, 0.35);
        }
        .ecatalog-canvas-wrap {
            background: #0b0d10;
            border: 1px solid #2d333d;
            border-radius: 8px;
            padding: 0.85rem;
            text-align: center;
        }
        .ecatalog-canvas-wrap canvas {
            width: 100%;
            max-width: 350px;
            height: auto;
            border-radius: 6px;
            border: 1px solid #374151;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5);
            display: block;
            margin: 0 auto;
        }
        .ecatalog-caption-box {
            width: 100%;
            min-height: 175px;
            background: #0b0d10;
            border: 1px solid #2d333d;
            border-radius: 6px;
            color: #e5e7eb;
            padding: 0.75rem;
            font-size: 0.82rem;
            font-family: 'Inter', sans-serif;
            line-height: 1.5;
            resize: vertical;
        }
        @media (max-width: 720px) {
            .sim-stage-grid, .admin-tabs, .ecatalog-grid { grid-template-columns: 1fr; }
        }
    `;
    document.head.appendChild(styleEl);

    const bomSummary = document.querySelector('.bom-summary');
    const tableWrap = document.querySelector('.table-wrap');

    const visualContainer = document.createElement('div');
    visualContainer.id = 'bomVisualStage';
    visualContainer.className = 'sim-wrapper';
    visualContainer.innerHTML = `
        <div class="sim-header">
            <h4>Visualisasi Perakitan Material</h4>
            <span class="sim-status-pill" id="simActiveAction">Belum ada komponen dipilih</span>
        </div>

        <div class="sim-step-label">Tahap 1: Gambar Komponen Terpilih</div>
        <div class="sim-components-grid" id="simComponentsGrid">
            <div class="sim-comp-card">
                <div class="sim-photo-slot">Kosong</div>
                <span class="sim-comp-title">Komponen</span>
                <span class="sim-comp-desc">Pilih Barang Jadi dahulu</span>
            </div>
        </div>

        <div class="sim-stage-grid">
            <div class="sim-box">
                <div class="sim-step-label">Tahap 2: Simulasi Penerapan</div>
                <div class="sim-stage-slot" id="slotPenerapan">Menunggu pilihan komponen...</div>
                <div class="sim-caption" id="txtPenerapan">Silakan pilih barang jadi dan material di sebelah kiri.</div>
            </div>
            <div class="sim-box">
                <div class="sim-step-label">Tahap 3: Simulasi Hasil Jadi</div>
                <div class="sim-stage-slot" id="slotHasilJadi">Menunggu pilihan komponen...</div>
                <div class="sim-caption" id="txtHasilJadi">Gambar hasil jadi akan tampil setelah material dipilih.</div>
            </div>
        </div>
    `;

    bomSummary.insertBefore(visualContainer, tableWrap);
}

// ==========================================
// 3. FORM BOM DINAMIS & VALIDASI KEPATUTAN RAKITAN
// ==========================================
function bangunFormBomDinamis() {
    const bomForm = document.getElementById('bomForm');
    if (!bomForm) return;

    bomForm.innerHTML = `
        <div class="form-group">
            <label for="produkJadi">1. Pilih Barang Jadi</label>
            <select id="produkJadi"></select>
        </div>

        <div id="dynamicCategoriesContainer"></div>

        <div class="form-row">
            <div class="form-group">
                <label for="ukuranBom" id="labelUkuran">Volume / Ukuran</label>
                <input type="number" id="ukuranBom" min="1" step="0.5" value="10" required>
            </div>
            <div class="form-group">
                <label for="namaPemesan">Nama Anda</label>
                <input type="text" id="namaPemesan" placeholder="Contoh: Bpk. Asep">
            </div>
        </div>
    `;

    const selectProduk = document.getElementById('produkJadi');
    selectProduk.innerHTML =
        `<option value="">-- Pilih Barang Jadi --</option>` +
        daftarProduk.map(p => `<option value="${p.kode}">${p.nama}</option>`).join('');

    selectProduk.addEventListener('change', () => {
        document.getElementById('simActiveAction').textContent = selectProduk.value
            ? "Silakan pilih komponen"
            : "Belum ada komponen dipilih";
        renderKategoriUntukProduk(selectProduk.value);
    });

    document.getElementById('ukuranBom').addEventListener('input', () => {
        hitungBOM();
    });

    renderKategoriUntukProduk("");
}

function renderKategoriUntukProduk(kodeProduk) {
    const container = document.getElementById('dynamicCategoriesContainer');
    const labelUkur = document.getElementById('labelUkuran');

    if (!kodeProduk) {
        labelUkur.textContent = "Volume / Ukuran";
        container.innerHTML = `
            <div class="form-group">
                <label>Komponen Material</label>
                <select disabled>
                    <option>-- Pilih Barang Jadi Terlebih Dahulu --</option>
                </select>
            </div>
        `;
        hitungBOM();
        return;
    }

    const produkObj = daftarProduk.find(p => p.kode === kodeProduk);
    labelUkur.textContent = produkObj?.satuan_ukur || "Volume / Ukuran";

    const kategoriProdukIni = daftarKategori.filter(k => k.produk === kodeProduk);

    if (kategoriProdukIni.length === 0) {
        container.innerHTML = `
            <div class="form-group">
                <p style="font-size:0.84rem; color:#9ca3af;">Belum ada kategori komponen untuk produk ini. Tambahkan lewat Panel Admin.</p>
            </div>
        `;
        hitungBOM();
        return;
    }

    container.innerHTML = kategoriProdukIni.map(kat => {
        const listMat = daftarMaterial.filter(m => m.produk === kodeProduk && m.kategori === kat.kode);
        const opsiKosong = `<option value="">-- Kosong / Tidak Dipilih (Rp 0) --</option>`;
        const opsiMat = listMat.map(m =>
            `<option value="${m.id}" data-base-label="${m.nama_material} (${formatRupiah(m.harga_satuan)}/${m.satuan})">${m.nama_material} (${formatRupiah(m.harga_satuan)}/${m.satuan})</option>`
        ).join('');

        return `
            <div class="form-group" id="group_kat_${kat.kode}">
                <label for="sel_${kat.kode}">${kat.nama}</label>
                <select id="sel_${kat.kode}" class="dynamic-mat-select" data-kat-kode="${kat.kode}" data-kat-nama="${kat.nama}">
                    ${opsiKosong + opsiMat}
                </select>
                <div class="compat-hint-info" id="hint_${kat.kode}"></div>
                <div class="compat-warning-box" id="warn_${kat.kode}"></div>
            </div>
        `;
    }).join('');

    container.querySelectorAll('.dynamic-mat-select').forEach(sel => {
        sel.addEventListener('change', (e) => {
            const katKode = e.target.getAttribute('data-kat-kode');
            const katNama = e.target.getAttribute('data-kat-nama');
            document.getElementById('simActiveAction').textContent = e.target.value
                ? `${katNama} dipilih`
                : `${katNama} dikosongkan`;
            evaluasiKepatutanPilihan(kodeProduk, katKode);
            hitungBOM(katKode);
        });
    });

    evaluasiKepatutanPilihan(kodeProduk, "");
    hitungBOM();
}

function evaluasiKepatutanPilihan(kodeProduk, katYangBaruDiubah = "") {
    peringatanAktifSaatIni = [];
    const kategoriProdukIni = daftarKategori.filter(k => k.produk === kodeProduk);
    const aturanProdukIni = daftarAturanKepatutan.filter(a => a.produk === kodeProduk);

    const pilihanSaatIni = {};
    kategoriProdukIni.forEach(kat => {
        const sel = document.getElementById(`sel_${kat.kode}`);
        pilihanSaatIni[kat.kode] = sel ? sel.value : "";
    });

    kategoriProdukIni.forEach(katTarget => {
        const selTarget = document.getElementById(`sel_${katTarget.kode}`);
        const hintEl = document.getElementById(`hint_${katTarget.kode}`);
        const warnEl = document.getElementById(`warn_${katTarget.kode}`);
        if (!selTarget || !hintEl || !warnEl) return;

        const aturanAktifUntukTarget = aturanProdukIni.filter(a =>
            a.targetKategori === katTarget.kode &&
            pilihanSaatIni[a.triggerKategori] &&
            pilihanSaatIni[a.triggerKategori] === a.triggerMaterialId
        );

        Array.from(selTarget.options).forEach(opt => {
            if (!opt.value) return;
            const baseLabel = opt.getAttribute('data-base-label') || opt.textContent;
            opt.textContent = baseLabel;
        });

        selTarget.classList.remove('select-not-recommended');
        hintEl.style.display = 'none';
        warnEl.style.display = 'none';

        if (aturanAktifUntukTarget.length === 0) return;

        const semuaMatTarget = daftarMaterial.filter(m => m.produk === kodeProduk && m.kategori === katTarget.kode);
        const idDirekomendasikan = semuaMatTarget
            .filter(m => aturanAktifUntukTarget.every(rule => rule.allowedMaterialIds.includes(m.id)))
            .map(m => m.id);

        Array.from(selTarget.options).forEach(opt => {
            if (!opt.value) return;
            const baseLabel = opt.getAttribute('data-base-label');
            if (idDirekomendasikan.includes(opt.value)) {
                opt.textContent = `${baseLabel} — ✓ Direkomendasikan`;
            } else {
                opt.textContent = `${baseLabel} — ⚠️ Tidak Direkomendasikan`;
            }
        });

        const namaMatPatut = semuaMatTarget
            .filter(m => idDirekomendasikan.includes(m.id))
            .map(m => m.nama_material);

        if (namaMatPatut.length > 0) {
            hintEl.innerHTML = `✓ Pilihan yang patut/direkomendasikan: <strong>${namaMatPatut.join(', ')}</strong>`;
            hintEl.style.display = 'block';
        }

        const pilihanTargetSekarang = selTarget.value;
        if (pilihanTargetSekarang && !idDirekomendasikan.includes(pilihanTargetSekarang)) {
            const matDipilihObj = daftarMaterial.find(m => m.id === pilihanTargetSekarang);
            const aturanPelanggar = aturanAktifUntukTarget.find(rule => !rule.allowedMaterialIds.includes(pilihanTargetSekarang));
            const katPemicuObj = daftarKategori.find(k => k.kode === aturanPelanggar.triggerKategori);
            const matPemicuObj = daftarMaterial.find(m => m.id === aturanPelanggar.triggerMaterialId);

            const pesanCustom = aturanPelanggar.pesanPeringatan
                ? aturanPelanggar.pesanPeringatan
                : `"${matDipilihObj?.nama_material}" tidak direkomendasikan jika ${katPemicuObj?.nama} menggunakan "${matPemicuObj?.nama_material}".`;

            selTarget.classList.add('select-not-recommended');
            const idRekomendasiPertama = idDirekomendasikan[0] || "";

            warnEl.innerHTML = `
                <strong>⚠️ Peringatan: Pilihan Tidak Direkomendasikan!</strong>
                ${pesanCustom}
                ${idRekomendasiPertama ? `<br><button type="button" class="btn-fix-compat" onclick="terapkanPilihanRekomendasi('${katTarget.kode}', '${idRekomendasiPertama}')">Ganti ke Pilihan yang Direkomendasikan</button>` : ''}
            `;
            warnEl.style.display = 'block';

            peringatanAktifSaatIni.push({
                kategoriKode: katTarget.kode,
                kategoriNama: katTarget.nama,
                pesan: pesanCustom
            });

            if (katYangBaruDiubah === katTarget.kode) {
                alert(`PERINGATAN KEPATUTAN RAKITAN:\n\n${pesanCustom}`);
            }
        }
    });
}

window.terapkanPilihanRekomendasi = function(katKode, matId) {
    const sel = document.getElementById(`sel_${katKode}`);
    const kodeProduk = document.getElementById('produkJadi')?.value || "";
    if (!sel) return;
    sel.value = matId;
    evaluasiKepatutanPilihan(kodeProduk, katKode);
    hitungBOM(katKode);
};

function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}

function hitungBOM(kodeKategoriBaruDiubah = "") {
    siapkanWadahSimulatorVisual();

    const selectProduk = document.getElementById('produkJadi');
    const kodeProduk = selectProduk ? selectProduk.value : "";
    const produkObj = daftarProduk.find(p => p.kode === kodeProduk);
    const ukuran = parseFloat(document.getElementById('ukuranBom')?.value) || 0;

    document.getElementById('bomTitleTag').textContent = produkObj ? produkObj.nama : "Belum Dipilih";

    const tbody = document.getElementById('bomTableBody');
    const compGrid = document.getElementById('simComponentsGrid');
    const slotPenerapan = document.getElementById('slotPenerapan');
    const slotHasilJadi = document.getElementById('slotHasilJadi');

    tbody.innerHTML = "";
    hasilBomSaatIni = [];
    let grandTotal = 0;

    if (!kodeProduk) {
        compGrid.innerHTML = `
            <div class="sim-comp-card">
                <div class="sim-photo-slot">Kosong</div>
                <span class="sim-comp-title">Komponen</span>
                <span class="sim-comp-desc">Pilih Barang Jadi dahulu</span>
            </div>
        `;
        slotPenerapan.classList.remove('has-photo');
        slotHasilJadi.classList.remove('has-photo');
        slotPenerapan.textContent = "Menunggu pilihan komponen...";
        slotHasilJadi.textContent = "Menunggu pilihan komponen...";
        document.getElementById('txtPenerapan').textContent = "Pilih Barang Jadi dan material di sebelah kiri.";
        document.getElementById('txtHasilJadi').textContent = "Gambar hasil jadi akan tampil setelah material dipilih.";
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center; color:#9ca3af; padding:1.25rem;">
                    Silakan pilih <strong>1. Pilih Barang Jadi</strong> dan komponen material di sebelah kiri.
                </td>
            </tr>
        `;
        document.getElementById('totalHargaBom').textContent = "Rp 0";
        return;
    }

    const kategoriProdukIni = daftarKategori.filter(k => k.produk === kodeProduk);
    compGrid.innerHTML = "";

    let gambarPenerapanTerpilih = produkObj?.gambar_penerapan || "";
    let gambarHasilTerpilih = produkObj?.gambar_hasil || "";
    let daftarNamaKomponenTerpilih = [];

    kategoriProdukIni.forEach(kat => {
        const selEl = document.getElementById(`sel_${kat.kode}`);
        const matId = selEl ? selEl.value : "";
        const matObj = matId ? daftarMaterial.find(m => m.id === matId) : null;
        const adaWarning = peringatanAktifSaatIni.some(w => w.kategoriKode === kat.kode);

        const isHighlight = (kat.kode === kodeKategoriBaruDiubah && matObj) ? "highlight" : "";
        const warningClass = adaWarning ? "warning-card" : "";
        const slotHtml = (matObj && matObj.img_komponen)
            ? `<div class="sim-photo-slot has-photo"><img src="${matObj.img_komponen}" alt="${matObj.nama_material}"></div>`
            : `<div class="sim-photo-slot">${matObj ? 'Tanpa Gambar' : 'Kosong'}</div>`;

        compGrid.innerHTML += `
            <div class="sim-comp-card ${isHighlight} ${warningClass}">
                ${slotHtml}
                <span class="sim-comp-title">${kat.nama}</span>
                <span class="sim-comp-desc">
                    ${matObj ? matObj.nama_material : 'Kosong / Tidak dipilih'}
                    ${adaWarning ? '<br><strong style="color:#f87171;">⚠️ Tidak Direkomendasikan</strong>' : ''}
                </span>
            </div>
        `;

        if (!matObj) {
            tbody.innerHTML += `
                <tr style="opacity: 0.5;">
                    <td><span class="komponen-label">${kat.nama}</span></td>
                    <td><em>Kosong / Tidak dipilih</em></td>
                    <td>-</td>
                    <td class="right">Rp 0</td>
                </tr>
            `;
            return;
        }

        if (matObj.img_penerapan) gambarPenerapanTerpilih = matObj.img_penerapan;
        if (matObj.img_hasil) gambarHasilTerpilih = matObj.img_hasil;
        daftarNamaKomponenTerpilih.push(matObj.nama_material);

        const isDiskrit = ['batang', 'lembar', 'unit', 'set'].includes(matObj.satuan.toLowerCase());
        const qty = isDiskrit ? Math.ceil(ukuran * matObj.koefisien) : parseFloat((ukuran * matObj.koefisien).toFixed(1));
        const subtotal = qty * matObj.harga_satuan;
        grandTotal += subtotal;

        hasilBomSaatIni.push({
            produk: produkObj.nama,
            komponen: kat.nama,
            material: matObj.nama_material,
            qty: qty,
            satuan: matObj.satuan,
            hargaSatuan: matObj.harga_satuan,
            subtotal: subtotal,
            tidakDirekomendasikan: adaWarning
        });

        tbody.innerHTML += `
            <tr style="${adaWarning ? 'background: rgba(239,68,68,0.12);' : ''}">
                <td><span class="komponen-label">${kat.nama}</span></td>
                <td>
                    ${matObj.nama_material}
                    ${adaWarning ? '<br><small style="color:#f87171; font-weight:600;">⚠️ Kombinasi tidak direkomendasikan</small>' : ''}
                </td>
                <td><strong>${qty}</strong> ${matObj.satuan}</td>
                <td class="right">${formatRupiah(subtotal)}</td>
            </tr>
        `;
    });

    document.getElementById('totalHargaBom').textContent = formatRupiah(grandTotal);

    if (daftarNamaKomponenTerpilih.length === 0) {
        slotPenerapan.classList.remove('has-photo');
        slotHasilJadi.classList.remove('has-photo');
        slotPenerapan.textContent = "Menunggu pilihan komponen...";
        slotHasilJadi.textContent = "Menunggu pilihan komponen...";
        document.getElementById('txtPenerapan').textContent = "Pilih komponen material di sebelah kiri untuk melihat simulasi.";
        document.getElementById('txtHasilJadi').textContent = "Hasil jadi akan ditampilkan setelah komponen dipilih.";
    } else {
        if (gambarPenerapanTerpilih) {
            slotPenerapan.classList.add('has-photo');
            slotPenerapan.innerHTML = `<img src="${gambarPenerapanTerpilih}" alt="Simulasi Penerapan">`;
        } else {
            slotPenerapan.classList.remove('has-photo');
            slotPenerapan.textContent = "Gambar Penerapan belum diupload Admin";
        }
        document.getElementById('txtPenerapan').innerHTML = `Komponen terpasang: <strong>${daftarNamaKomponenTerpilih.join(' + ')}</strong>.`;

        if (gambarHasilTerpilih) {
            slotHasilJadi.classList.add('has-photo');
            slotHasilJadi.innerHTML = `<img src="${gambarHasilTerpilih}" alt="Simulasi Hasil Jadi">`;
        } else {
            slotHasilJadi.classList.remove('has-photo');
            slotHasilJadi.textContent = "Gambar Hasil Jadi belum diupload Admin";
        }
        document.getElementById('txtHasilJadi').innerHTML = `Estimasi <strong>${produkObj.nama}</strong> ukuran <strong>${ukuran}</strong>.`;
    }
}

// ==========================================
// 4. GALERI PORTOFOLIO PROYEK (SUPABASE)
// ==========================================
document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
});

function pasangEventFilterGaleri() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            document.querySelectorAll('.project-card').forEach(card => {
                card.classList.toggle('hide', filter !== 'all' && card.getAttribute('data-category') !== filter);
            });
        };
    });
}

async function muatProyekKustomGaleri() {
    const gridGaleri = document.querySelector('#galeri .grid-3');
    if (!gridGaleri) return;

    gridGaleri.innerHTML = `<p style="color:#9ca3af; text-align:center; grid-column:1/-1;">Memuat dokumentasi proyek dari database...</p>`;

    try {
        daftarProyekCache = await SupabaseDB.fetchProyek();
        gridGaleri.innerHTML = "";

        if (daftarProyekCache.length === 0) {
            gridGaleri.innerHTML = `
                <div class="empty-portfolio-box">
                    <p style="font-size:0.95rem; color:#e5e7eb; font-weight:600; margin-bottom:0.35rem;">Belum Ada Dokumentasi Proyek Dipublikasikan</p>
                    <p style="font-size:0.84rem;">Dokumentasi hasil pemasangan di lokasi klien akan tampil di sini setelah diunggah oleh Admin.</p>
                </div>
            `;
            return;
        }

        daftarProyekCache.slice().reverse().forEach(p => {
            const card = document.createElement('div');
            card.className = 'card project-card';
            card.setAttribute('data-category', p.kategori);
            card.innerHTML = `
                <div class="project-img" style="background-image: url('${p.gambarDataUrl}');">
                    <span class="tag">${p.labelKategori}</span>
                </div>
                <div class="project-info">
                    <h3>${p.judul}</h3>
                    <p>${p.deskripsi}</p>
                </div>
            `;
            gridGaleri.appendChild(card);
        });

        pasangEventFilterGaleri();
    } catch (err) {
        console.error("Gagal memuat galeri dari Supabase:", err);
        gridGaleri.innerHTML = `<p style="color:#ef4444; text-align:center; grid-column:1/-1;">Gagal memuat dokumentasi proyek dari Supabase.</p>`;
    }
}

// ==========================================
// 5. KIRIM WHATSAPP & DOWNLOAD CSV BOM
// ==========================================
document.getElementById('btnKirimBom').addEventListener('click', () => {
    const nama = document.getElementById('namaPemesan')?.value.trim() || "Calon Klien";
    const selectProduk = document.getElementById('produkJadi');
    const namaProduk = selectProduk?.options[selectProduk.selectedIndex]?.text || "";
    const ukuran = document.getElementById('ukuranBom')?.value || 0;
    const total = document.getElementById('totalHargaBom').textContent;

    if (!selectProduk?.value || hasilBomSaatIni.length === 0 || ukuran <= 0) {
        alert("Mohon pilih Barang Jadi, minimal satu komponen material, dan isi ukuran pekerjaan.");
        return;
    }

    if (peringatanAktifSaatIni.length > 0) {
        const lanjut = confirm(
            "Terdapat komponen yang ditandai TIDAK DIREKOMENDASIKAN pada rakitan Anda.\nApakah Anda tetap ingin mengirim estimasi ini untuk dikonsultasikan dengan admin bengkel?"
        );
        if (!lanjut) return;
    }

    let rincianTeks = hasilBomSaatIni.map((b, i) =>
        `${i + 1}. *${b.komponen}:* ${b.material} (${b.qty} ${b.satuan} = ${formatRupiah(b.subtotal)})${b.tidakDirekomendasikan ? ' ⚠️ _[Perlu Konsultasi Kepatutan]_' : ''}`
    ).join('\n');

    const pesan = `Halo ${NAMA_BENGKEL_WATERMARK}, saya *${nama}* ingin konsultasi pesanan dari simulasi BOM website:\n\n` +
                  `*Produk:* ${namaProduk}\n` +
                  `*Volume/Ukuran:* ${ukuran}\n\n` +
                  `*Rincian Bill of Materials (BOM):*\n${rincianTeks}\n\n` +
                  `*Total Estimasi:* ${total}\n\n` +
                  `Mohon info jadwal survei ke lokasi.`;

    window.open(`https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(pesan)}`, '_blank');
});

document.getElementById('btnDownloadCsv').addEventListener('click', () => {
    if (hasilBomSaatIni.length === 0) {
        alert("Belum ada rincian BOM yang dipilih untuk diunduh.");
        return;
    }
    const nama = (document.getElementById('namaPemesan')?.value.trim() || "Klien").replace(/\s+/g, '_');
    const header = "No,Produk_Jadi,Komponen,Spesifikasi_Material,Estimasi_Qty,Satuan,Harga_Satuan,Subtotal,Status_Kepatutan\n";
    const rows = hasilBomSaatIni.map((b, index) =>
        `${index + 1},"${b.produk}","${b.komponen}","${b.material}",${b.qty},"${b.satuan}",${b.hargaSatuan},${b.subtotal},"${b.tidakDirekomendasikan ? 'Tidak Direkomendasikan' : 'Sesuai Rekomendasi'}"`
    ).join('\n');

    const total = hasilBomSaatIni.reduce((acc, item) => acc + item.subtotal, 0);
    const footerRow = `\n,,,,,,TOTAL ESTIMASI,${total},`;

    const blob = new Blob([header + rows + footerRow], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `BOM_BengkelLas_${nama}.csv`;
    link.click();
});

// ==========================================
// 6. MESIN AI E-CATALOG GENERATOR (CRISP NATURAL LIGHTING + UNLIMITED)
// ==========================================
function wrapTeksCanvas(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = words[0] || '';
    for (let i = 1; i < words.length; i++) {
        const testLine = currentLine + ' ' + words[i];
        if (ctx.measureText(testLine).width < maxWidth) {
            currentLine = testLine;
        } else {
            lines.push(currentLine);
            currentLine = words[i];
        }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
}

function susunPromptGambarAi(teksInput, variasiKe = 0) {
    const q = (teksInput || "").toLowerCase();

    const sudutDanCahaya = [
        "three-quarter architectural exterior angle, crisp natural morning daylight, well-lit clear visibility",
        "front perspective architectural photography, bright soft daylight, vivid natural colors, clear details",
        "detailed craftsmanship close-up angle, bright natural sunlight, sharp focus, well-illuminated",
        "modern Indonesian residential architecture photography, sunny clear day, vibrant natural lighting",
        "wide architectural showcase shot, bright studio-grade natural daylight, crystal clear details"
    ];
    const angle = sudutDanCahaya[variasiKe % sudutDanCahaya.length];

    let subjekEn = "";
    if (q.includes("balkon")) {
        subjekEn = q.includes("kaca")
            ? "modern minimalist stainless steel and clear tempered glass balcony railing installed on a bright contemporary two-story house terrace"
            : "modern minimalist black hollow iron balcony railing with vertical steel bars installed on a bright contemporary house second floor balcony";
    } else if (q.includes("railing") || q.includes("handrail")) {
        subjekEn = q.includes("kaca")
            ? "modern minimalist stainless steel and clear tempered glass staircase railing inside a bright sunlit contemporary house"
            : "modern minimalist black powder-coated iron staircase railing installed on bright concrete stairs in a well-lit modern interior";
    } else if (q.includes("tangga putar")) {
        subjekEn = "modern industrial black steel spiral staircase with anti-slip steel steps inside a bright sunlit contemporary house";
    } else if (q.includes("tangga")) {
        subjekEn = "modern minimalist steel beam staircase with natural wood steps and black iron railing inside a bright sunlit modern home";
    } else if (q.includes("kanopi") || q.includes("canopy") || q.includes("carport")) {
        if (q.includes("kaca") || q.includes("solarflat") || q.includes("transparan")) {
            subjekEn = "modern minimalist steel carport canopy with clear glass roof attached to a bright contemporary house front facade";
        } else {
            subjekEn = "modern minimalist black hollow steel carport canopy roof installed over a bright residential house driveway";
        }
    } else if (q.includes("pagar") || q.includes("gerbang") || q.includes("sliding")) {
        if (q.includes("laser") || q.includes("cutting")) {
            subjekEn = "luxury modern black laser-cut perforated steel sliding front gate fence on a bright contemporary house entrance";
        } else if (q.includes("woodplank") || q.includes("kayu")) {
            subjekEn = "modern minimalist black steel frame sliding front gate combined with warm woodplank slats at a bright contemporary house";
        } else {
            subjekEn = "modern minimalist black hollow iron sliding front gate fence installed at a bright contemporary house entrance";
        }
    } else if (q.includes("teralis") || q.includes("jendela")) {
        subjekEn = "modern minimalist black iron security window grille bars installed on a bright contemporary house glass window";
    } else if (q.includes("mezzanine") || q.includes("wf")) {
        subjekEn = "modern industrial steel I-beam mezzanine floor structure with black steel railing inside a bright sunlit high-ceiling building";
    } else if (q.includes("booth") || q.includes("container")) {
        subjekEn = "modern custom matte black and bright orange steel container cafe booth kiosk with hydraulic serving window in daylight";
    } else {
        subjekEn = `custom architectural steel and iron fabrication of ${teksInput}, clean black powder coated welded steel structure installed on a bright modern building`;
    }

    return `${subjekEn}, ${angle}, photorealistic, architectural photography, 8k, no text, no watermark`;
}

function analisaDanGenerateAiOptimal(teksInput, variasiKe = 0) {
    const namaBersih = (teksInput || "").trim() || "Pagar Besi Balkon";
    const q = namaBersih.toLowerCase();

    const pakaiBalkon = q.includes("balkon");
    const pakaiStainless = q.includes("stainless") || q.includes("304");
    const pakaiKaca = q.includes("kaca") || q.includes("tempered");
    const pakaiLaser = q.includes("laser") || q.includes("cutting");
    const pakaiAlderon = q.includes("alderon");
    const pakaiSolarflat = q.includes("solarflat") || q.includes("transparan");
    const pakaiWoodplank = q.includes("woodplank") || q.includes("kayu") || q.includes("grc");
    const pakaiWF = q.includes("wf") || q.includes("baja");

    let poinSpesifikasi = [];
    let hargaMulai = "Harga Transparan & Bisa Custom";
    let subjudul = "Presisi, Kokoh & Bergaransi • Dikerjakan Tenaga Las Berpengalaman";
    let labelKategoriBadge = "REKOMENDASI AI • KONSTRUKSI BESI";

    const variasiHook = [
        "★ GRATIS SURVEI & KONSULTASI DESAIN",
        "★ MATERIAL SNI FULL & BERGARANSI",
        "★ PENGERJAAN CEPAT, RAPI & PRESISI",
        "★ BISA CUSTOM MODEL & UKURAN LOKASI"
    ];
    const badgePromo = variasiHook[variasiKe % variasiHook.length];

    if (pakaiBalkon || q.includes("railing") || q.includes("handrail")) {
        labelKategoriBadge = pakaiBalkon ? "PAGAR RAILING BALKON" : "RAILING TANGGA & BALKON";
        subjudul = pakaiKaca
            ? "Tampilan Mewah & Modern • Kaca Tempered Aman & Kokoh"
            : "Desain Minimalis Presisi • Pegangan Nyaman & Anti Karat";

        poinSpesifikasi = [
            pakaiStainless ? "Tiang & Handrail Pipa Stainless Steel 304 Anti Karat" : "Rangka Besi Hollow Galvanis SNI Tebal Anti Karat",
            pakaiKaca ? "Panel Kaca Tempered 8mm–10mm + Glass Clamp Stainless" : "Jari-Jari Vertikal/Horizontal Minimalis Rapat & Kokoh",
            pakaiWoodplank ? "Kombinasi Handrail Kayu Merbau Solid Finishing Halus" : "Sambungan Las Full & Gerinda Halus Tanpa Cacat",
            pakaiBalkon ? "Gratis Survei Ukur Area Balkon & Pemasangan di Lokasi" : "Gratis Survei Ukur Tangga & Konsultasi Desain"
        ];
        hargaMulai = pakaiKaca ? "Mulai Rp 950.000 / meter" : (pakaiStainless ? "Mulai Rp 650.000 / meter" : "Mulai Rp 450.000 / meter");
    } else if (q.includes("tangga")) {
        labelKategoriBadge = q.includes("putar") ? "TANGGA PUTAR BESI" : "TANGGA BESI MINIMALIS";
        subjudul = "Hemat Ruang, Konstruksi Kokoh & Pijakan Anti Licin";
        poinSpesifikasi = [
            q.includes("putar") ? "Tiang As Pipa Besi Tebal 3–4 Inch Konstruksi Stabil" : "Rangka Utama Kanal UNP / Hollow Besi Tebal SNI",
            "Pijakan Plat Bordes Kembang Anti Slip / Papan Kayu",
            "Dilengkapi Railing Pengaman & Cat Epoxy + Duco",
            "Gratis Survei Ukur Ketinggian Lantai & Pemasangan"
        ];
        hargaMulai = q.includes("putar") ? "Mulai Rp 3.500.000 / unit" : "Mulai Rp 1.250.000 / meter";
    } else if (q.includes("kanopi") || q.includes("canopy") || q.includes("carport") || q.includes("atap")) {
        labelKategoriBadge = "KANOPI CARPORT & TERAS";
        subjudul = pakaiSolarflat || pakaiKaca
            ? "Elegan, Terang Alami & Tahan Benturan Cuaca"
            : "Tahan Panas, Kedap Suara Hujan & Bergaransi Anti Bocor";

        poinSpesifikasi = [
            pakaiWF ? "Struktur Utama Baja WF 150 / Hollow Galvanis Tebal" : "Rangka Utama Besi Hollow Galvanis 4x6 / 5x10 SNI",
            pakaiSolarflat ? "Atap Solarflat Transparan 3mm Anti UV & Pecah"
                : pakaiKaca ? "Atap Kaca Tempered / Laminated Safety Glass"
                : pakaiAlderon ? "Atap Alderon Twinwall Berongga (Adem & Kedap Suara)"
                : "Pilihan Atap Alderon Twinwall, Spandek Pasir, atau Solarflat",
            "Cat Dasar Epoxy Anti Karat + Finishing Semprot Duco",
            "Gratis Survei Lokasi & Hitung Simulasi RAB Transparan"
        ];
        hargaMulai = (pakaiSolarflat || pakaiKaca) ? "Mulai Rp 750.000 / m²" : (pakaiAlderon ? "Mulai Rp 480.000 / m²" : "Mulai Rp 380.000 / m²");
    } else if (q.includes("pagar") || q.includes("gerbang") || q.includes("pintu") || q.includes("sliding")) {
        labelKategoriBadge = q.includes("sliding") ? "PAGAR SLIDING MINIMALIS" : "PAGAR & GERBANG RUMAH";
        subjudul = pakaiLaser
            ? "Motif Cutting Laser Eksklusif • Presisi Tinggi & Mewah"
            : "Keamanan Maksimal dengan Desain Fasad Modern";

        poinSpesifikasi = [
            "Frame Utama Besi Hollow Galvanis Tebal 1.4mm – 1.6mm",
            pakaiLaser ? "Panel Plat Besi Cutting Laser Motif Custom (Tebal 2mm)"
                : pakaiWoodplank ? "Kombinasi Kisi Besi & Woodplank GRC Serat Kayu"
                : "Kisi-Kisi Besi Hollow Rapat / Motif Minimalis Modern",
            "Rel Siku Besi Berat & Roda Bearing Halus Anti Macet",
            "Finishing Cat Epoxy + Duco + Gratis Pasang di Lokasi"
        ];
        hargaMulai = pakaiLaser ? "Mulai Rp 950.000 / m²" : "Mulai Rp 550.000 / m²";
    } else if (q.includes("teralis") || q.includes("jendela")) {
        labelKategoriBadge = "TERALIS JENDELA PENGAMAN";
        subjudul = "Perlindungan Ekstra Tanpa Mengurangi Estetika Ruangan";
        poinSpesifikasi = [
            "Frame Besi Siku / Plat Strip Presisi Sesuai Kusen Jendela",
            "Jeruji Besi Nako 10mm–12mm Solid Full Pengelasan",
            "Pilihan Motif Minimalis Garis, Klasik, atau Tempa",
            "Cat Anti Karat + Sekrup Pengunci Tersembunyi"
        ];
        hargaMulai = "Mulai Rp 320.000 / unit";
    } else if (q.includes("mezzanine") || q.includes("dak") || q.includes("wf")) {
        labelKategoriBadge = "KONSTRUKSI MEZZANINE BESI";
        subjudul = "Solusi Tambah Lantai Ruangan Cepat Tanpa Bongkar Rumah";
        poinSpesifikasi = [
            "Struktur Utama Baja WF / Kanal CNP & Hollow Tebal SNI",
            "Lantai Plat Bordes Besi / Papan Kalsifloor 20mm",
            "Perhitungan Beban Konstruksi Aman, Kuat & Tidak Membal",
            "Gratis Survei Struktur Lokasi & Konsultasi Layout"
        ];
        hargaMulai = "Mulai Rp 850.000 / m²";
    } else if (q.includes("booth") || q.includes("container") || q.includes("gerobak")) {
        labelKategoriBadge = "BOOTH CONTAINER USAHA";
        subjudul = "Custom Sesuai Kebutuhan Usaha • Kokoh & Siap Pakai";
        poinSpesifikasi = [
            "Rangka Besi Hollow Galvanis & Dinding Spandek / Plat Besi",
            "Jendela Hidrolik / Meja Saji Lipat & Instalasi Kelistrikan",
            "Finishing Cat Duco Bebas Pilih Warna Branding Usaha",
            "Pengerjaan Rapi, Presisi & Siap Kirim ke Lokasi"
        ];
        hargaMulai = "Mulai Rp 3.800.000 / unit";
    } else {
        poinSpesifikasi = [
            `Konstruksi ${namaBersih} Material Besi SNI Full Ketebalan`,
            "Pengelasan Full Kuat & Gerinda Finishing Halus",
            "Cat Dasar Epoxy Anti Karat + Cat Duco Pilihan Warna",
            "Gratis Survei Ukur & Konsultasi Desain Custom"
        ];
    }

    const daftarBulletWa = poinSpesifikasi.map(s => `✅ ${s}`).join('\n');
    const tagProduk = namaBersih.replace(/[^a-zA-Z0-9]/g, '');

    const captionSosmed =
`🔥 SPESIALIS PEMBUATAN ${namaBersih.toUpperCase()} — KOKOH, PRESISI & BERGARANSI 🔥

Ingin tampilan hunian atau tempat usaha makin estetik dan aman? ${NAMA_BENGKEL_WATERMARK} siap mengerjakan pesanan *${namaBersih}* secara custom sesuai ukuran lokasi Anda!

Spesifikasi & Keunggulan:
${daftarBulletWa}

💰 Estimasi Biaya: ${hargaMulai}
📐 GRATIS Survei Lokasi & Konsultasi Desain

📲 Info & Pemesanan WhatsApp: ${NOMOR_WA_TAMPIL}
📍 ${ALAMAT_SINGKAT}

#BengkelLas #${tagProduk} #KonstruksiBesi #MinimalisModern #JasaLas #InteriorEksterior #RumahMinimalis`;

    const promptAiEn = susunPromptGambarAi(namaBersih, variasiKe);
    const seedUnik = Math.floor((Date.now() % 100000) + Math.random() * 900000);
    const aiImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(promptAiEn)}?width=1080&height=780&seed=${seedUnik}&nologo=true&model=flux`;

    return {
        judul: namaBersih.toUpperCase(),
        subjudul,
        badgePromo,
        labelKategoriBadge,
        poinSpesifikasi,
        hargaMulai,
        aiImageUrl,
        seedUnik,
        captionSosmed
    };
}

function lukisLayoutPoster(ctx, W, H, isStory, opsi, imgObj, sedangLoading = false) {
    ctx.fillStyle = "#0b0d10";
    ctx.fillRect(0, 0, W, H);

    const areaFotoH = Math.round(H * 0.56);

    if (sedangLoading) {
        ctx.fillStyle = "#141820";
        ctx.fillRect(0, 0, W, areaFotoH);
        ctx.fillStyle = "#f97316";
        ctx.font = "bold 32px Montserrat, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("🤖 AI SEDANG MENGGAMBAR VISUAL...", W / 2, areaFotoH / 2 - 15);
        ctx.fillStyle = "#9ca3af";
        ctx.font = "500 22px Inter, sans-serif";
        ctx.fillText(`Membuat visual realistis: ${opsi.judul}`, W / 2, areaFotoH / 2 + 28);
    } else if (imgObj) {
        const scale = Math.max(W / imgObj.width, areaFotoH / imgObj.height);
        const drawW = imgObj.width * scale;
        const drawH = imgObj.height * scale;
        const drawX = (W - drawW) / 2;
        const drawY = (areaFotoH - drawH) / 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, areaFotoH);
        ctx.clip();
        ctx.filter = "brightness(1.08) contrast(1.06) saturate(1.10)";
        ctx.drawImage(imgObj, drawX, drawY, drawW, drawH);
        ctx.filter = "none";
        ctx.restore();
    }

    const gradFoto = ctx.createLinearGradient(0, areaFotoH * 0.68, 0, areaFotoH + 35);
    gradFoto.addColorStop(0, "rgba(11, 13, 16, 0)");
    gradFoto.addColorStop(0.75, "rgba(11, 13, 16, 0.72)");
    gradFoto.addColorStop(1, "#0b0d10");
    ctx.fillStyle = gradFoto;
    ctx.fillRect(0, areaFotoH * 0.68, W, (areaFotoH * 0.32) + 35);

    ctx.fillStyle = "rgba(17, 19, 23, 0.88)";
    ctx.fillRect(55, 55, W - 110, 74);
    ctx.fillStyle = "#f97316";
    ctx.fillRect(55, 55, 10, 74);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 28px Montserrat, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(NAMA_BENGKEL_WATERMARK, 88, 102);

    ctx.fillStyle = "#f97316";
    ctx.fillRect(W - 285, 70, 205, 44);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("E-CATALOG 2026", W - 182, 99);

    const cardY = areaFotoH - 75;
    const cardH = H - cardY - 60;
    ctx.fillStyle = "#151921";
    ctx.strokeStyle = "#2d333d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(55, cardY, W - 110, cardH, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f97316";
    ctx.fillRect(95, cardY, 180, 8);

    const badgeText = opsi.badgePromo || "★ GRATIS SURVEI & KONSULTASI";
    ctx.font = "bold 19px Inter, sans-serif";
    const badgeWidth = Math.min(ctx.measureText(badgeText).width + 48, W - 200);
    ctx.fillStyle = "rgba(249, 115, 22, 0.16)";
    ctx.beginPath();
    ctx.roundRect(95, cardY + 34, badgeWidth, 42, 20);
    ctx.fill();
    ctx.fillStyle = "#f97316";
    ctx.textAlign = "left";
    ctx.fillText(badgeText, 118, cardY + 61);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 48px Montserrat, sans-serif";
    const judulLines = wrapTeksCanvas(ctx, opsi.judul, W - 190);
    let curY = cardY + 134;
    judulLines.slice(0, 2).forEach(line => {
        ctx.fillText(line, 95, curY);
        curY += 58;
    });

    ctx.fillStyle = "#9ca3af";
    ctx.font = "500 23px Inter, sans-serif";
    ctx.fillText(opsi.subjudul, 95, curY + 4);
    curY += 48;

    ctx.strokeStyle = "#2d333d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(95, curY);
    ctx.lineTo(W - 95, curY);
    ctx.stroke();
    curY += 42;

    ctx.fillStyle = "#f97316";
    ctx.font = "700 22px Montserrat, sans-serif";
    ctx.fillText("SPESIFIKASI & KEUNGGULAN:", 95, curY);
    curY += 42;

    opsi.poinSpesifikasi.forEach(item => {
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.arc(108, curY - 8, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✓", 108, curY - 3);

        ctx.fillStyle = "#e5e7eb";
        ctx.font = "500 24px Inter, sans-serif";
        ctx.textAlign = "left";
        const teksSpec = item.length > 46 ? item.substring(0, 46) + "..." : item;
        ctx.fillText(teksSpec, 134, curY);
        curY += isStory ? 54 : 44;
    });

    const footerBoxY = cardY + cardH - 135;
    ctx.fillStyle = "#0b0d10";
    ctx.beginPath();
    ctx.roundRect(90, footerBoxY, W - 180, 102, 16);
    ctx.fill();

    ctx.fillStyle = "#9ca3af";
    ctx.font = "500 20px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("ESTIMASI HARGA:", 118, footerBoxY + 38);

    ctx.fillStyle = "#f97316";
    ctx.font = "800 30px Montserrat, sans-serif";
    ctx.fillText(opsi.hargaMulai, 118, footerBoxY + 78);

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.roundRect(W - 430, footerBoxY + 18, 315, 66, 12);
    ctx.fill();

    ctx.fillStyle = "#052e16";
    ctx.font = "800 24px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("WA: " + NOMOR_WA_TAMPIL, W - 272, footerBoxY + 59);
}

let imageObjAiTerakhir = null;
let requestAiToken = 0;

function renderPosterECatalog(opsi, regenerasiGambar = true) {
    const canvas = document.getElementById('ecatalogCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const isStory = opsi.format === "story";
    const W = 1080;
    const H = isStory ? 1920 : 1350;
    canvas.width = W;
    canvas.height = H;

    if (!regenerasiGambar && imageObjAiTerakhir) {
        lukisLayoutPoster(ctx, W, H, isStory, opsi, imageObjAiTerakhir, false);
        return;
    }

    const tokenSaatIni = ++requestAiToken;
    const statusBar = document.getElementById('ecatAiStatusBar');
    if (statusBar) {
        statusBar.classList.add('loading');
        statusBar.innerHTML = `<span>🤖 AI sedang membuat gambar baru (#${opsi.seedUnik}) untuk <strong>${opsi.judul}</strong>...</span>`;
    }

    lukisLayoutPoster(ctx, W, H, isStory, opsi, null, true);

    const gambarAi = new Image();
    gambarAi.crossOrigin = "anonymous";

    gambarAi.onload = () => {
        if (tokenSaatIni !== requestAiToken) return;
        imageObjAiTerakhir = gambarAi;
        lukisLayoutPoster(ctx, W, H, isStory, opsi, gambarAi, false);
        if (statusBar) {
            statusBar.classList.remove('loading');
            statusBar.innerHTML = `
                <span>✓ Selesai Digambar AI: <strong>${opsi.labelKategoriBadge}</strong></span>
                <span>Bebas Generate Ulang (Seed #${opsi.seedUnik})</span>
            `;
        }
    };

    gambarAi.onerror = () => {
        if (tokenSaatIni !== requestAiToken) return;
        if (statusBar) {
            statusBar.classList.remove('loading');
            statusBar.innerHTML = `<span>⚠️ Server AI padat, silakan klik <strong>Generate AI</strong> lagi.</span>`;
        }
        lukisLayoutPoster(ctx, W, H, isStory, opsi, null, false);
    };

    gambarAi.src = opsi.aiImageUrl;
}

// ==========================================
// 7. PANEL ADMIN WORKSHOP (PIN: 123) + SUPABASE CRUD + EDIT & KONFIRMASI HAPUS
// ==========================================
function siapkanModalAdminTersembunyi() {
    if (document.getElementById('hiddenAdminBackdrop')) return;

    const modalHtml = document.createElement('div');
    modalHtml.id = 'hiddenAdminBackdrop';
    modalHtml.className = 'admin-modal-backdrop';
    modalHtml.innerHTML = `
        <div class="admin-modal">
            <div class="admin-modal-head">
                <div>
                    <h3 style="font-size:1.1rem; color:#f97316;">Panel Admin Workshop (Supabase Cloud)</h3>
                    <small style="color:#9ca3af;">Kelola Portofolio, Rumus BOM, Aturan Kepatutan Perakitan & E-Catalog Sosmed</small>
                </div>
                <button type="button" class="admin-close-btn" id="btnCloseAdmin">&times;</button>
            </div>

            <div class="admin-tabs">
                <button type="button" class="admin-tab-btn active" data-tab="tabUploadProyek">1. Dokumentasi Proyek</button>
                <button type="button" class="admin-tab-btn" data-tab="tabProdukKategori">2. Produk & Kategori</button>
                <button type="button" class="admin-tab-btn" data-tab="tabTambahMaterial">3. Material & Visual</button>
                <button type="button" class="admin-tab-btn" data-tab="tabAturanKepatutan">4. Aturan Kepatutan</button>
                <button type="button" class="admin-tab-btn" data-tab="tabECatalogAi">5. E-Catalog Sosmed</button>
            </div>

            <!-- TAB 1: UPLOAD & EDIT DOKUMENTASI PROYEK -->
            <div id="tabUploadProyek" class="admin-panel-section active">
                <div class="admin-sub-box" id="boxFormProyek">
                    <h4 id="titleFormProyek">Upload Foto Proyek (Otomatis Disesuaikan Estetik)</h4>
                    <div class="form-group">
                        <label>Pilih Foto dari HP / Laptop</label>
                        <input type="file" id="adminFotoInput" accept="image/*">
                        <span class="edit-img-note" id="noteEditProyekImg" style="display:none;">Biarkan kosong jika tidak ingin mengganti foto proyek yang lama.</span>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Judul Proyek</label>
                            <input type="text" id="adminJudulProyek" placeholder="Contoh: Railing Tangga Kaca Tempered">
                        </div>
                        <div class="form-group">
                            <label>Kategori Filter Galeri</label>
                            <select id="adminKategoriProyek">
                                <option value="kanopi" data-label="Kanopi">Kanopi</option>
                                <option value="pagar" data-label="Pagar">Pagar</option>
                                <option value="railing" data-label="Railing & Teralis">Railing & Teralis</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Lokasi & Keterangan Singkat</label>
                        <input type="text" id="adminDescProyek" placeholder="Contoh: Lokasi: Dago Bandung • Pipa Stainless 304">
                    </div>
                    <img id="adminPreviewEstetik" class="admin-preview-img" alt="Preview Estetik">
                    <div class="action-buttons" style="margin-top:0.85rem;">
                        <button type="button" id="btnSimpanProyekAdmin" class="btn btn-primary" style="flex:1;">
                            Generate Estetik & Tampilkan di Portofolio
                        </button>
                        <button type="button" id="btnBatalEditProyek" class="btn-cancel-edit">
                            Batal Edit
                        </button>
                    </div>
                </div>
                <strong style="font-size:0.83rem; color:#9ca3af;">Daftar Dokumentasi Terpublikasi:</strong>
                <div id="listProyekAdmin"></div>
            </div>

            <!-- TAB 2: RUMUSKAN & EDIT PRODUK JADI & KATEGORI KOMPONEN -->
            <div id="tabProdukKategori" class="admin-panel-section">
                <div class="admin-sub-box" id="boxFormProduk">
                    <h4 id="titleFormProduk">+ Tambah Produk Jadi Baru</h4>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Nama Barang Jadi</label>
                            <input type="text" id="admNewProdukNama" placeholder="Contoh: Mezzanine Besi / Tangga Putar">
                        </div>
                        <div class="form-group">
                            <label>Label Satuan Ukuran</label>
                            <input type="text" id="admNewProdukSatuan" placeholder="Contoh: Luas Area (m²) / Tinggi (meter)">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Gambar Default Penerapan (Opsional)</label>
                            <input type="file" id="admNewProdukImgPenerapan" accept="image/*">
                            <span class="edit-img-note" id="noteEditProdPen" style="display:none;">Biarkan kosong untuk mempertahankan gambar lama.</span>
                        </div>
                        <div class="form-group">
                            <label>Gambar Default Hasil Jadi (Opsional)</label>
                            <input type="file" id="admNewProdukImgHasil" accept="image/*">
                            <span class="edit-img-note" id="noteEditProdHas" style="display:none;">Biarkan kosong untuk mempertahankan gambar lama.</span>
                        </div>
                    </div>
                    <div class="action-buttons">
                        <button type="button" id="btnAddProdukBaru" class="btn btn-primary" style="flex:1;">+ Simpan Produk Jadi</button>
                        <button type="button" id="btnBatalEditProduk" class="btn-cancel-edit">Batal Edit</button>
                    </div>
                    <div id="listProdukAdmin" style="margin-top:0.75rem;"></div>
                </div>

                <div class="admin-sub-box" id="boxFormKategori">
                    <h4 id="titleFormKategori">+ Tambah Kategori Komponen (Sesuai Peruntukan Produk)</h4>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Pilih Produk Jadi</label>
                            <select id="admKatProdukSelect"></select>
                        </div>
                        <div class="form-group">
                            <label>Nama Kategori Komponen</label>
                            <input type="text" id="admNewKatNama" placeholder="Contoh: A / B / C atau 1. Rangka Utama">
                        </div>
                    </div>
                    <div class="action-buttons">
                        <button type="button" id="btnAddKategoriBaru" class="btn btn-primary" style="flex:1;">+ Tambahkan Kategori Komponen</button>
                        <button type="button" id="btnBatalEditKategori" class="btn-cancel-edit">Batal Edit</button>
                    </div>
                    <div id="listKategoriAdmin" style="margin-top:0.75rem;"></div>
                </div>
            </div>

            <!-- TAB 3: TAMBAH & EDIT SPESIFIKASI MATERIAL & GAMBAR VISUAL -->
            <div id="tabTambahMaterial" class="admin-panel-section">
                <div class="admin-sub-box" id="boxFormMaterial">
                    <h4 id="titleFormMaterial">+ Tambah Nama & Spesifikasi Material Beserta Gambar Visual</h4>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Pilih Produk Jadi</label>
                            <select id="admMatProdukSelect"></select>
                        </div>
                        <div class="form-group">
                            <label>Pilih Kategori Komponen</label>
                            <select id="admMatKatSelect"></select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Nama & Spesifikasi Material</label>
                        <input type="text" id="admMatNama" placeholder="Contoh: Pipa Stainless Steel 304 (2 inch) Tebal 1.5mm">
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>Satuan Hitung (batang / m2 / lembar / unit)</label>
                            <input type="text" id="admMatSatuan" value="batang">
                        </div>
                        <div class="form-group">
                            <label>Koefisien Pemakaian per 1 Ukuran</label>
                            <input type="number" id="admMatKoef" step="0.05" value="0.6">
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Harga Satuan (Rp)</label>
                        <input type="number" id="admMatHarga" placeholder="Contoh: 320000">
                    </div>

                    <div class="form-group">
                        <label>1. Upload Gambar Komponen (Tampil di Tahap 1)</label>
                        <input type="file" id="admMatFileKomponen" accept="image/*">
                        <span class="edit-img-note" id="noteEditMatKomp" style="display:none;">Biarkan kosong jika tidak ingin mengganti gambar komponen lama.</span>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>2. Upload Gambar Penerapan / Perakitan (Tahap 2)</label>
                            <input type="file" id="admMatFilePenerapan" accept="image/*">
                            <span class="edit-img-note" id="noteEditMatPen" style="display:none;">Biarkan kosong untuk mempertahankan gambar lama.</span>
                        </div>
                        <div class="form-group">
                            <label>3. Upload Gambar Hasil Jadi (Tahap 3)</label>
                            <input type="file" id="admMatFileHasil" accept="image/*">
                            <span class="edit-img-note" id="noteEditMatHas" style="display:none;">Biarkan kosong untuk mempertahankan gambar lama.</span>
                        </div>
                    </div>

                    <div class="action-buttons">
                        <button type="button" id="btnSimpanMaterialAdmin" class="btn btn-primary" style="flex:1;">
                            + Simpan Material & Gambar Visual
                        </button>
                        <button type="button" id="btnBatalEditMaterial" class="btn-cancel-edit">
                            Batal Edit
                        </button>
                        <button type="button" id="btnExportCsvAdmin" class="btn btn-outline">
                            Export Data ke CSV
                        </button>
                    </div>
                </div>

                <strong style="font-size:0.83rem; color:#9ca3af;">Daftar Material & Visual Tersimpan:</strong>
                <div id="listMaterialAdmin"></div>
            </div>

            <!-- TAB 4: PERUMUSAN & EDIT KEPATUTAN RAKITAN MATERIAL -->
            <div id="tabAturanKepatutan" class="admin-panel-section">
                <div class="admin-sub-box" id="boxFormAturan">
                    <h4 id="titleFormAturan">Rumuskan Kepatutan Pilihan Material (Contoh: Jika A pilih 2 → B hanya patut 2 & 3)</h4>
                    <p style="font-size:0.8rem; color:#9ca3af; margin-bottom:0.85rem;">
                        Tentukan pasangan komponen yang patut dipilih konsumen. Jika konsumen memilih opsi yang <strong>tidak dicentang</strong>, sistem otomatis menampilkan peringatan <em>"Tidak Direkomendasikan"</em>.
                    </p>

                    <div class="form-group">
                        <label>1. Pilih Barang Jadi</label>
                        <select id="admRuleProdukSelect"></select>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>2. Jika pada Kategori Pemicu (Misal: A)</label>
                            <select id="admRuleTriggerKatSelect"></select>
                        </div>
                        <div class="form-group">
                            <label>3. Konsumen Memilih Material (Misal: 2)</label>
                            <select id="admRuleTriggerMatSelect"></select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>4. Maka pada Kategori Target (Misal: B atau C)</label>
                        <select id="admRuleTargetKatSelect"></select>
                    </div>

                    <div class="form-group">
                        <label>5. Centang Material Target yang PATUT / DIREKOMENDASIKAN (Yang tidak dicentang akan memunculkan peringatan)</label>
                        <div id="admRuleAllowedChecklist" class="compat-checklist-box">
                            <span style="font-size:0.8rem; color:#9ca3af;">Pilih Kategori Target terlebih dahulu...</span>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>6. Pesan Peringatan Jika Konsumen Memilih Opsi Tidak Direkomendasikan (Opsional)</label>
                        <input type="text" id="admRuleWarningMsg" placeholder="Contoh: Tidak direkomendasikan karena spesifikasi kurang seimbang dengan pilihan A.">
                    </div>

                    <div class="action-buttons">
                        <button type="button" id="btnSimpanAturanKepatutan" class="btn btn-primary" style="flex:1;">
                            + Simpan Rumus Kepatutan Perakitan
                        </button>
                        <button type="button" id="btnBatalEditAturan" class="btn-cancel-edit">
                            Batal Edit
                        </button>
                    </div>
                </div>

                <strong style="font-size:0.83rem; color:#9ca3af;">Daftar Aturan Kepatutan Aktif:</strong>
                <div id="listAturanAdmin"></div>
            </div>

            <!-- TAB 5: AI GENERATE E-CATALOG SOSMED -->
            <div id="tabECatalogAi" class="admin-panel-section">
                <div class="admin-sub-box">
                    <h4>AI Generator E-Catalog Sosmed (Unlimited Generate Gambar & Teks AI)</h4>
                    <div class="ecatalog-grid">
                        <div>
                            <div class="form-group">
                                <label>Produk / Jasa Konstruksi yang Ingin Dipromosikan</label>
                                <div class="ecat-prompt-row">
                                    <input type="text" id="ecatPromptInput" list="ecatSaranList" placeholder="Ketik bebas: Pagar Besi Balkon / Kanopi Alderon / Tangga Putar..." value="Pagar Besi Balkon">
                                    <button type="button" id="btnTriggerAiEcat" class="btn-ai-gen">✨ Generate AI</button>
                                </div>
                                <div class="ecat-ai-status" id="ecatAiStatusBar">
                                    <span>AI Siap • Klik Generate AI tanpa batas untuk membuat gambar baru</span>
                                </div>
                                <datalist id="ecatSaranList">
                                    <option value="Pagar Besi Balkon Minimalis">
                                    <option value="Railing Tangga Kaca Tempered">
                                    <option value="Kanopi Alderon Twinwall">
                                    <option value="Kanopi Kaca Solarflat">
                                    <option value="Pagar Cutting Laser Minimalis">
                                    <option value="Pagar Sliding Woodplank">
                                    <option value="Tangga Putar Besi">
                                    <option value="Mezzanine Konstruksi Baja WF">
                                    <option value="Teralis Jendela Pengaman">
                                    <option value="Booth Container Usaha">
                                </datalist>
                            </div>

                            <div class="form-group">
                                <label>Format Ukuran Poster Sosial Media</label>
                                <select id="ecatFormatSelect">
                                    <option value="feed">Feed Instagram / Facebook (1080 × 1350)</option>
                                    <option value="story">Story IG / Status WhatsApp (1080 × 1920)</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Caption & Hashtag Promosi (Otomatis Dibuat AI)</label>
                                <textarea id="ecatCaptionOutput" class="ecatalog-caption-box" readonly></textarea>
                            </div>

                            <div class="action-buttons">
                                <button type="button" id="btnDownloadECatalog" class="btn btn-primary">
                                    Download E-Catalog (.PNG)
                                </button>
                                <button type="button" id="btnCopyCaptionEcat" class="btn btn-outline">
                                    Salin Caption Sosmed
                                </button>
                            </div>
                        </div>

                        <div class="ecatalog-canvas-wrap">
                            <span style="display:block; font-size:0.75rem; color:#9ca3af; margin-bottom:0.5rem;">
                                Hasil Lukisan AI (Bebas klik <strong>Generate AI</strong> berkali-kali untuk variasi baru)
                            </span>
                            <canvas id="ecatalogCanvas"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modalHtml);

    // Tab Navigation
    modalHtml.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            modalHtml.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
            modalHtml.querySelectorAll('.admin-panel-section').forEach(s => s.classList.remove('active'));
            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-tab');
            document.getElementById(targetTab).classList.add('active');
            sinkronDropdownAdmin();
            if (targetTab === 'tabECatalogAi') {
                jalankanGenerateAiECatalog(false);
            }
        });
    });

    document.getElementById('btnCloseAdmin').addEventListener('click', () => {
        modalHtml.classList.remove('open');
    });

    // --- LOGIKA TAB 1: UPLOAD & EDIT DOKUMENTASI PROYEK ESTETIK (SUPABASE) ---
    document.getElementById('adminFotoInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const targetW = 960;
                const targetH = 600;
                canvas.width = targetW;
                canvas.height = targetH;
                const ctx = canvas.getContext('2d');

                const scale = Math.max(targetW / img.width, targetH / img.height);
                const w = img.width * scale;
                const h = img.height * scale;
                const x = (targetW - w) / 2;
                const y = (targetH - h) / 2;

                ctx.filter = "contrast(1.14) saturate(1.18) brightness(1.04)";
                ctx.drawImage(img, x, y, w, h);
                ctx.filter = "none";

                const grad = ctx.createRadialGradient(targetW / 2, targetH / 2, targetW * 0.28, targetW / 2, targetH / 2, targetW * 0.72);
                grad.addColorStop(0, "rgba(0,0,0,0)");
                grad.addColorStop(1, "rgba(11,13,16,0.55)");
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, targetW, targetH);

                ctx.fillStyle = "rgba(17, 19, 23, 0.85)";
                ctx.fillRect(targetW - 315, targetH - 48, 298, 34);
                ctx.fillStyle = "#f97316";
                ctx.fillRect(targetW - 315, targetH - 48, 5, 34);

                ctx.fillStyle = "#f3f4f6";
                ctx.font = "bold 13px sans-serif";
                ctx.textAlign = "left";
                ctx.fillText(NAMA_BENGKEL_WATERMARK, targetW - 300, targetH - 26);

                gambarProyekEstetik = canvas.toDataURL('image/jpeg', 0.82);
                const prev = document.getElementById('adminPreviewEstetik');
                prev.src = gambarProyekEstetik;
                prev.style.display = "block";
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });

    document.getElementById('btnSimpanProyekAdmin').addEventListener('click', async () => {
        const judul = document.getElementById('adminJudulProyek').value.trim();
        const katSel = document.getElementById('adminKategoriProyek');
        const kategori = katSel.value;
        const labelKategori = katSel.options[katSel.selectedIndex].getAttribute('data-label');
        const deskripsi = document.getElementById('adminDescProyek').value.trim() || "Dokumentasi pemasangan di lokasi klien.";

        if (!gambarProyekEstetik || !judul) {
            alert("Mohon pilih foto dan isi judul proyek.");
            return;
        }

        const btn = document.getElementById('btnSimpanProyekAdmin');
        const teksAsli = btn.textContent;
        btn.disabled = true;
        btn.textContent = "Menyimpan ke Supabase...";

        try {
            const isEdit = editProyekId !== null;
            const itemProyek = {
                id: isEdit ? String(editProyekId) : String(Date.now()),
                judul,
                kategori,
                labelKategori,
                deskripsi,
                gambarDataUrl: gambarProyekEstetik
            };

            await SupabaseDB.upsertProyek(itemProyek);
            resetFormProyekAdmin();
            await muatProyekKustomGaleri();
            renderDaftarAdmin();
            alert(isEdit ? "Perubahan dokumentasi proyek berhasil disimpan ke Supabase!" : "Dokumentasi proyek berhasil dipublikasikan ke Supabase!");
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan dokumentasi proyek ke Supabase.");
        } finally {
            btn.disabled = false;
            if (editProyekId === null) btn.textContent = "Generate Estetik & Tampilkan di Portofolio";
            else btn.textContent = teksAsli;
        }
    });

    document.getElementById('btnBatalEditProyek').addEventListener('click', () => {
        resetFormProyekAdmin();
        renderDaftarAdmin();
    });

    // --- LOGIKA TAB 2: TAMBAH & EDIT PRODUK JADI & KATEGORI KOMPONEN (SUPABASE) ---
    document.getElementById('admNewProdukImgPenerapan').addEventListener('change', (e) => {
        if (e.target.files[0]) prosesKompresGambar(e.target.files[0], 700, 450, (url) => { imgDefaultPenerapan = url; });
    });
    document.getElementById('admNewProdukImgHasil').addEventListener('change', (e) => {
        if (e.target.files[0]) prosesKompresGambar(e.target.files[0], 800, 500, (url) => { imgDefaultHasil = url; });
    });

    document.getElementById('btnAddProdukBaru').addEventListener('click', async () => {
        const nama = document.getElementById('admNewProdukNama').value.trim();
        const satuan_ukur = document.getElementById('admNewProdukSatuan').value.trim() || "Luas / Ukuran (m²)";
        if (!nama) {
            alert("Mohon isi Nama Barang Jadi.");
            return;
        }

        const btn = document.getElementById('btnAddProdukBaru');
        btn.disabled = true;
        btn.textContent = "Menyimpan ke Supabase...";

        try {
            const isEdit = editProdukKode !== null;
            const itemProduk = {
                kode: isEdit ? editProdukKode : "prod_" + Date.now(),
                nama,
                satuan_ukur,
                gambar_penerapan: imgDefaultPenerapan,
                gambar_hasil: imgDefaultHasil
            };

            await SupabaseDB.upsertProduk(itemProduk);

            if (isEdit) {
                const idx = daftarProduk.findIndex(p => p.kode === editProdukKode);
                if (idx !== -1) daftarProduk[idx] = itemProduk;
            } else {
                daftarProduk.push(itemProduk);
            }

            perbaruiStatusDatabase();
            resetFormProdukAdmin();
            bangunFormBomDinamis();
            sinkronDropdownAdmin();
            renderDaftarAdmin();
            alert(isEdit ? "Perubahan Produk Jadi berhasil disimpan ke Supabase!" : "Produk Jadi baru berhasil ditambahkan ke Supabase!");
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan Produk Jadi ke Supabase.");
        } finally {
            btn.disabled = false;
            btn.textContent = "+ Simpan Produk Jadi";
        }
    });

    document.getElementById('btnBatalEditProduk').addEventListener('click', () => {
        resetFormProdukAdmin();
        renderDaftarAdmin();
    });

    document.getElementById('btnAddKategoriBaru').addEventListener('click', async () => {
        const produk = document.getElementById('admKatProdukSelect').value;
        const nama = document.getElementById('admNewKatNama').value.trim();
        if (!produk || !nama) {
            alert("Mohon pilih Produk Jadi dan isi Nama Kategori Komponen.");
            return;
        }

        const btn = document.getElementById('btnAddKategoriBaru');
        btn.disabled = true;
        btn.textContent = "Menyimpan ke Supabase...";

        try {
            const isEdit = editKategoriId !== null;
            if (isEdit) {
                const idx = daftarKategori.findIndex(k => k.id === editKategoriId);
                if (idx !== -1) {
                    const katLama = daftarKategori[idx];
                    const katBaru = { ...katLama, produk, nama };
                    await SupabaseDB.upsertKategori(katBaru);

                    // Jika produk induknya ikut diubah saat edit, perbarui relasi material di Supabase
                    if (katLama.produk !== produk) {
                        for (const m of daftarMaterial) {
                            if (m.produk === katLama.produk && m.kategori === katLama.kode) {
                                m.produk = produk;
                                await SupabaseDB.upsertMaterial(m);
                            }
                        }
                    }
                    daftarKategori[idx] = katBaru;
                }
            } else {
                const kode = "kat_" + Date.now();
                const katBaru = { id: kode, produk, kode, nama };
                await SupabaseDB.upsertKategori(katBaru);
                daftarKategori.push(katBaru);
            }

            resetFormKategoriAdmin();
            bangunFormBomDinamis();
            sinkronDropdownAdmin();
            renderDaftarAdmin();
            alert(isEdit ? "Perubahan Kategori Komponen berhasil disimpan ke Supabase!" : "Kategori Komponen berhasil ditambahkan ke Supabase!");
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan Kategori Komponen ke Supabase.");
        } finally {
            btn.disabled = false;
            btn.textContent = "+ Tambahkan Kategori Komponen";
        }
    });

    document.getElementById('btnBatalEditKategori').addEventListener('click', () => {
        resetFormKategoriAdmin();
        renderDaftarAdmin();
    });

    // --- LOGIKA TAB 3: TAMBAH & EDIT MATERIAL + UPLOAD 3 GAMBAR VISUAL (SUPABASE) ---
    document.getElementById('admMatFileKomponen').addEventListener('change', (e) => {
        if (e.target.files[0]) prosesKompresGambar(e.target.files[0], 500, 350, (url) => { matImgKomp = url; });
    });
    document.getElementById('admMatFilePenerapan').addEventListener('change', (e) => {
        if (e.target.files[0]) prosesKompresGambar(e.target.files[0], 700, 450, (url) => { matImgPen = url; });
    });
    document.getElementById('admMatFileHasil').addEventListener('change', (e) => {
        if (e.target.files[0]) prosesKompresGambar(e.target.files[0], 800, 500, (url) => { matImgHas = url; });
    });

    document.getElementById('admMatProdukSelect').addEventListener('change', (e) => {
        perbaruiDropdownKategoriMaterialAdmin(e.target.value);
    });

    document.getElementById('btnSimpanMaterialAdmin').addEventListener('click', async () => {
        const produk = document.getElementById('admMatProdukSelect').value;
        const kategori = document.getElementById('admMatKatSelect').value;
        const nama_material = document.getElementById('admMatNama').value.trim();
        const satuan = document.getElementById('admMatSatuan').value.trim() || "batang";
        const koefisien = parseFloat(document.getElementById('admMatKoef').value) || 1;
        const harga_satuan = parseFloat(document.getElementById('admMatHarga').value) || 0;

        if (!produk || !kategori || !nama_material || harga_satuan <= 0) {
            alert("Mohon lengkapi Produk, Kategori Komponen, Nama Material, dan Harga Satuan.");
            return;
        }

        const btn = document.getElementById('btnSimpanMaterialAdmin');
        btn.disabled = true;
        btn.textContent = "Menyimpan ke Supabase...";

        try {
            const isEdit = editMaterialId !== null;
            const itemMaterial = {
                id: isEdit ? editMaterialId : "mat_" + Date.now(),
                produk,
                kategori,
                nama_material,
                satuan,
                koefisien,
                harga_satuan,
                img_komponen: matImgKomp,
                img_penerapan: matImgPen,
                img_hasil: matImgHas
            };

            await SupabaseDB.upsertMaterial(itemMaterial);

            if (isEdit) {
                const idx = daftarMaterial.findIndex(m => m.id === editMaterialId);
                if (idx !== -1) daftarMaterial[idx] = itemMaterial;
            } else {
                daftarMaterial.push(itemMaterial);
            }

            perbaruiStatusDatabase();
            resetFormMaterialAdmin();
            bangunFormBomDinamis();
            sinkronDropdownAdmin();
            renderDaftarAdmin();
            alert(isEdit ? "Perubahan Spesifikasi Material & Visual berhasil disimpan ke Supabase!" : "Spesifikasi Material & Gambar Visual berhasil disimpan ke Supabase!");
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan Material ke Supabase.");
        } finally {
            btn.disabled = false;
            btn.textContent = "+ Simpan Material & Gambar Visual";
        }
    });

    document.getElementById('btnBatalEditMaterial').addEventListener('click', () => {
        resetFormMaterialAdmin();
        renderDaftarAdmin();
    });

    document.getElementById('btnExportCsvAdmin').addEventListener('click', () => {
        const header = "produk,kategori,nama_material,satuan,koefisien,harga_satuan\n";
        const rows = daftarMaterial.map(m =>
            `${m.produk},${m.kategori},"${m.nama_material}",${m.satuan},${m.koefisien},${m.harga_satuan}`
        ).join('\n');
        const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "database.csv";
        link.click();
    });

    // --- LOGIKA TAB 4: ATURAN KEPATUTAN PERAKITAN (SUPABASE) ---
    document.getElementById('admRuleProdukSelect').addEventListener('change', (e) => {
        sinkronDropdownAturanAdmin(e.target.value);
    });
    document.getElementById('admRuleTriggerKatSelect').addEventListener('change', () => {
        perbaruiMaterialPemicuAturanAdmin();
        perbaruiChecklistTargetAturanAdmin();
    });
    document.getElementById('admRuleTargetKatSelect').addEventListener('change', () => {
        perbaruiChecklistTargetAturanAdmin();
    });

    document.getElementById('btnSimpanAturanKepatutan').addEventListener('click', async () => {
        const produk = document.getElementById('admRuleProdukSelect').value;
        const triggerKategori = document.getElementById('admRuleTriggerKatSelect').value;
        const triggerMaterialId = document.getElementById('admRuleTriggerMatSelect').value;
        const targetKategori = document.getElementById('admRuleTargetKatSelect').value;
        const pesanPeringatan = document.getElementById('admRuleWarningMsg').value.trim();

        if (!produk || !triggerKategori || !triggerMaterialId || !targetKategori) {
            alert("Mohon lengkapi Produk, Kategori Pemicu, Material Pemicu, dan Kategori Target.");
            return;
        }
        if (triggerKategori === targetKategori) {
            alert("Kategori Target harus berbeda dari Kategori Pemicu (misalnya A ke B, atau A ke C).");
            return;
        }

        const checkedBoxes = document.querySelectorAll('#admRuleAllowedChecklist input[type="checkbox"]:checked');
        const allowedMaterialIds = Array.from(checkedBoxes).map(cb => cb.value);

        if (allowedMaterialIds.length === 0) {
            alert("Centang minimal 1 material pada Kategori Target yang direkomendasikan / patut dipilih.");
            return;
        }

        const btn = document.getElementById('btnSimpanAturanKepatutan');
        btn.disabled = true;
        btn.textContent = "Menyimpan ke Supabase...";

        try {
            const isEdit = editAturanId !== null;
            const aturanIdTarget = isEdit ? editAturanId : "rule_" + Date.now();

            // Hapus aturan lama dari Supabase jika kombinasi pemicu & targetnya bentrok
            const aturanBentrok = daftarAturanKepatutan.filter(a =>
                a.id !== aturanIdTarget &&
                a.produk === produk &&
                a.triggerKategori === triggerKategori &&
                a.triggerMaterialId === triggerMaterialId &&
                a.targetKategori === targetKategori
            );
            for (const oldRule of aturanBentrok) {
                await SupabaseDB.deleteById('bengkel_aturan', 'id', oldRule.id);
            }

            const itemAturan = {
                id: aturanIdTarget,
                produk,
                triggerKategori,
                triggerMaterialId,
                targetKategori,
                allowedMaterialIds,
                pesanPeringatan
            };

            await SupabaseDB.upsertAturan(itemAturan);

            daftarAturanKepatutan = daftarAturanKepatutan.filter(a =>
                a.id === aturanIdTarget ||
                !(a.produk === produk &&
                  a.triggerKategori === triggerKategori &&
                  a.triggerMaterialId === triggerMaterialId &&
                  a.targetKategori === targetKategori)
            );

            if (isEdit) {
                const idx = daftarAturanKepatutan.findIndex(a => a.id === editAturanId);
                if (idx !== -1) daftarAturanKepatutan[idx] = itemAturan;
            } else {
                daftarAturanKepatutan.push(itemAturan);
            }

            perbaruiStatusDatabase();
            resetFormAturanAdmin();
            bangunFormBomDinamis();
            renderDaftarAdmin();
            alert(isEdit ? "Perubahan Rumus Kepatutan Perakitan berhasil disimpan ke Supabase!" : "Rumus Kepatutan Perakitan berhasil disimpan ke Supabase!");
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan Aturan Kepatutan ke Supabase.");
        } finally {
            btn.disabled = false;
            btn.textContent = "+ Simpan Rumus Kepatutan Perakitan";
        }
    });

    document.getElementById('btnBatalEditAturan').addEventListener('click', () => {
        resetFormAturanAdmin();
        renderDaftarAdmin();
    });

    // --- LOGIKA TAB 5: AI GENERATE E-CATALOG ---
    let hitunganKlikGenerate = 0;
    let hasilAiTerakhir = null;

    window.jalankanGenerateAiECatalog = function(naikkanVariasi = true) {
        const teksPrompt = document.getElementById('ecatPromptInput').value.trim() || "Pagar Besi Balkon";
        if (naikkanVariasi) {
            hitunganKlikGenerate++;
        }

        hasilAiTerakhir = analisaDanGenerateAiOptimal(teksPrompt, hitunganKlikGenerate);
        document.getElementById('ecatCaptionOutput').value = hasilAiTerakhir.captionSosmed;

        renderPosterECatalog({
            format: document.getElementById('ecatFormatSelect').value,
            judul: hasilAiTerakhir.judul,
            subjudul: hasilAiTerakhir.subjudul,
            badgePromo: hasilAiTerakhir.badgePromo,
            labelKategoriBadge: hasilAiTerakhir.labelKategoriBadge,
            poinSpesifikasi: hasilAiTerakhir.poinSpesifikasi,
            hargaMulai: hasilAiTerakhir.hargaMulai,
            aiImageUrl: hasilAiTerakhir.aiImageUrl,
            seedUnik: hasilAiTerakhir.seedUnik
        }, true);
    };

    document.getElementById('btnTriggerAiEcat').addEventListener('click', () => jalankanGenerateAiECatalog(true));
    document.getElementById('ecatPromptInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            jalankanGenerateAiECatalog(true);
        }
    });

    document.getElementById('ecatFormatSelect').addEventListener('change', () => {
        if (hasilAiTerakhir) {
            renderPosterECatalog({
                format: document.getElementById('ecatFormatSelect').value,
                judul: hasilAiTerakhir.judul,
                subjudul: hasilAiTerakhir.subjudul,
                badgePromo: hasilAiTerakhir.badgePromo,
                labelKategoriBadge: hasilAiTerakhir.labelKategoriBadge,
                poinSpesifikasi: hasilAiTerakhir.poinSpesifikasi,
                hargaMulai: hasilAiTerakhir.hargaMulai,
                aiImageUrl: hasilAiTerakhir.aiImageUrl,
                seedUnik: hasilAiTerakhir.seedUnik
            }, false);
        }
    });

    document.getElementById('btnDownloadECatalog').addEventListener('click', () => {
        const canvas = document.getElementById('ecatalogCanvas');
        const judulFile = (hasilAiTerakhir?.judul || "Produk").replace(/\s+/g, '_');
        const link = document.createElement('a');
        link.download = `ECatalog_${judulFile}_Sosmed.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    });

    document.getElementById('btnCopyCaptionEcat').addEventListener('click', () => {
        const captionEl = document.getElementById('ecatCaptionOutput');
        captionEl.select();
        navigator.clipboard.writeText(captionEl.value).then(() => {
            alert("Caption & Hashtag E-Catalog berhasil disalin! Siap ditempel di Instagram, Facebook, atau Status WhatsApp.");
        });
    });
}

// ==========================================
// FUNGSI-FUNGSI RESET & MULAI EDIT FORM ADMIN
// ==========================================
function resetFormProyekAdmin() {
    editProyekId = null;
    gambarProyekEstetik = "";
    document.getElementById('adminJudulProyek').value = "";
    document.getElementById('adminDescProyek').value = "";
    document.getElementById('adminFotoInput').value = "";
    document.getElementById('adminPreviewEstetik').style.display = "none";
    document.getElementById('noteEditProyekImg').style.display = "none";
    document.getElementById('titleFormProyek').textContent = "Upload Foto Proyek (Otomatis Disesuaikan Estetik)";
    document.getElementById('btnSimpanProyekAdmin').textContent = "Generate Estetik & Tampilkan di Portofolio";
    document.getElementById('btnBatalEditProyek').style.display = "none";
    document.getElementById('boxFormProyek').classList.remove('editing-active');
}

window.editProyekAdmin = function(id) {
    const item = daftarProyekCache.find(p => String(p.id) === String(id));
    if (!item) return;

    editProyekId = String(item.id);
    gambarProyekEstetik = item.gambarDataUrl;

    document.getElementById('adminJudulProyek').value = item.judul;
    document.getElementById('adminKategoriProyek').value = item.kategori;
    document.getElementById('adminDescProyek').value = item.deskripsi;
    document.getElementById('adminFotoInput').value = "";

    const prev = document.getElementById('adminPreviewEstetik');
    prev.src = item.gambarDataUrl;
    prev.style.display = "block";

    document.getElementById('noteEditProyekImg').style.display = "block";
    document.getElementById('titleFormProyek').textContent = `✏️ Edit Dokumentasi Proyek: ${item.judul}`;
    document.getElementById('btnSimpanProyekAdmin').textContent = "Simpan Perubahan Proyek";
    document.getElementById('btnBatalEditProyek').style.display = "inline-block";
    document.getElementById('boxFormProyek').classList.add('editing-active');
    document.getElementById('boxFormProyek').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderDaftarAdmin();
};

function resetFormProdukAdmin() {
    editProdukKode = null;
    imgDefaultPenerapan = "";
    imgDefaultHasil = "";
    document.getElementById('admNewProdukNama').value = "";
    document.getElementById('admNewProdukSatuan').value = "";
    document.getElementById('admNewProdukImgPenerapan').value = "";
    document.getElementById('admNewProdukImgHasil').value = "";
    document.getElementById('noteEditProdPen').style.display = "none";
    document.getElementById('noteEditProdHas').style.display = "none";
    document.getElementById('titleFormProduk').textContent = "+ Tambah Produk Jadi Baru";
    document.getElementById('btnAddProdukBaru').textContent = "+ Simpan Produk Jadi";
    document.getElementById('btnBatalEditProduk').style.display = "none";
    document.getElementById('boxFormProduk').classList.remove('editing-active');
}

window.editProdukAdmin = function(kode) {
    const item = daftarProduk.find(p => p.kode === kode);
    if (!item) return;

    editProdukKode = item.kode;
    imgDefaultPenerapan = item.gambar_penerapan || "";
    imgDefaultHasil = item.gambar_hasil || "";

    document.getElementById('admNewProdukNama').value = item.nama;
    document.getElementById('admNewProdukSatuan').value = item.satuan_ukur;
    document.getElementById('admNewProdukImgPenerapan').value = "";
    document.getElementById('admNewProdukImgHasil').value = "";

    document.getElementById('noteEditProdPen').style.display = "block";
    document.getElementById('noteEditProdHas').style.display = "block";
    document.getElementById('titleFormProduk').textContent = `✏️ Edit Produk Jadi: ${item.nama}`;
    document.getElementById('btnAddProdukBaru').textContent = "Simpan Perubahan Produk";
    document.getElementById('btnBatalEditProduk').style.display = "inline-block";
    document.getElementById('boxFormProduk').classList.add('editing-active');
    document.getElementById('boxFormProduk').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderDaftarAdmin();
};

function resetFormKategoriAdmin() {
    editKategoriId = null;
    document.getElementById('admNewKatNama').value = "";
    document.getElementById('titleFormKategori').textContent = "+ Tambah Kategori Komponen (Sesuai Peruntukan Produk)";
    document.getElementById('btnAddKategoriBaru').textContent = "+ Tambahkan Kategori Komponen";
    document.getElementById('btnBatalEditKategori').style.display = "none";
    document.getElementById('boxFormKategori').classList.remove('editing-active');
}

window.editKategoriAdmin = function(id) {
    const item = daftarKategori.find(k => k.id === id);
    if (!item) return;

    editKategoriId = item.id;
    document.getElementById('admKatProdukSelect').value = item.produk;
    document.getElementById('admNewKatNama').value = item.nama;

    document.getElementById('titleFormKategori').textContent = `✏️ Edit Kategori Komponen: ${item.nama}`;
    document.getElementById('btnAddKategoriBaru').textContent = "Simpan Perubahan Kategori";
    document.getElementById('btnBatalEditKategori').style.display = "inline-block";
    document.getElementById('boxFormKategori').classList.add('editing-active');
    document.getElementById('boxFormKategori').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderDaftarAdmin();
};

function resetFormMaterialAdmin() {
    editMaterialId = null;
    matImgKomp = "";
    matImgPen = "";
    matImgHas = "";
    document.getElementById('admMatNama').value = "";
    document.getElementById('admMatSatuan').value = "batang";
    document.getElementById('admMatKoef').value = "0.6";
    document.getElementById('admMatHarga').value = "";
    document.getElementById('admMatFileKomponen').value = "";
    document.getElementById('admMatFilePenerapan').value = "";
    document.getElementById('admMatFileHasil').value = "";
    document.getElementById('noteEditMatKomp').style.display = "none";
    document.getElementById('noteEditMatPen').style.display = "none";
    document.getElementById('noteEditMatHas').style.display = "none";
    document.getElementById('titleFormMaterial').textContent = "+ Tambah Nama & Spesifikasi Material Beserta Gambar Visual";
    document.getElementById('btnSimpanMaterialAdmin').textContent = "+ Simpan Material & Gambar Visual";
    document.getElementById('btnBatalEditMaterial').style.display = "none";
    document.getElementById('boxFormMaterial').classList.remove('editing-active');
}

window.editMaterialAdmin = function(id) {
    const item = daftarMaterial.find(m => m.id === id);
    if (!item) return;

    editMaterialId = item.id;
    matImgKomp = item.img_komponen || "";
    matImgPen = item.img_penerapan || "";
    matImgHas = item.img_hasil || "";

    document.getElementById('admMatProdukSelect').value = item.produk;
    perbaruiDropdownKategoriMaterialAdmin(item.produk);
    document.getElementById('admMatKatSelect').value = item.kategori;
    document.getElementById('admMatNama').value = item.nama_material;
    document.getElementById('admMatSatuan').value = item.satuan;
    document.getElementById('admMatKoef').value = item.koefisien;
    document.getElementById('admMatHarga').value = item.harga_satuan;

    document.getElementById('admMatFileKomponen').value = "";
    document.getElementById('admMatFilePenerapan').value = "";
    document.getElementById('admMatFileHasil').value = "";

    document.getElementById('noteEditMatKomp').style.display = "block";
    document.getElementById('noteEditMatPen').style.display = "block";
    document.getElementById('noteEditMatHas').style.display = "block";
    document.getElementById('titleFormMaterial').textContent = `✏️ Edit Material: ${item.nama_material}`;
    document.getElementById('btnSimpanMaterialAdmin').textContent = "Simpan Perubahan Material";
    document.getElementById('btnBatalEditMaterial').style.display = "inline-block";
    document.getElementById('boxFormMaterial').classList.add('editing-active');
    document.getElementById('boxFormMaterial').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderDaftarAdmin();
};

function resetFormAturanAdmin() {
    editAturanId = null;
    document.getElementById('admRuleWarningMsg').value = "";
    document.getElementById('titleFormAturan').textContent = "Rumuskan Kepatutan Pilihan Material (Contoh: Jika A pilih 2 → B hanya patut 2 & 3)";
    document.getElementById('btnSimpanAturanKepatutan').textContent = "+ Simpan Rumus Kepatutan Perakitan";
    document.getElementById('btnBatalEditAturan').style.display = "none";
    document.getElementById('boxFormAturan').classList.remove('editing-active');
}

window.editAturanAdmin = function(id) {
    const rule = daftarAturanKepatutan.find(r => r.id === id);
    if (!rule) return;

    editAturanId = rule.id;

    document.getElementById('admRuleProdukSelect').value = rule.produk;
    sinkronDropdownAturanAdmin(rule.produk);

    document.getElementById('admRuleTriggerKatSelect').value = rule.triggerKategori;
    perbaruiMaterialPemicuAturanAdmin();
    document.getElementById('admRuleTriggerMatSelect').value = rule.triggerMaterialId;

    document.getElementById('admRuleTargetKatSelect').value = rule.targetKategori;
    perbaruiChecklistTargetAturanAdmin();

    const checkboxes = document.querySelectorAll('#admRuleAllowedChecklist input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.checked = rule.allowedMaterialIds.includes(cb.value);
        updateLabelBadgeChecklist(cb);
    });

    document.getElementById('admRuleWarningMsg').value = rule.pesanPeringatan || "";
    document.getElementById('titleFormAturan').textContent = "✏️ Edit Rumus Kepatutan Perakitan";
    document.getElementById('btnSimpanAturanKepatutan').textContent = "Simpan Perubahan Aturan";
    document.getElementById('btnBatalEditAturan').style.display = "inline-block";
    document.getElementById('boxFormAturan').classList.add('editing-active');
    document.getElementById('boxFormAturan').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderDaftarAdmin();
};

// ==========================================
// SINKRONISASI DROPDOWN & DAFTAR ITEM ADMIN
// ==========================================
function sinkronDropdownAdmin() {
    const selKatProd = document.getElementById('admKatProdukSelect');
    const selMatProd = document.getElementById('admMatProdukSelect');
    const selRuleProd = document.getElementById('admRuleProdukSelect');
    if (!selKatProd || !selMatProd) return;

    const valKatProd = selKatProd.value;
    const valMatProd = selMatProd.value;
    const valRuleProd = selRuleProd ? selRuleProd.value : "";

    const opsiProduk = daftarProduk.map(p => `<option value="${p.kode}">${p.nama}</option>`).join('');
    selKatProd.innerHTML = opsiProduk;
    selMatProd.innerHTML = opsiProduk;

    if (valKatProd && daftarProduk.some(p => p.kode === valKatProd)) selKatProd.value = valKatProd;
    if (valMatProd && daftarProduk.some(p => p.kode === valMatProd)) selMatProd.value = valMatProd;

    if (selRuleProd) {
        selRuleProd.innerHTML = opsiProduk;
        if (valRuleProd && daftarProduk.some(p => p.kode === valRuleProd)) selRuleProd.value = valRuleProd;
        sinkronDropdownAturanAdmin(selRuleProd.value);
    }

    perbaruiDropdownKategoriMaterialAdmin(selMatProd.value);
}

function perbaruiDropdownKategoriMaterialAdmin(kodeProduk) {
    const selMatKat = document.getElementById('admMatKatSelect');
    if (!selMatKat) return;
    const valSebelumnya = selMatKat.value;
    const kats = daftarKategori.filter(k => k.produk === kodeProduk);
    selMatKat.innerHTML = kats.length > 0
        ? kats.map(k => `<option value="${k.kode}">${k.nama}</option>`).join('')
        : `<option value="">-- Buat Kategori Dahulu di Tab 2 --</option>`;
    if (valSebelumnya && kats.some(k => k.kode === valSebelumnya)) {
        selMatKat.value = valSebelumnya;
    }
}

function sinkronDropdownAturanAdmin(kodeProduk) {
    const selTrigKat = document.getElementById('admRuleTriggerKatSelect');
    const selTargKat = document.getElementById('admRuleTargetKatSelect');
    if (!selTrigKat || !selTargKat) return;

    const kats = daftarKategori.filter(k => k.produk === kodeProduk);
    const opsiKat = kats.length > 0
        ? kats.map(k => `<option value="${k.kode}">${k.nama}</option>`).join('')
        : `<option value="">-- Belum ada kategori --</option>`;

    selTrigKat.innerHTML = opsiKat;
    selTargKat.innerHTML = opsiKat;

    if (kats.length > 1) {
        selTargKat.selectedIndex = 1;
    }

    perbaruiMaterialPemicuAturanAdmin();
    perbaruiChecklistTargetAturanAdmin();
}

function perbaruiMaterialPemicuAturanAdmin() {
    const produk = document.getElementById('admRuleProdukSelect')?.value;
    const trigKat = document.getElementById('admRuleTriggerKatSelect')?.value;
    const selTrigMat = document.getElementById('admRuleTriggerMatSelect');
    if (!selTrigMat) return;

    const mats = daftarMaterial.filter(m => m.produk === produk && m.kategori === trigKat);
    selTrigMat.innerHTML = mats.length > 0
        ? mats.map(m => `<option value="${m.id}">${m.nama_material} (${formatRupiah(m.harga_satuan)}/${m.satuan})</option>`).join('')
        : `<option value="">-- Belum ada material di kategori ini --</option>`;
}

function perbaruiChecklistTargetAturanAdmin() {
    const produk = document.getElementById('admRuleProdukSelect')?.value;
    const targKat = document.getElementById('admRuleTargetKatSelect')?.value;
    const box = document.getElementById('admRuleAllowedChecklist');
    if (!box) return;

    const mats = daftarMaterial.filter(m => m.produk === produk && m.kategori === targKat);
    if (mats.length === 0) {
        box.innerHTML = `<span style="font-size:0.8rem; color:#9ca3af;">Belum ada material pada Kategori Target ini. Tambahkan dulu di Tab 3.</span>`;
        return;
    }

    box.innerHTML = mats.map(m => `
        <label class="compat-check-row">
            <span class="compat-check-left">
                <input type="checkbox" value="${m.id}" checked onchange="updateLabelBadgeChecklist(this)">
                <span><strong>${m.nama_material}</strong> (${formatRupiah(m.harga_satuan)}/${m.satuan})</span>
            </span>
            <span class="badge-ok-mini">✓ Patut / Direkomendasikan</span>
        </label>
    `).join('');
}

window.updateLabelBadgeChecklist = function(cb) {
    const badge = cb.closest('.compat-check-row')?.querySelector('span:last-child');
    if (!badge) return;
    if (cb.checked) {
        badge.className = "badge-ok-mini";
        badge.textContent = "✓ Patut / Direkomendasikan";
    } else {
        badge.className = "badge-warn-mini";
        badge.textContent = "⚠️ Tidak Direkomendasikan";
    }
};

function renderDaftarAdmin() {
    // 1. Daftar Portofolio / Dokumentasi Proyek
    const listProyekEl = document.getElementById('listProyekAdmin');
    if (listProyekEl) {
        listProyekEl.innerHTML = daftarProyekCache.length === 0
            ? `<p style="font-size:0.8rem; color:#6b7280; margin-top:4px;">Belum ada dokumentasi diupload.</p>`
            : daftarProyekCache.map(p => `
                <div class="admin-list-item ${String(editProyekId) === String(p.id) ? 'is-editing-row' : ''}">
                    <span><img src="${p.gambarDataUrl}" class="admin-thumb-mini"><strong>${p.judul}</strong> (${p.labelKategori})</span>
                    <div class="admin-action-group">
                        <button type="button" class="btn-edit-sm" onclick="editProyekAdmin('${p.id}')">Edit</button>
                        <button type="button" class="btn-danger-sm" onclick="hapusProyekAdmin('${p.id}')">Hapus</button>
                    </div>
                </div>
            `).join('');
    }

    // 2. Daftar Produk Jadi
    const listProdEl = document.getElementById('listProdukAdmin');
    if (listProdEl) {
        listProdEl.innerHTML = daftarProduk.map(p => `
            <div class="admin-list-item ${editProdukKode === p.kode ? 'is-editing-row' : ''}">
                <span><strong>${p.nama}</strong> • Satuan: <em>${p.satuan_ukur}</em></span>
                <div class="admin-action-group">
                    <button type="button" class="btn-edit-sm" onclick="editProdukAdmin('${p.kode}')">Edit</button>
                    <button type="button" class="btn-danger-sm" onclick="hapusProdukAdmin('${p.kode}')">Hapus</button>
                </div>
            </div>
        `).join('');
    }

    // 3. Daftar Kategori Komponen
    const listKatEl = document.getElementById('listKategoriAdmin');
    if (listKatEl) {
        listKatEl.innerHTML = daftarKategori.map(k => {
            const namaProd = daftarProduk.find(p => p.kode === k.produk)?.nama || k.produk;
            return `
                <div class="admin-list-item ${editKategoriId === k.id ? 'is-editing-row' : ''}">
                    <span>[${namaProd}] <strong>${k.nama}</strong></span>
                    <div class="admin-action-group">
                        <button type="button" class="btn-edit-sm" onclick="editKategoriAdmin('${k.id}')">Edit</button>
                        <button type="button" class="btn-danger-sm" onclick="hapusKategoriAdmin('${k.id}')">Hapus</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // 4. Daftar Material & Visual
    const listMatEl = document.getElementById('listMaterialAdmin');
    if (listMatEl) {
        listMatEl.innerHTML = daftarMaterial.map(m => {
            const namaProd = daftarProduk.find(p => p.kode === m.produk)?.nama || m.produk;
            const thumb = m.img_komponen ? `<img src="${m.img_komponen}" class="admin-thumb-mini">` : "";
            return `
                <div class="admin-list-item ${editMaterialId === m.id ? 'is-editing-row' : ''}">
                    <span>${thumb}[${namaProd}] <strong>${m.nama_material}</strong> (${formatRupiah(m.harga_satuan)}/${m.satuan})</span>
                    <div class="admin-action-group">
                        <button type="button" class="btn-edit-sm" onclick="editMaterialAdmin('${m.id}')">Edit</button>
                        <button type="button" class="btn-danger-sm" onclick="hapusMaterialAdmin('${m.id}')">Hapus</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // 5. Daftar Aturan Kepatutan Perakitan
    const listAturanEl = document.getElementById('listAturanAdmin');
    if (listAturanEl) {
        listAturanEl.innerHTML = daftarAturanKepatutan.length === 0
            ? `<p style="font-size:0.8rem; color:#6b7280; margin-top:4px;">Belum ada aturan kepatutan dirumuskan.</p>`
            : daftarAturanKepatutan.map(r => {
                const namaProd = daftarProduk.find(p => p.kode === r.produk)?.nama || r.produk;
                const katTrig = daftarKategori.find(k => k.kode === r.triggerKategori)?.nama || r.triggerKategori;
                const matTrig = daftarMaterial.find(m => m.id === r.triggerMaterialId)?.nama_material || r.triggerMaterialId;
                const katTarg = daftarKategori.find(k => k.kode === r.targetKategori)?.nama || r.targetKategori;
                const namaAllowed = r.allowedMaterialIds
                    .map(id => daftarMaterial.find(m => m.id === id)?.nama_material || id)
                    .join(', ');

                return `
                    <div class="admin-list-item ${editAturanId === r.id ? 'is-editing-row' : ''}">
                        <span>
                            <strong>[${namaProd}]</strong> Jika <em>${katTrig}</em> = <strong>"${matTrig}"</strong> →
                            pada <em>${katTarg}</em> hanya patut: <span style="color:#22c55e;"><strong>${namaAllowed}</strong></span>
                        </span>
                        <div class="admin-action-group">
                            <button type="button" class="btn-edit-sm" onclick="editAturanAdmin('${r.id}')">Edit</button>
                            <button type="button" class="btn-danger-sm" onclick="hapusAturanAdmin('${r.id}')">Hapus</button>
                        </div>
                    </div>
                `;
            }).join('');
    }
}

// ==========================================
// FUNGSI HAPUS DENGAN KONFIRMASI NOTIFIKASI + SUPABASE
// ==========================================
window.hapusProyekAdmin = async function(id) {
    const target = daftarProyekCache.find(p => String(p.id) === String(id));
    const namaItem = target ? `"${target.judul}"` : "dokumentasi proyek ini";

    if (!confirm(`Konfirmasi Penghapusan:\nApakah Anda yakin ingin menghapus ${namaItem} dari portofolio?`)) return;

    try {
        await SupabaseDB.deleteById('bengkel_proyek', 'id', id);
        if (String(editProyekId) === String(id)) resetFormProyekAdmin();
        await muatProyekKustomGaleri();
        renderDaftarAdmin();
        alert("Dokumentasi proyek telah dihapus dari Supabase.");
    } catch (err) {
        console.error(err);
        alert("Gagal menghapus dokumentasi proyek.");
    }
};

window.hapusProdukAdmin = async function(kode) {
    const target = daftarProduk.find(p => p.kode === kode);
    const namaItem = target ? `"${target.nama}"` : "produk ini";

    if (!confirm(`Konfirmasi Penghapusan:\nApakah Anda yakin ingin menghapus produk ${namaItem} beserta seluruh kategori, material, dan aturan kepatutan di dalamnya?`)) return;

    try {
        await SupabaseDB.deleteById('bengkel_produk', 'kode', kode);
        daftarProduk = daftarProduk.filter(p => p.kode !== kode);
        daftarKategori = daftarKategori.filter(k => k.produk !== kode);
        daftarMaterial = daftarMaterial.filter(m => m.produk !== kode);
        daftarAturanKepatutan = daftarAturanKepatutan.filter(a => a.produk !== kode);

        if (editProdukKode === kode) resetFormProdukAdmin();
        perbaruiStatusDatabase();
        bangunFormBomDinamis();
        sinkronDropdownAdmin();
        renderDaftarAdmin();
        alert("Produk Jadi telah dihapus dari Supabase.");
    } catch (err) {
        console.error(err);
        alert("Gagal menghapus Produk Jadi.");
    }
};

window.hapusKategoriAdmin = async function(id) {
    const target = daftarKategori.find(k => k.id === id);
    const namaItem = target ? `"${target.nama}"` : "kategori ini";

    if (!confirm(`Konfirmasi Penghapusan:\nApakah Anda yakin ingin menghapus kategori komponen ${namaItem}?`)) return;

    try {
        await SupabaseDB.deleteById('bengkel_kategori', 'id', id);
        daftarKategori = daftarKategori.filter(k => k.id !== id);
        daftarAturanKepatutan = daftarAturanKepatutan.filter(a => a.triggerKategori !== id && a.targetKategori !== id);

        if (editKategoriId === id) resetFormKategoriAdmin();
        bangunFormBomDinamis();
        sinkronDropdownAdmin();
        renderDaftarAdmin();
        alert("Kategori komponen telah dihapus dari Supabase.");
    } catch (err) {
        console.error(err);
        alert("Gagal menghapus kategori komponen.");
    }
};

window.hapusMaterialAdmin = async function(id) {
    const target = daftarMaterial.find(m => m.id === id);
    const namaItem = target ? `"${target.nama_material}"` : "material ini";

    if (!confirm(`Konfirmasi Penghapusan:\nApakah Anda yakin ingin menghapus material ${namaItem}?`)) return;

    try {
        await SupabaseDB.deleteById('bengkel_material', 'id', id);
        daftarMaterial = daftarMaterial.filter(m => m.id !== id);
        daftarAturanKepatutan = daftarAturanKepatutan.filter(a => a.triggerMaterialId !== id);

        if (editMaterialId === id) resetFormMaterialAdmin();
        perbaruiStatusDatabase();
        bangunFormBomDinamis();
        sinkronDropdownAdmin();
        renderDaftarAdmin();
        alert("Material telah dihapus dari Supabase.");
    } catch (err) {
        console.error(err);
        alert("Gagal menghapus material.");
    }
};

window.hapusAturanAdmin = async function(id) {
    if (!confirm("Konfirmasi Penghapusan:\nApakah Anda yakin ingin menghapus aturan kepatutan perakitan ini?")) return;

    try {
        await SupabaseDB.deleteById('bengkel_aturan', 'id', id);
        daftarAturanKepatutan = daftarAturanKepatutan.filter(a => a.id !== id);

        if (editAturanId === id) resetFormAturanAdmin();
        perbaruiStatusDatabase();
        bangunFormBomDinamis();
        renderDaftarAdmin();
        alert("Aturan kepatutan perakitan telah dihapus dari Supabase.");
    } catch (err) {
        console.error(err);
        alert("Gagal menghapus aturan kepatutan.");
    }
};

function bukaPanelAdmin() {
    siapkanModalAdminTersembunyi();
    if (!adminTerautentikasi) {
        const inputPin = prompt("Masukkan PIN Admin Workshop:");
        if (inputPin !== PIN_ADMIN) {
            if (inputPin !== null) alert("PIN salah.");
            return;
        }
        adminTerautentikasi = true;
    }
    sinkronDropdownAdmin();
    renderDaftarAdmin();
    document.getElementById('hiddenAdminBackdrop').classList.add('open');
}

// Pemicu Tersembunyi 1: Klik 5x pada teks Copyright di Footer
let klikFooterCount = 0;
let klikFooterTimer = null;
const footerBottom = document.querySelector('.footer-bottom');
if (footerBottom) {
    footerBottom.style.userSelect = "none";
    footerBottom.addEventListener('click', () => {
        klikFooterCount++;
        clearTimeout(klikFooterTimer);
        klikFooterTimer = setTimeout(() => { klikFooterCount = 0; }, 1500);
        if (klikFooterCount >= 5) {
            klikFooterCount = 0;
            bukaPanelAdmin();
        }
    });
}

// Pemicu Tersembunyi 2: Shortcut Keyboard Ctrl + Shift + A
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        bukaPanelAdmin();
    }
});

// Pemicu Tersembunyi 3: Parameter URL ?admin=1
if (new URLSearchParams(window.location.search).get('admin') === '1') {
    setTimeout(bukaPanelAdmin, 500);
}

// ==========================================
// INISIALISASI ASYNCHRONOUS SAAT HALAMAN DIBUKA
// ==========================================
(async function inisialisasiAplikasi() {
    await muatSemuaData();
    pasangEventFilterGaleri();
    await muatProyekKustomGaleri();
    bangunFormBomDinamis();
})();