// ==========================================
// KONFIGURASI KONEKSI SUPABASE
// ==========================================
const SUPABASE_URL = "https://nonyqhanfnrpykkzfbje.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5vbnlxaGFuZm5ycHlra3pmYmplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczMDQ5NTksImV4cCI6MjExMjg4MDk1OX0.JTe8TEXBYwCvKyUl483PRyfzrwvjQaXs4A8YbVJyc34";

const sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const SupabaseDB = {
    async fetchAllData() {
        const [resProd, resKat, resMat, resAturan] = await Promise.all([
            sbClient.from('bengkel_produk').select('*').order('created_at', { ascending: true }),
            sbClient.from('bengkel_kategori').select('*').order('created_at', { ascending: true }),
            sbClient.from('bengkel_material').select('*').order('created_at', { ascending: true }),
            sbClient.from('bengkel_aturan').select('*').order('created_at', { ascending: true })
        ]);

        if (resProd.error) throw resProd.error;
        if (resKat.error) throw resKat.error;
        if (resMat.error) throw resMat.error;
        if (resAturan.error) throw resAturan.error;

        return {
            produk: resProd.data || [],
            kategori: resKat.data || [],
            material: resMat.data || [],
            aturan: (resAturan.data || []).map(r => ({
                id: r.id,
                produk: r.produk,
                triggerKategori: r.trigger_kategori,
                triggerMaterialId: r.trigger_material_id,
                targetKategori: r.target_kategori,
                allowedMaterialIds: r.allowed_material_ids || [],
                pesanPeringatan: r.pesan_peringatan || ""
            }))
        };
    },

    async upsertProduk(item) {
        const { error } = await sbClient.from('bengkel_produk').upsert({
            kode: item.kode,
            nama: item.nama,
            satuan_ukur: item.satuan_ukur,
            gambar_penerapan: item.gambar_penerapan || '',
            gambar_hasil: item.gambar_hasil || ''
        });
        if (error) throw error;
    },

    async upsertKategori(item) {
        const { error } = await sbClient.from('bengkel_kategori').upsert({
            id: item.id,
            produk: item.produk,
            kode: item.kode,
            nama: item.nama
        });
        if (error) throw error;
    },

    async upsertMaterial(item) {
        const { error } = await sbClient.from('bengkel_material').upsert({
            id: item.id,
            produk: item.produk,
            kategori: item.kategori,
            nama_material: item.nama_material,
            satuan: item.satuan,
            koefisien: item.koefisien,
            harga_satuan: item.harga_satuan,
            img_komponen: item.img_komponen || '',
            img_penerapan: item.img_penerapan || '',
            img_hasil: item.img_hasil || ''
        });
        if (error) throw error;
    },

    async upsertAturan(rule) {
        const { error } = await sbClient.from('bengkel_aturan').upsert({
            id: rule.id,
            produk: rule.produk,
            trigger_kategori: rule.triggerKategori,
            trigger_material_id: rule.triggerMaterialId,
            target_kategori: rule.targetKategori,
            allowed_material_ids: rule.allowedMaterialIds,
            pesan_peringatan: rule.pesanPeringatan || ''
        });
        if (error) throw error;
    },

    async fetchProyek() {
        const { data, error } = await sbClient
            .from('bengkel_proyek')
            .select('*')
            .order('created_at', { ascending: true });
        if (error) throw error;

        return (data || []).map(p => ({
            id: p.id,
            judul: p.judul,
            kategori: p.kategori,
            labelKategori: p.label_kategori,
            deskripsi: p.deskripsi,
            gambarDataUrl: p.gambar_data_url
        }));
    },

    async upsertProyek(item) {
        const { error } = await sbClient.from('bengkel_proyek').upsert({
            id: String(item.id),
            judul: item.judul,
            kategori: item.kategori,
            label_kategori: item.labelKategori,
            deskripsi: item.deskripsi,
            gambar_data_url: item.gambarDataUrl
        });
        if (error) throw error;
    },

    async deleteById(tableName, primaryKeyCol, idValue) {
        const { error } = await sbClient
            .from(tableName)
            .delete()
            .eq(primaryKeyCol, String(idValue));
        if (error) throw error;
    }
};