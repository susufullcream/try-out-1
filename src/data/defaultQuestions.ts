import { OPTION_KEYS, OptionKey, Question, QuestionPack } from '../types/cbt';

export const STORAGE_PACKS_KEY = 'ukmppd_cbt_question_packs_v1';
export const STORAGE_PARTICIPANT_KEY = 'ukmppd_cbt_participant_name_v1';

export const DEFAULT_PEDIATRIC_QUESTIONS: Question[] = [
  {
    id: 'ped-resp-01',
    skdi: '4A',
    sistemOrgan: 'Sistem Respirasi',
    divisi: 'Divisi Pediatri',
    vignette:
      'Seorang anak laki-laki usia 2 tahun dibawa orang tuanya ke IGD RS pada malam hari dengan keluhan sesak napas dan batuk yang terdengar keras seperti menggonggong sejak 6 jam yang lalu. Keluhan didahului demam sumer-sumer (38,1°C) dan pilek sejak 2 hari sebelumnya. Pada pemeriksaan fisik didapatkan anak tampak gelisah, frekuensi napas 38 kali/menit, nadi 124 kali/menit, suhu 38,0°C, suara serak, retraksi suprasternal dan interkostal ringan, serta terdengar stridor inspiratorik saat anak dalam keadaan tenang maupun menangis. Pada foto polos servikal AP didapatkan gambaran penyempitan trakea subglotis simetris (steeple sign) seperti pada gambar penunjang.',
    pertanyaan:
      'Apakah tatalaksana farmakologis awal yang paling tepat diberikan pada pasien ini?',
    imageUrl: '/src/assets/images/radiograph_steeple_sign_1796988703243.jpg',
    imageCaption: 'Foto Polos Servikal AP: Tampak penyempitan simetris lumen trakea subglotis (steeple sign).',
    pilihan: {
      A: 'Deksametason 0,6 mg/kgBB dosis tunggal (IM/PO) dan nebulisasi epinefrin',
      B: 'Ampisilin-sulbaktam intravena dan intubasi endotrakeal segera',
      C: 'Nebulisasi salbutamol dan ipratropium bromida setiap 20 menit',
      D: 'Seftriakson intravena 50 mg/kgBB dan oksigen masker non-rebreathing',
      E: 'Prednison oral 1 mg/kgBB selama 5 hari dan mukolitik oral',
    },
    kunci: 'A',
    pembahasan:
      'Diagnosis kerja pasien ini adalah Croup (Laringotrakeobronkitis Akut) derajat sedang, ditandai oleh usia 6 bulan–3 tahun, prodromal ISPA, suara serak, batuk menggonggong (barking cough), stridor inspiratorik saat istirahat, retraksi dinding dada, serta gambaran klasik steeple sign pada foto servikal AP. Tatalaksana utama menurut pedoman UKMPPD & IDAI adalah kortikosteroid sistemik berupa deksametason 0,6 mg/kgBB dosis tunggal (oral, IM, atau IV) untuk menurunkan edema laring. Karena pasien sudah menunjukkan stridor saat istirahat dan retraksi (derajat sedang-berat), ditambahkan nebulisasi epinefrin rasemik atau L-epinefrin 1:1000 untuk efek vasokonstriksi cepat pada mukosa subglotis. Pilihan B dan D keliru karena croup umumnya disebabkan virus (Parainfluenza) bukan epiglotitis bakterial; intubasi hanya dilakukan bila gagal napas. Pilihan C adalah terapi asma/bronkiolitis, bukan obstruksi saluran napas atas.',
  },
  {
    id: 'ped-cardio-02',
    skdi: '3B',
    sistemOrgan: 'Sistem Kardiovaskular',
    divisi: 'Divisi Pediatri',
    vignette:
      'Seorang bayi perempuan usia 9 bulan dibawa ibunya ke IGD dengan keluhan tiba-tiba tampak sangat biru di bibir dan ujung jari disertai napas cepat dan dalam setelah menangis kencang selama 15 menit. Menurut ibu, sejak usia 4 bulan bayi sering terlihat agak kebiruan saat menyusu atau menangis, dan sering menekuk kedua lututnya ke arah dada saat lelah. Pada pemeriksaan fisik didapatkan sianosis sentral berat, jari tabuh (clubbing finger), nadi 156 kali/menit, frekuensi napas 48 kali/menit, SpO2 68% pada udara ruangan, serta terdengar bising ejeksi sistolik derajat 3/6 di sela iga II–III linea parasternalis sinistra dengan bunyi jantung S2 tunggal. Hasil foto toraks AP ditunjukkan pada gambar penunjang.',
    pertanyaan:
      'Apakah langkah tatalaksana awal yang paling tepat segera dilakukan di IGD untuk mengatasi kondisi akut pasien tersebut?',
    imageUrl: '/src/assets/images/radiograph_boot_heart_1796988701931.jpg',
    imageCaption: 'Foto Toraks AP: Jantung berbentuk sepatu bot (boot-shaped heart / coeur en sabot) dengan vaskularisasi paru berkurang.',
    pilihan: {
      A: 'Memposisikan bayi knee-chest, pemberian oksigen aliran tinggi, serta injeksi morfin sulfat 0,1–0,2 mg/kgBB',
      B: 'Pemberian furosemid 1 mg/kgBB IV dan pembatasan cairan ketat',
      C: 'Pemberian digoksin IV dan kaptopril oral untuk menurunkan afterload',
      D: 'Pemberian infus prostaglandin E1 (PGE1) dosis rumatan dan posisi supine datar',
      E: 'Resusitasi cairan cepat NaCl 0,9% 40 mL/kgBB dalam 15 menit',
    },
    kunci: 'A',
    pembahasan:
      'Pasien mengalami serangan sianotik hiperakut (hypercyanotic spell / Tet spell) pada Tetralogy of Fallot (TOF). Diagnosis TOF ditegakkan dari riwayat sianosis sejak dini, kebiasaan knee-chest/squatting, clubbing finger, bising ejeksi sistolik stenosis pulmonal di ICS II-III kiri, S2 tunggal, serta foto toraks boot-shaped heart (apeks terangkat akibat hipertrofi ventrikel kanan dan segmen arteri pulmonalis cekung). Tata laksana emergensi Tet spell bertujuan meningkatkan resistensi vaskular sistemik (SVR) dan menurunkan spasme infundibulum ventrikel kanan agar pirau kanan-ke-kiri berkurang: (1) posisikan knee-chest segera, (2) berikan oksigen 100%, (3) tenangkan anak dan berikan morfin sulfat 0,1–0,2 mg/kgBB SC/IM/IV untuk menekan pusat napas dan mengurangi spasme infundibulum (bila perlu diikuti propranolol IV atau natrium bikarbonat bila asidosis). Pilihan B dan C digunakan pada gagal jantung kongestif pirau kiri-ke-kanan (misal VSD), sedangkan PGE1 (D) terutama untuk lesi ductus-dependent neonatus, bukan tata laksana awal Tet spell pada bayi 9 bulan.',
  },
  {
    id: 'ped-gastro-03',
    skdi: '4A',
    sistemOrgan: 'Sistem Gastrointestinal & Nutrisi',
    divisi: 'Divisi Pediatri',
    vignette:
      'Seorang anak laki-laki usia 16 bulan dibawa ke Puskesmas dengan keluhan diare cair lebih dari 8 kali sehari tanpa darah sejak 2 hari yang lalu disertai muntah 3 kali. Pada pemeriksaan fisik didapatkan berat badan 6,2 kg, panjang badan 76 cm (BB/PB < -3 SD), tampak wajah seperti orang tua (old man face), tulang iga gambang, atrofi otot gluteus (baggy pants), disertai edema ringan pada kedua punggung kaki. Anak tampak sangat haus, mata cekung, dan turgor kulit kembali sangat lambat (> 2 detik). Akral teraba hangat, nadi 124 kali/menit teraba kuat, dan CRT < 2 detik.',
    pertanyaan:
      'Bagaimana protokol rehidrasi yang paling tepat diberikan pada pasien ini?',
    pilihan: {
      A: 'ReSoMal 5 mL/kgBB oral/NGT setiap 30 menit selama 2 jam pertama, dilanjutkan 5–10 mL/kgBB/jam selama 4–10 jam',
      B: 'Infus Ringer Laktat 30 mL/kgBB dalam 30 menit pertama, dilanjutkan 70 mL/kgBB dalam 2,5 jam berikutnya',
      C: 'Oralit standar WHO 75 mL/kgBB diberikan habis dalam 3 jam pertama',
      D: 'Infus NaCl 0,9% 20 mL/kgBB bolus cepat diulang hingga 3 kali',
      E: 'Infus Dekstrosa 5% dalam NaCl 0,45% dengan kecepatan rumatan harian langsung tanpa rehidrasi awal',
    },
    kunci: 'A',
    pembahasan:
      'Pasien menderita Gizi Buruk tipe marasmik-kwashiorkor (BB/PB < -3 SD disertai tanda marasmus seperti baggy pants/iga gambang dan edema dorsum pedis) dengan komplikasi Diare Akut Dehidrasi Berat (mata cekung, turgor sangat lambat) TANPA tanda syok (akral hangat, nadi kuat, CRT < 2 detik). Prinsip 10 Langkah Tatalaksana Gizi Buruk (WHO/Kemenkes RI): anak gizi buruk dengan dehidrasi TIDAK BOLEH langsung diguyur cairan intravena (Rencana Terapi C standar seperti pilihan B atau D) kecuali terdapat tanda syok hipovolemik, karena jantung pada gizi buruk mengalami atrofi miokard dan berisiko tinggi mengalami gagal jantung serta overload cairan. Oralit standar WHO (pilihan C) mengandung natrium terlalu tinggi dan kalium terlalu rendah untuk anak gizi buruk. Oleh karena itu, pilihan paling tepat adalah rehidrasi oral/NGT menggunakan ReSoMal (Rehydration Solution for Malnutrition) sebanyak 5 mL/kgBB setiap 30 menit selama 2 jam pertama, lalu 5–10 mL/kgBB/jam pada jam ke-3 hingga ke-10 secara bergantian dengan F-75 sambil memantau ketat tanda overload.',
  },
  {
    id: 'ped-hema-04',
    skdi: '4A',
    sistemOrgan: 'Sistem Hematologi & Infeksi Tropis',
    divisi: 'Divisi Pediatri',
    vignette:
      'Seorang anak perempuan usia 8 tahun dengan berat badan 25 kg dibawa ke IGD RS karena tampak lemah dan gelisah sejak 3 jam yang lalu. Sebelumnya pasien mengalami demam tinggi mendadak terus-menerus selama 5 hari, disertai nyeri kepala, nyeri otot, mual, dan bintik-bintik merah di lengan. Sejak pagi tadi demam justru turun menjadi 36,4°C, namun pasien mengeluh nyeri perut hebat. Pada pemeriksaan fisik didapatkan kesadaran somnolen-gelisah, tekanan darah 80/60 mmHg, frekuensi nadi 142 kali/menit teraba kecil dan lemah, frekuensi napas 32 kali/menit, akral dingin dan lembap, serta waktu pengisian kapiler (CRT) > 3 detik. Hasil laboratorium menunjukkan Hb 15,8 g/dL, Hematokrit 49%, Leukosit 3.100/µL, dan Trombosit 32.000/µL.',
    pertanyaan:
      'Apakah tata laksana resusitasi cairan awal yang paling tepat pada kasus ini?',
    pilihan: {
      A: 'Berikan bolus kristaloid isotonik (RL atau NaCl 0,9%) 10–20 mL/kgBB secepatnya dalam 15–30 menit, lalu evaluasi ulang tanda vital dan hematokrit',
      B: 'Berikan infus cairan kristaloid 7 mL/kgBB/jam dan pantau di ruang rawat inap biasa',
      C: 'Segera transfusi konsentrat trombosit (TC) 10 mL/kgBB untuk mencegah perdarahan masif',
      D: 'Berikan koloid HES 20 mL/kgBB sebagai cairan lini pertama dan dopamin drip',
      E: 'Berikan infus RL sesuai kebutuhan rumatan Holliday-Segar (1.600 mL/24 jam)',
    },
    kunci: 'A',
    pembahasan:
      'Pasien menunjukkan manifestasi klinis klasik Demam Berdarah Dengue Derajat III / Dengue Shock Syndrome (DSS): demam hari ke-5 yang mendadak turun (fase kritis), nyeri perut hebat (warning sign), hemokonsentrasi (Ht 49%), trombositopenia berat (32.000/µL), serta tanda kegagalan sirkulasi/syok terkompensasi hingga dekompensasi (tekanan nadi menyempit 20 mmHg yaitu 80/60 mmHg, takikardia dengan nadi kecil dan lemah, akral dingin, CRT > 3 detik). Menurut pedoman WHO dan UKK Infeksi Pediatri Tropis IDAI, tatalaksana segera DSS adalah resusitasi cairan kristaloid isotonik (Ringer Laktat atau NaCl 0,9%) sebanyak 10–20 mL/kgBB bolus cepat dalam 15–30 menit (untuk 25 kg berarti 250–500 mL) disertai oksigenasi dan evaluasi klinis serta hematokrit ulang. Pilihan B adalah dosis DBD tanpa syok (derajat I–II); pilihan C keliru karena transfusi trombosit bukan prioritas utama pada DSS tanpa perdarahan aktif masif dan justru berbahaya jika dilakukan sebelum resusitasi syok; pilihan D koloid diberikan bila syok menetap setelah bolus kristaloid pertama.',
  },
  {
    id: 'ped-neuro-05',
    skdi: '4A',
    sistemOrgan: 'Sistem Neurologi',
    divisi: 'Divisi Pediatri',
    vignette:
      'Seorang anak laki-laki usia 18 bulan dibawa ibunya ke IGD RS karena mengalami kejang di rumah sekitar 1 jam yang lalu. Kejang berbentuk kelojotan seluruh tubuh (tonik-klonik umum) selama sekitar 3 menit, mata mendelik ke atas, dan langsung menangis serta sadar penuh setelah kejang berhenti. Saat kejang terjadi suhu tubuh anak terukur 39,2°C. Pasien baru pertama kali mengalami kejang seperti ini dan belum ada episode kejang berulang dalam 24 jam terakhir. Riwayat tumbuh kembang sesuai usia dan tidak ada riwayat kejang tanpa demam di keluarga. Pada pemeriksaan fisik di IGD didapatkan anak sadar penuh, aktif, suhu 38,6°C, faring hiperemis, tanda rangsang meningeal negatif, dan tidak ditemukan defisit neurologis fokal.',
    pertanyaan:
      'Apakah diagnosis dan rencana terapi rumatan/pencegahan yang paling tepat untuk pasien ini?',
    pilihan: {
      A: 'Kejang demam sederhana; cukup berikan antipiretik serta diazepam intermiten saat demam, tanpa perlu antikonvulsan rumatan jangka panjang',
      B: 'Kejang demam kompleks; mulai terapi rumatan asam valproat oral selama 1 tahun',
      C: 'Kejang demam sederhana; lakukan pungsi lumbal rutin dan berikan fenobarbital rumatan selama 1 tahun',
      D: 'Meningitis viral; rawat inap isolasi dan berikan asiklovir intravena selama 14 hari',
      E: 'Epilepsi umum idiopatik; jadwalkan EEG cito dan mulai karbamazepin oral',
    },
    kunci: 'A',
    pembahasan:
      'Pasien memenuhi seluruh kriteria Kejang Demam Sederhana menurut Konsensus Penatalaksanaan Kejang Demam IDAI: (1) usia antara 6 bulan hingga 5 tahun, (2) bangkitan kejang umum tonik-klonik, (3) durasi singkat (< 15 menit, pada kasus ini 3 menit), (4) tidak berulang dalam 24 jam, dan (5) tidak ditemukan defisit neurologis sebelum maupun sesudah kejang serta tanpa tanda infeksi SSP (kaku kuduk negatif). Pada kejang demam sederhana tanpa faktor risiko khusus (seperti kelainan neurologis berat, kejang fokal, atau riwayat kejang demam > 4 kali/tahun), pengobatan rumatan jangka panjang (asam valproat atau fenobarbital selama 1 tahun seperti pada pilihan B dan C) TIDAK diindikasikan karena efek samping obat melebihi manfaatnya. Pungsi lumbal tidak rutin dilakukan pada anak > 18 bulan bila tidak ada tanda rangsang meningeal atau kecurigaan meningitis. Penatalaksanaan yang tepat adalah terapi demam (parasetamol), mencari serta mengobati sumber infeksi (ISPA/faringitis), edukasi orang tua, serta pemberian profilaksis intermiten diazepam oral (0,3 mg/kgBB tiap 8 jam) atau rektal hanya bila anak demam ≥ 38,5°C pada 48 jam pertama.',
  },
];

export const DEFAULT_PACK: QuestionPack = {
  id: 'pack-ukmppd-pediatri-default',
  nama: 'UKMPPD Nasional — Divisi Pediatri (5 Kasus Inti)',
  deskripsi:
    'Paket simulasi vignette klinis standar UKMPPD divisi ilmu kesehatan anak mencakup Respirasi, Kardiovaskular, Gastroenterologi & Nutrisi, Infeksi Tropis, dan Neurologi.',
  divisiUtama: 'Divisi Pediatri',
  defaultDurationMinutes: 10,
  createdAt: '2026-01-01T00:00:00.000Z',
  isDefault: true,
  soal: DEFAULT_PEDIATRIC_QUESTIONS,
};

export const SAMPLE_IMPORT_JSON = JSON.stringify(
  {
    nama: 'Tryout Mini UKMPPD — Pediatri Tambahan',
    deskripsi: 'Paket soal latihan tambahan hasil import JSON.',
    divisiUtama: 'Divisi Pediatri',
    defaultDurationMinutes: 10,
    soal: [
      {
        id: 'import-ped-01',
        skdi: '4A',
        sistemOrgan: 'Sistem Nefrologi & Urologi',
        divisi: 'Divisi Pediatri',
        vignette:
          'Seorang anak laki-laki usia 6 tahun dibawa ibunya ke poli anak karena bengkak pada kedua kelopak mata terutama saat bangun pagi sejak 5 hari yang lalu, kemudian diikuti bengkak pada tungkai dan perut. Urin tampak berbusa namun tidak berwarna kemerahan. Tekanan darah 100/70 mmHg. Hasil laboratorium menunjukkan albumin serum 1,9 g/dL, kolesterol total 310 mg/dL, dan proteinuria +4 pada urinalisis.',
        pertanyaan:
          'Apakah tatalaksana lini pertama yang paling tepat diberikan pada pasien ini?',
        pilihan: {
          A: 'Prednison oral dosis penuh 2 mg/kgBB/hari (atau 60 mg/m2/hari) selama 4 minggu',
          B: 'Furosemid intravena dosis tinggi sebagai monoterapi utama',
          C: 'Antibiotik penisilin benzatin intramuskular dan pembatasan protein',
          D: 'Siklofosfamid oral selama 8 minggu sejak awal diagnosis',
          E: 'Transfusi albumin 20% rutin setiap hari tanpa steroid',
        },
        kunci: 'A',
        pembahasan:
          'Pasien mengalami Sindrom Nefrotik Idiopatik (edema anasarka/periorbita, proteinuria masif +4, hipoalbuminemia < 2,5 g/dL, dan hiperkolesterolemia > 200 mg/dL) tanpa hipertensi maupun hematuria makroskopik. Terapi inisial lini pertama menurut IDAI adalah prednison oral dosis penuh 2 mg/kgBB/hari (maksimal 80 mg/hari) selama 4 minggu, dilanjutkan dosis selang sehari (alternating) selama 4 minggu berikutnya.',
      },
    ],
  },
  null,
  2
);

export function loadQuestionPacks(): QuestionPack[] {
  try {
    const raw = localStorage.getItem(STORAGE_PACKS_KEY);
    if (!raw) {
      return [DEFAULT_PACK];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [DEFAULT_PACK];
    }
    const valid = parsed.filter(isValidQuestionPack);
    return valid.length > 0 ? valid : [DEFAULT_PACK];
  } catch {
    return [DEFAULT_PACK];
  }
}

export function saveQuestionPacks(packs: QuestionPack[]): void {
  try {
    localStorage.setItem(STORAGE_PACKS_KEY, JSON.stringify(packs));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function isValidQuestion(item: unknown): item is Question {
  if (!item || typeof item !== 'object') return false;
  const q = item as Record<string, unknown>;
  if (typeof q.vignette !== 'string' || !q.vignette.trim()) return false;
  if (typeof q.pertanyaan !== 'string' || !q.pertanyaan.trim()) return false;
  if (typeof q.pembahasan !== 'string' || !q.pembahasan.trim()) return false;
  if (!q.pilihan || typeof q.pilihan !== 'object') return false;

  const pilihan = q.pilihan as Record<string, unknown>;
  for (const key of OPTION_KEYS) {
    if (typeof pilihan[key] !== 'string' || !(pilihan[key] as string).trim()) {
      return false;
    }
  }

  if (typeof q.kunci !== 'string' || !OPTION_KEYS.includes(q.kunci as OptionKey)) {
    return false;
  }

  return true;
}

export function isValidQuestionPack(item: unknown): item is QuestionPack {
  if (!item || typeof item !== 'object') return false;
  const p = item as Record<string, unknown>;
  if (typeof p.id !== 'string' || typeof p.nama !== 'string') return false;
  if (!Array.isArray(p.soal) || p.soal.length === 0) return false;
  return p.soal.every(isValidQuestion);
}

export function parseImportedQuestionsJson(
  rawJson: string,
  fallbackPackName: string
): { pack?: QuestionPack; error?: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return {
      error: 'Format JSON tidak valid. Pastikan tanda kutip, koma, dan kurung kurawal sudah benar.',
    };
  }

  let rawQuestions: unknown[] = [];
  let packName = fallbackPackName.trim() || 'Paket Soal Import JSON';
  let packDesc = 'Paket soal vignette klinis UKMPPD yang diimpor melalui JSON.';
  let divisiUtama = 'Campuran / Umum';
  let defaultDuration = 10;

  if (Array.isArray(parsed)) {
    rawQuestions = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    if (!Array.isArray(obj.soal)) {
      return {
        error:
          'Objek JSON harus memiliki properti array "soal" (atau langsung berupa array [...] dari objek soal).',
      };
    }
    rawQuestions = obj.soal;
    if (typeof obj.nama === 'string' && obj.nama.trim()) {
      packName = obj.nama.trim();
    }
    if (typeof obj.deskripsi === 'string' && obj.deskripsi.trim()) {
      packDesc = obj.deskripsi.trim();
    }
    if (typeof obj.divisiUtama === 'string' && obj.divisiUtama.trim()) {
      divisiUtama = obj.divisiUtama.trim();
    }
    if (typeof obj.defaultDurationMinutes === 'number' && obj.defaultDurationMinutes > 0) {
      defaultDuration = Math.min(240, Math.round(obj.defaultDurationMinutes));
    }
  } else {
    return {
      error: 'Struktur JSON harus berupa objek paket soal atau array daftar soal.',
    };
  }

  if (rawQuestions.length === 0) {
    return { error: 'Daftar soal tidak boleh kosong (minimal 1 soal).' };
  }

  const normalizedQuestions: Question[] = [];
  for (let i = 0; i < rawQuestions.length; i++) {
    const item = rawQuestions[i] as Record<string, unknown>;
    if (!item || typeof item !== 'object') {
      return { error: `Soal ke-${i + 1} bukan objek JSON yang valid.` };
    }

    const vignette = typeof item.vignette === 'string' ? item.vignette.trim() : '';
    const pertanyaan = typeof item.pertanyaan === 'string' ? item.pertanyaan.trim() : '';
    const pembahasan = typeof item.pembahasan === 'string' ? item.pembahasan.trim() : '';
    const sistemOrgan =
      typeof item.sistemOrgan === 'string' && item.sistemOrgan.trim()
        ? item.sistemOrgan.trim()
        : 'Umum';
    const skdi =
      typeof item.skdi === 'string' && item.skdi.trim() ? item.skdi.trim() : '4A';
    const divisi =
      typeof item.divisi === 'string' && item.divisi.trim()
        ? item.divisi.trim()
        : divisiUtama;

    if (!vignette) {
      return { error: `Soal ke-${i + 1}: properti "vignette" wajib diisi teks kasus klinis.` };
    }
    if (!pertanyaan) {
      return { error: `Soal ke-${i + 1}: properti "pertanyaan" wajib diisi.` };
    }
    if (!pembahasan) {
      return { error: `Soal ke-${i + 1}: properti "pembahasan" wajib diisi.` };
    }

    const pilihanRaw = item.pilihan as Record<string, unknown> | undefined;
    if (!pilihanRaw || typeof pilihanRaw !== 'object') {
      return { error: `Soal ke-${i + 1}: properti objek "pilihan" (A-E) wajib diisi.` };
    }

    const pilihan = {} as Record<OptionKey, string>;
    for (const key of OPTION_KEYS) {
      const val = pilihanRaw[key];
      if (typeof val !== 'string' || !val.trim()) {
        return { error: `Soal ke-${i + 1}: pilihan "${key}" wajib diisi teks jawaban.` };
      }
      pilihan[key] = val.trim();
    }

    const kunciRaw = typeof item.kunci === 'string' ? item.kunci.trim().toUpperCase() : '';
    if (!OPTION_KEYS.includes(kunciRaw as OptionKey)) {
      return {
        error: `Soal ke-${i + 1}: properti "kunci" harus bernilai salah satu dari A, B, C, D, atau E.`,
      };
    }

    normalizedQuestions.push({
      id:
        typeof item.id === 'string' && item.id.trim()
          ? item.id.trim()
          : `soal-${Date.now()}-${i + 1}`,
      skdi,
      sistemOrgan,
      divisi,
      vignette,
      pertanyaan,
      imageUrl: typeof item.imageUrl === 'string' && item.imageUrl.trim() ? item.imageUrl.trim() : undefined,
      imageCaption:
        typeof item.imageCaption === 'string' && item.imageCaption.trim()
          ? item.imageCaption.trim()
          : undefined,
      pilihan,
      kunci: kunciRaw as OptionKey,
      pembahasan,
    });
  }

  const pack: QuestionPack = {
    id: `pack-${Date.now()}`,
    nama: packName,
    deskripsi: packDesc,
    divisiUtama,
    defaultDurationMinutes: defaultDuration,
    createdAt: new Date().toISOString(),
    isDefault: false,
    soal: normalizedQuestions,
  };

  return { pack };
}
