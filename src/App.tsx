import { useState, useEffect, useCallback } from 'react';
import { 
  Shield, 
  Target, 
  Dumbbell, 
  MapPin, 
  ClipboardList, 
  Mail, 
  FileText, 
  BookOpen, 
  CheckCircle, 
  Users, 
  History, 
  Archive, 
  Menu, 
  X, 
  ArrowRight, 
  ExternalLink, 
  Eye, 
  CheckSquare, 
  RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Configuration
const API_URL = '/api/documents';

const SECTIONS = [
  { id: 'pengamanan', title: 'Pengamanan', icon: Shield, desc: 'Dokumen terkait keamanan dan pengamanan organisasi', color: '#059669' },
  { id: 'operasi', title: 'Operasi', icon: Target, desc: 'Dokumen yang berkaitan dengan pengerahan personel, pembinaan satuan, dan pemeliharaan satuan.', color: '#0891b2' },
  { id: 'latihan', title: 'Latihan', icon: Dumbbell, desc: 'Dokumen pelatihan dan pengembangan kapasitas personel.', color: '#7c3aed' },
  { id: 'teritorial', title: 'Teritorial', icon: MapPin, desc: 'Dokumen yang berkaitan dengan pembinaan teritorial.', color: '#db2777' }
];

const FOLDERS = [
  { name: 'Produk Kegiatan', icon: ClipboardList },
  { name: 'Surat', icon: Mail },
  { name: 'Nota Dinas', icon: FileText },
  { name: 'Wabku', icon: BookOpen }
];

const FOLDER_LINKS: Record<string, string> = {
  'Pengamanan-Produk Kegiatan': 'https://drive.google.com/drive/folders/144440kUYwsEPLaMG0YrPJ1wp4aMIqRrM?usp=drive_link',
  'Pengamanan-Surat': 'https://drive.google.com/drive/folders/1EW1Soyd-utOtQlGR9vE5pDZFI6a-2fze?usp=drive_link',
  'Pengamanan-Nota Dinas': 'https://drive.google.com/drive/folders/1vEfI0AREuazSz4fydWJk2MDDmrSeM07L?usp=drive_link',
  'Pengamanan-Wabku': 'https://drive.google.com/drive/folders/1bb8j0A0_KRTK0QN9g7-IP2uJMZpc3cmQ?usp=drive_link',
  'Operasi-Produk Kegiatan': 'https://drive.google.com/drive/folders/1PFVvSHyOxmB2GP6LQUoQkyjLWTM-9mvi?usp=drive_link',
  'Operasi-Surat': 'https://drive.google.com/drive/folders/1ElgdEt-9HZBV8OORu7Uiuzk6XOhnBrHw?usp=drive_link',
  'Operasi-Nota Dinas': 'https://drive.google.com/drive/folders/1KlA0NLRas06sWD5IbtBWxE8myNdUm5lc?usp=drive_link',
  'Operasi-Wabku': 'https://drive.google.com/drive/folders/1U1b-XI3uD7dXAgOZXVNZDODFyzr9d6oU?usp=drive_link',
  'Latihan-Produk Kegiatan': 'https://drive.google.com/drive/folders/1trgKmmhlr1qdJeDVkAMNqek2AIA2kfrT?usp=drive_link',
  'Latihan-Surat': 'https://drive.google.com/drive/folders/1gbTkALUboX5M3eBO1inhmpn4imCSX3C6?usp=drive_link',
  'Latihan-Nota Dinas': 'https://drive.google.com/drive/folders/1t_oPk-6SZ4xIix94TFQ_WWEU5wE7GThQ?usp=drive_link',
  'Latihan-Wabku': 'https://drive.google.com/drive/folders/1BVBixhXcOh-uXdCP3hl9a4Gm-PYag6Sz?usp=drive_link',
  'Teritorial-Produk Kegiatan': 'https://drive.google.com/drive/folders/1oaDGqgRJdmco8aqNhU56EeXzNIKZvdrj?usp=drive_link',
  'Teritorial-Surat': 'https://drive.google.com/drive/folders/13T38r3fFgNAZATwwb75IquaetRsr9YXg?usp=drive_link',
  'Teritorial-Nota Dinas': 'https://drive.google.com/drive/folders/19fNbH8gr9i7fsRwSzahSvLGkEOgeF9xS?usp=drive_link',
  'Teritorial-Wabku': 'https://drive.google.com/drive/folders/12noRnzoNUUbmJWihTipcBW7QmbNGMtIG?usp=drive_link'
};

const STATUS_DRIVE_LINKS: Record<string, string> = {
  'Pengamanan-diterima': 'https://drive.google.com/drive/folders/1uIsSobZdoYupIHQSajq0n-zVw3RVT09W?usp=drive_link',
  'Pengamanan-revisi': 'https://drive.google.com/drive/folders/1lDmnm9NhDc65Eox8-rIV0-FG-GFWh_Xg?usp=drive_link',
  'Pengamanan-tidakDiperlukan': 'https://drive.google.com/drive/folders/1ZLT_jqZCbMtjasj-cRyMsasNSC9Sd8kC?usp=drive_link',
  'Operasi-diterima': 'https://drive.google.com/drive/folders/1NsGTG-t_teLwD9YUX6FbVRWSlgcYuWRu?usp=drive_link',
  'Operasi-revisi': 'https://drive.google.com/drive/folders/1ZO_5dLZvbakoQ2TztQKubcVJLi4Xkz4F?usp=drive_link',
  'Operasi-tidakDiperlukan': 'https://drive.google.com/drive/folders/1UUtNkGb8NAncyCQo96C_PP9l1YKqa3Hc?usp=drive_link',
  'Latihan-diterima': 'https://drive.google.com/drive/folders/1N3bGm2bNf54yFxczbx02Nh3pJUJUfwSL?usp=drive_link',
  'Latihan-revisi': 'https://drive.google.com/drive/folders/1O4grgkT7mOcbCIlnRms64zrMbQA3vmOh?usp=drive_link',
  'Latihan-tidakDiperlukan': 'https://drive.google.com/drive/folders/1pmbEUt_ydCDuKclCUpdIi_XH29F39HR1?usp=drive_link',
  'Teritorial-diterima': 'https://drive.google.com/drive/folders/1N3bGm2bNf54yFxczbx02Nh3pJUJUfwSL?usp=drive_link',
  'Teritorial-revisi': 'https://drive.google.com/drive/folders/1iFS_n9UM-xEFnqiDrKHcCtHg24ak6GYk?usp=drive_link',
  'Teritorial-tidakDiperlukan': 'https://drive.google.com/drive/folders/1zbvv-GWYfEoidDz36-OkvemqYrndv_Wg?usp=drive_link'
};

interface DocumentStatus {
  diterima: number;
  revisi: number;
  tidakDiperlukan: number;
}

type StatusData = Record<string, DocumentStatus>;

const INITIAL_STATUS: StatusData = {
  'Pengamanan': { diterima: 0, revisi: 0, tidakDiperlukan: 0 },
  'Operasi': { diterima: 0, revisi: 0, tidakDiperlukan: 0 },
  'Latihan': { diterima: 0, revisi: 0, tidakDiperlukan: 0 },
  'Teritorial': { diterima: 0, revisi: 0, tidakDiperlukan: 0 }
};

export default function App() {
  const [documentStatus, setDocumentStatus] = useState<StatusData>(INITIAL_STATUS);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState<{ section: string; folder: string; color: string } | null>(null);
  const [selectedResult, setSelectedResult] = useState<{ section: string; color: string } | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  const fetchDocumentCounts = useCallback(async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      
      const oldStatusStr = JSON.stringify(documentStatus);
      const newStatusStr = JSON.stringify(data);
      
      if (oldStatusStr !== newStatusStr) {
        setDocumentStatus(data);
        if (!silent) {
          setShowNotification(true);
          setTimeout(() => setShowNotification(false), 4000);
        }
      }
    } catch (error) {
      console.error('Gagal ambil data:', error);
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, [documentStatus]);

  useEffect(() => {
    fetchDocumentCounts();
    const interval = setInterval(() => fetchDocumentCounts(true), 10000);
    return () => clearInterval(interval);
  }, [fetchDocumentCounts]);

  const calculateProgress = (section: string) => {
    const status = documentStatus[section] || { diterima: 0, revisi: 0, tidakDiperlukan: 0 };
    const total = status.diterima + status.revisi + status.tidakDiperlukan;
    return total > 0 ? Math.round((status.diterima / total) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] font-sans">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b bg-white border-[#c6f6d5] shadow-[0_2px_8px_rgba(34,197,94,0.1)]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-4 flex-1">
            <img 
              src="https://direktorimarkassatuantni.wordpress.com/wp-content/uploads/2016/06/kodam-4.png?w=1400&h=" 
              alt="Logo Kodam Diponegoro" 
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block">
              <div className="text-xs md:text-sm font-bold text-gray-900">SIPENDOK</div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-6 md:gap-8">
            {['Tentang', 'Pengamanan', 'Operasi', 'Latihan', 'Teritorial', 'Hasil'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-xs md:text-sm font-medium text-gray-500 transition hover:text-green-600"
              >
                {item === 'Hasil' ? 'Hasil Pengecekan' : item}
              </a>
            ))}
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-gray-500" /> : <Menu className="w-5 h-5 text-gray-500" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-16 left-0 right-0 z-40 lg:hidden bg-white border-b border-[#c6f6d5] shadow-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {['Tentang', 'Pengamanan', 'Operasi', 'Latihan', 'Teritorial', 'Hasil'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm font-medium text-gray-500 transition hover:bg-green-50"
                >
                  {item === 'Hasil' ? 'Hasil Pengecekan' : item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative py-20 md:py-32 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://i.ibb.co.com/VcwXfLdQ/image.jpg")',
            filter: 'brightness(0.2) contrast(1.2)',
            transform: 'scale(1.05)'
          }}
        />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-6xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white drop-shadow-2xl">Sistem Pengecekan Dokumen</h1>
          <p className="text-lg md:text-2xl text-green-50 font-medium drop-shadow-lg">Seksi Pengamanan dan Operasi Denmadam IV/ Diponegoro</p>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900"
          >
            Apa itu Sistem Pengecekan Dokumen?
          </motion.h2>
          <div className="max-w-3xl mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg leading-relaxed mb-8 text-gray-700 text-center"
            >
              Sistem Pengecekan Dokumen adalah platform digital yang dirancang untuk memverifikasi, mengelola, dan mengarsipkan dokumen organisasi secara efisien dan terstruktur. Platform ini memfasilitasi kolaborasi real-time antar tim, memudahkan pelacakan revisi dokumen, serta memastikan setiap dokumen memenuhi standar kualitas yang telah ditetapkan oleh Seksi Pengamanan dan Operasi Denmadam IV/Diponegoro.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: CheckCircle, title: 'Verifikasi Cepat', desc: 'Proses pengecekan yang efisien' },
                { icon: Users, title: 'Kolaborasi Tim', desc: 'Bekerja sama secara real-time' },
                { icon: History, title: 'Riwayat Revisi', desc: 'Lacak semua perubahan dokumen' },
                { icon: Archive, title: 'Arsip Terstruktur', desc: 'Organisir dokumen dengan mudah' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="rounded-lg p-4 bg-[#dcfce7] border border-[#86efac]"
                >
                  <item.icon className="w-6 h-6 text-[#059669] mb-2" />
                  <div className="text-sm font-semibold text-gray-900">{item.title}</div>
                  <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sections Container */}
      <div className="py-10 px-6 space-y-16 max-w-6xl mx-auto">
        {SECTIONS.map((section, sIdx) => (
          <motion.section 
            key={section.id} 
            id={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: sIdx * 0.1 }}
            className="rounded-2xl overflow-hidden bg-white border border-[#c6f6d5] shadow-sm hover:shadow-md transition-shadow"
          >
            <div 
              className="p-6 md:p-8 lg:p-10 border-b border-[#c6f6d5]"
              style={{ background: `linear-gradient(135deg, ${section.color}20, ${section.color}08)` }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div 
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                  style={{ backgroundColor: section.color }}
                >
                  <section.icon className="w-6 h-6 md:w-7 md:h-7" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">{section.title}</h3>
                  <p className="text-xs md:text-sm text-gray-500">{section.desc}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 p-6 md:p-8 lg:p-10">
              {FOLDERS.map((folder) => (
                <button 
                  key={folder.name}
                  onClick={() => setSelectedFolder({ section: section.title, folder: folder.name, color: section.color })}
                  className="group rounded-xl p-4 md:p-6 text-left border border-[#c6f6d5] bg-[#f0fdf4] transition-all hover:-translate-y-1 hover:shadow-lg hover:border-green-500"
                >
                  <div 
                    className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center mb-3 md:mb-4"
                    style={{ backgroundColor: `${section.color}20` }}
                  >
                    <folder.icon className="w-5 h-5" style={{ color: section.color }} />
                  </div>
                  <div className="font-semibold text-xs md:text-sm mb-2 text-gray-900">{folder.name}</div>
                  <div className="flex items-center gap-1 text-xs font-medium" style={{ color: section.color }}>
                    Buka <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>
          </motion.section>
        ))}

        {/* Hasil Pengecekan Section */}
        <motion.section 
          id="hasil"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden bg-white border border-[#c6f6d5] shadow-sm"
        >
          <div className="p-6 md:p-8 lg:p-10 bg-gradient-to-br from-[#10b98120] to-[#10b98108] border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#10b981] text-white">
                  <CheckSquare className="w-6 h-6 md:w-7 md:h-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg md:text-2xl font-bold text-gray-900">Hasil Pengecekan Dokumen</h3>
                  <p className="text-xs md:text-sm text-gray-500">Lihat ringkasan status pengecekan dokumen per bagian</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 p-6 md:p-8 lg:p-10">
            {SECTIONS.map((f) => (
              <button 
                key={f.id}
                onClick={() => setSelectedResult({ section: f.title, color: f.color })}
                className="group rounded-xl p-4 md:p-6 text-left border border-gray-200 bg-[#f8faf9] transition-all hover:-translate-y-1 hover:shadow-lg hover:border-green-500"
              >
                <div 
                  className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center mb-3 md:mb-4"
                  style={{ backgroundColor: `${f.color}20` }}
                >
                  <f.icon className="w-5 h-5" style={{ color: f.color }} />
                </div>
                <div className="font-semibold text-xs md:text-sm mb-2 text-gray-900">{f.title}</div>
              </button>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-gray-600">© 2026 SIPENDOK — Seksi Pengamanan dan Operasi Denmadam IV/Diponegoro</p>
          <p className="text-xs text-gray-500 mt-2">Terintegrasi dengan Google Docs untuk Manajemen Dokumen yang Optimal</p>
        </div>
      </footer>

      {/* Folder Modal */}
      <AnimatePresence>
        {selectedFolder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-4 bg-black/50">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="rounded-2xl p-6 md:p-8 max-w-md w-full border bg-white border-[#c6f6d5] shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h3 className="text-base md:text-lg font-bold text-gray-900">{selectedFolder.folder}</h3>
                <button 
                  onClick={() => setSelectedFolder(null)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div 
                className="rounded-lg p-3 md:p-4 mb-4 md:mb-6 border"
                style={{ backgroundColor: `${selectedFolder.color}15`, borderColor: `${selectedFolder.color}30`, color: selectedFolder.color }}
              >
                <p className="text-xs md:text-sm"><strong>{selectedFolder.section}</strong> — {selectedFolder.folder}</p>
              </div>
              <div className="space-y-2 md:space-y-3">
                <button 
                  onClick={() => window.open(FOLDER_LINKS[`${selectedFolder.section}-${selectedFolder.folder}`] || 'https://drive.google.com', '_blank')}
                  className="w-full rounded-lg p-3 md:p-4 flex items-center gap-3 border border-[#c6f6d5] bg-[#f0fdf4] transition hover:border-green-500 hover:bg-green-50"
                >
                  <ExternalLink className="w-5 h-5 text-[#059669]" />
                  <div className="text-left min-w-0">
                    <div className="text-xs md:text-sm font-semibold text-gray-900">Buka di Google Drive</div>
                    <div className="text-xs text-gray-500">Kelola dan unggah dokumen</div>
                  </div>
                </button>
                <button 
                  onClick={() => {
                    setSelectedResult({ section: selectedFolder.section, color: selectedFolder.color });
                    setSelectedFolder(null);
                  }}
                  className="w-full rounded-lg p-3 md:p-4 flex items-center gap-3 border border-[#c6f6d5] bg-[#f0fdf4] transition hover:border-green-500 hover:bg-green-50"
                >
                  <Eye className="w-5 h-5 text-gray-500" />
                  <div className="text-left min-w-0">
                    <div className="text-xs md:text-sm font-semibold text-gray-900">Lihat Status</div>
                    <div className="text-xs text-gray-500">Cek status pengecekan dokumen</div>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Result Modal */}
      <AnimatePresence>
        {selectedResult && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-4 bg-black/50">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="rounded-2xl p-6 md:p-8 max-w-md w-full border bg-white border-[#c6f6d5] shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900">{selectedResult.section}</h3>
                </div>
                <button 
                  onClick={() => setSelectedResult(null)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-2 md:space-y-3">
                {[
                  { name: 'Revisi Diperlukan', status: 'revisi', color: '#f97316' },
                  { name: 'Tidak Diperlukan Revisi', status: 'tidakDiperlukan', color: '#06b6d4' }
                ].map((item) => {
                  const linkKey = `${selectedResult.section}-${item.status}`;

                  return (
                    <div 
                      key={item.status}
                      onClick={() => window.open(STATUS_DRIVE_LINKS[linkKey] || 'https://drive.google.com', '_blank')}
                      className="rounded-lg p-3 md:p-4 border border-gray-200 bg-[#f8faf9] cursor-pointer transition hover:border-green-500 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                          <span className="text-xs md:text-sm font-semibold text-gray-900 truncate">{item.name}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 rounded-lg p-4 flex items-center gap-3 z-50 bg-[#10b981] text-white shadow-2xl"
          >
            <CheckCircle className="w-5 h-5" />
            <div>
              <div className="font-semibold text-sm">Data Diperbarui</div>
              <div className="text-xs opacity-90">Jumlah dokumen telah diperbarui</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
