export interface Materi {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  subMateriCount: number;
  soalCount: number;
  gradient: string;
  icon: string;
  content?: MateriContent[];
}

export interface MateriContent {
  heading: string;
  paragraphs: string[];
  tips?: string[];
  examples?: { question: string; answer: string; explanation: string }[];
}

export const materiList: Materi[] = [
  {
    id: 'logika-matematika',
    title: 'Logika Matematika',
    description: 'Pelajari pola bilangan, deret angka, logika aritmatika, dan penyelesaian soal matematika psikotes.',
    category: 'Logika',
    difficulty: 'Mudah',
    subMateriCount: 12,
    soalCount: 45,
    gradient: 'from-blue-100 to-blue-200',
    icon: 'Calculator',
  },
  {
    id: 'verbal-analogi',
    title: 'Verbal Analogi',
    description: 'Kuasai hubungan kata, sinonim, antonim, dan analogi verbal untuk tes psikotes.',
    category: 'Verbal',
    difficulty: 'Mudah',
    subMateriCount: 8,
    soalCount: 32,
    gradient: 'from-emerald-100 to-emerald-200',
    icon: 'MessageSquare',
  },
  {
    id: 'angka-berkolom',
    title: 'Angka Berkolom (Kraepelin)',
    description: 'Latih kecepatan dan ketepatan menghitung dengan metode angka berkolom atau tes Kraepelin.',
    category: 'Numerik',
    difficulty: 'Sedang',
    subMateriCount: 6,
    soalCount: 60,
    gradient: 'from-amber-100 to-amber-200',
    icon: 'Grid3x3',
  },
  {
    id: 'tes-kraepelin',
    title: 'Tes Kraepelin (Pauli)',
    description: 'Pelajari teknik mengerjakan tes Kraepelin/Pauli dengan efektif dan akurat.',
    category: 'Numerik',
    difficulty: 'Sedang',
    subMateriCount: 5,
    soalCount: 50,
    gradient: 'from-rose-100 to-rose-200',
    icon: 'Clock',
  },
  {
    id: 'tes-wartegg',
    title: 'Tes Wartegg',
    description: 'Pahami cara mengerjakan tes gambar Wartegg dan interpretasi hasilnya.',
    category: 'Gambar',
    difficulty: 'Sedang',
    subMateriCount: 4,
    soalCount: 20,
    gradient: 'from-purple-100 to-purple-200',
    icon: 'Palette',
  },
  {
    id: 'tes-fokus',
    title: 'Tes Fokus (Kraepelin)',
    description: 'Latih konsentrasi dan fokus dengan tes khusus yang sering muncul di psikotes.',
    category: 'Khusus',
    difficulty: 'Sulit',
    subMateriCount: 7,
    soalCount: 35,
    gradient: 'from-blue-100 to-cyan-200',
    icon: 'Target',
  },
  {
    id: 'tes-epps',
    title: 'Tes EPPS (Kepribadian)',
    description: 'Pelajari tes Edwards Personal Preference Schedule (EPPS) untuk mengukur kepribadian.',
    category: 'Khusus',
    difficulty: 'Mudah',
    subMateriCount: 5,
    soalCount: 25,
    gradient: 'from-teal-100 to-teal-200',
    icon: 'User',
  },
  {
    id: 'logika-penalaran',
    title: 'Logika Penalaran',
    description: 'Asah kemampuan penalaran logis, silogisme, dan berpikir kritis.',
    category: 'Logika',
    difficulty: 'Sedang',
    subMateriCount: 10,
    soalCount: 40,
    gradient: 'from-indigo-100 to-indigo-200',
    icon: 'Brain',
  },
  {
    id: 'tes-spasial',
    title: 'Tes Spasial & Gambar',
    description: 'Latih kemampuan visual spasial, rotasi gambar, dan pola bentuk.',
    category: 'Gambar',
    difficulty: 'Sedang',
    subMateriCount: 6,
    soalCount: 30,
    gradient: 'from-violet-100 to-violet-200',
    icon: 'Shapes',
  },
];

export const materiDetailData: Record<string, MateriContent[]> = {
  'logika-matematika': [
    {
      heading: 'Pengertian Logika Matematika',
      paragraphs: [
        'Logika matematika adalah cabang matematika yang mempelajari penalaran dan struktur argumen menggunakan simbol-simbol formal. Dalam psikotes, logika matematika menguji kemampuan berpikir analitis dan pola penalaran.',        'Soal-soal logika matematika dalam psikotes umumnya meliputi: pola bilangan, deret angka, hubungan matematis, dan pemecahan masalah logis.',
      ],
      tips: [
        'Perhatikan selalu pola perubahan antar angka',
        'Identifikasi apakah deret menggunakan operasi tambah, kurang, kali, atau bagi',
        'Perhatikan pola selang-seling (ganjil-genap)',
        'Jika stuck, coba hitung selisih antar angka',
      ],
    },
    {
      heading: 'Jenis-jenis Deret Angka',
      paragraphs: [
        'Ada beberapa jenis deret angka yang sering muncul dalam psikotes. Memahami masing-masing jenis akan sangat membantu penyelesaian soal.',
      ],
    },
    {
      heading: '1. Deret Aritmatika',
      paragraphs: [
        'Deret aritmatika adalah deret dengan pola selisih tetap antar suku. Rumus: Un = a + (n-1)b, di mana a adalah suku pertama dan b adalah beda.',
        'Contoh: 2, 5, 8, 11, 14, ... (selisih +3)',
      ],
      examples: [
        {
          question: 'Tentukan suku ke-10 dari deret: 3, 7, 11, 15, ...',
          answer: '39',
          explanation: 'a = 3, b = 4. U10 = 3 + (10-1)×4 = 3 + 36 = 39',
        },
      ],
    },
    {
      heading: '2. Deret Geometri',
      paragraphs: [
        'Deret geometri adalah deret dengan pola perbandingan tetap (dikali atau dibagi dengan angka yang sama). Rumus: Un = a × r^(n-1).',
        'Contoh: 2, 6, 18, 54, ... (dikali 3)',
      ],
      examples: [
        {
          question: 'Tentukan suku ke-6 dari deret: 4, 8, 16, 32, ...',
          answer: '128',
          explanation: 'a = 4, r = 2. U6 = 4 × 2^(6-1) = 4 × 32 = 128',
        },
      ],
    },
    {
      heading: '3. Deret Fibonacci',
      paragraphs: [
        'Deret Fibonacci adalah deret di mana setiap suku merupakan jumlah dua suku sebelumnya.',
        'Contoh: 1, 1, 2, 3, 5, 8, 13, 21, ...',
      ],
      examples: [
        {
          question: 'Lengkapi deret: 2, 2, 4, 6, 10, 16, ...',
          answer: '26',
          explanation: 'Setiap angka adalah jumlah dua angka sebelumnya: 10 + 16 = 26',
        },
      ],
    },
    {
      heading: '4. Deret Kuadrat',
      paragraphs: [
        'Deret kuadrat adalah deret berdasarkan pola kuadrat bilangan asli: 1², 2², 3², 4², ...',
        'Contoh: 1, 4, 9, 16, 25, 36, 49, ...',
      ],
      examples: [
        {
          question: 'Lengkapi deret: 4, 9, 16, 25, 36, ...',
          answer: '49',
          explanation: 'Deret kuadrat: 2²=4, 3²=9, 4²=16, 5²=25, 6²=36, 7²=49',
        },
      ],
    },
    {
      heading: '5. Deret Pangkat Tiga',
      paragraphs: [
        'Deret pangkat tiga mengikuti pola 1³, 2³, 3³, 4³, ...',
        'Contoh: 1, 8, 27, 64, 125, ...',
      ],
    },
    {
      heading: '6. Deret Campuran',
      paragraphs: [
        'Deret campuran menggabungkan beberapa pola sekaligus, seperti aritmatika dan geometri, atau dengan selang-seling.',
        'Contoh: 1, 2, 4, 7, 11, 16, ... (selisih: +1, +2, +3, +4, +5)',
      ],
      examples: [
        {
          question: 'Lengkapi deret: 3, 5, 9, 15, 23, ...',
          answer: '33',
          explanation: 'Selisih bertambah +2 setiap langkah: +2, +4, +6, +8, +10. Jadi 23 + 10 = 33',
        },
      ],
    },
    {
      heading: 'Tips dan Trik Menyelesaikan Soal',
      paragraphs: [
        'Berikut adalah strategi efektif untuk mengerjakan soal logika matematika dalam psikotes:',
      ],
      tips: [
        'Baca seluruh deret terlebih dahulu sebelum mencari pola',
        'Hitung selisih antar angka untuk identifikasi pola aritmatika',
        'Bagi angka kedua dengan angka pertama untuk identifikasi pola geometri',
        'Perhatikan apakah ada dua pola yang selang-seling',
        'Jika angka naik turun, kemungkinan ada operasi ganda (kemudian kurangi, dll)',
        'Untuk deret campuran, perhatikan perubahan selisih antar angka',
        'Latih kecepatan menghitung agar tidak kehabisan waktu',
        'Kerjakan soal yang paling mudah terlebih dahulu',
      ],
    },
  ],
  'verbal-analogi': [
    {
      heading: 'Pengertian Verbal Analogi',
      paragraphs: [
        'Verbal analogi menguji kemampuan memahami hubungan antara kata-kata. Dalam tes ini, peserta harus mengidentifikasi hubungan semantik antar kata dan menemukan pasangan yang memiliki hubungan serupa.',
      ],
      tips: [
        'Identifikasi jenis hubungan: sinonim, antonim, cause-effect, part-whole, dll',
        'Buat kalimat singkat yang menghubungkan dua kata',
        'Pastikan hubungan berlaku dua arah',
        'Waspadai hubungan yang mirip tapi tidak identik',
      ],
    },
    {
      heading: 'Jenis-jenis Hubungan Kata',
      paragraphs: [
        'Berbagai jenis hubungan yang sering muncul dalam tes verbal analogi.',
      ],
    },
    {
      heading: '1. Sinonim (Persamaan Kata)',
      paragraphs: [
        'Hubungan antara dua kata yang memiliki makna serupa atau sama.',
      ],
      examples: [
        { question: 'BAHAGIA : SENANG = SEDIH : ?', answer: 'MURUNG', explanation: 'Sinonim: Bahagia = Senang, maka Sedih = Murung' },
      ],
    },
    {
      heading: '2. Antonim (Lawan Kata)',
      paragraphs: [
        'Hubungan antara dua kata yang memiliki makna berlawanan.',
      ],
      examples: [
        { question: 'PANAS : DINGIN = CEPAT : ?', answer: 'LAMBAT', explanation: 'Antonim: Panas lawan Dingin, maka Cepat lawan Lambat' },
      ],
    },
    {
      heading: '3. Cause and Effect (Sebab-Akibat)',
      paragraphs: [
        'Hubungan di mana satu kata menyebabkan kata lainnya terjadi.',
      ],
      examples: [
        { question: 'VIRUS : PENYAKIT = API : ?', answer: 'KEBAKARAN', explanation: 'Virus menyebabkan penyakit, api menyebabkan kebakaran' },
      ],
    },
    {
      heading: '4. Part-Whole (Bagian-Keseluruhan)',
      paragraphs: [
        'Hubungan di mana satu kata merupakan bagian dari kata lainnya.',
      ],
      examples: [
        { question: 'RODA : MOBIL = DAUN : ?', answer: 'POHON', explanation: 'Roda adalah bagian dari mobil, daun adalah bagian dari pohon' },
      ],
    },
    {
      heading: '5. Fungsi',
      paragraphs: [
        'Hubungan berdasarkan fungsi atau kegunaan.',
      ],
      examples: [
        { question: 'PISAU : MEMOTONG = PENGHAPUS : ?', answer: 'MENGHAPUS', explanation: 'Pisau untuk memotong, penghapus untuk menghapus' },
      ],
    },
    {
      heading: 'Tips Menyelesaikan Soal Verbal Analogi',
      paragraphs: ['Strategi efektif untuk tes verbal analogi:'],
      tips: [
        'Identifikasi hubungan pasangan pertama dengan tepat',
        'Cari pasangan yang memiliki jenis hubungan SAMA',
        'Jangan terpaku pada kata yang "terdengar" mirip',
        'Pastikan hubungan berlaku secara konsisten',
        'Buat kalimat untuk memverifikasi hubungan',
        'Perhatikan tingkat intensitas (misal: marah > kesal)',
      ],
    },
  ],
  'angka-berkolom': [
    {
      heading: 'Pengertian Tes Angka Berkolom (Kraepelin)',
      paragraphs: [
        'Tes Angka Berkolom, juga dikenal sebagai Tes Kraepelin atau Tes Pauli, adalah tes psikologi yang mengukur konsentrasi, ketekunan, dan kecepatan kerja. Peserta diminta menjumlahkan dua angka yang berdampingan secara berurutan.',
        'Tes ini terdiri dari deret angka yang disusun dalam kolom-kolom. Setiap angka dijumlahkan dengan angka di sebelahnya, dan hanya digit satuan yang ditulis.',
      ],
      tips: [
        'Fokus pada dua angka yang sedang dijumlahkan saja',
        'Tulis hasil segera, jangan terlalu lama berpikir',
        'Jika stuck, lanjutkan ke pasangan berikutnya',
        'Latih kecepatan menjumlahkan dua angka',
        'Tetap tenang dan jangan panik saat waktu berjalan',
      ],
    },
    {
      heading: 'Cara Mengerjakan Tes Kraepelin',
      paragraphs: [
        'Berikut langkah-langkah mengerjakan tes Kraepelin dengan benar:',
      ],
    },
    {
      heading: 'Langkah 1: Memahami Format',
      paragraphs: [
        'Tes terdiri dari banyak baris angka 1-9. Setiap baris memiliki sekitar 20-30 angka. Anda diminta menjumlahkan dua angka berdampingan dari atas ke bawah.',
        'Contoh: Jika ada angka 7 dan 4 berdampingan, maka 7 + 4 = 11. Tulis angka 1 (digit satuan dari 11).',
      ],
      examples: [
        {
          question: '7\n4\n2\n9',
          answer: '1, 6, 1',
          explanation: '7+4=11 (tulis 1), 4+2=6 (tulis 6), 2+9=11 (tulis 1)',
        },
      ],
    },
    {
      heading: 'Langkah 2: Teknik Penjumlahan Cepat',
      paragraphs: [
        'Latih teknik penjumlahan cepat untuk dua angka. Semakin sering berlatih, semakin cepat Anda bisa menjawab.',
        'Tips: Hafalkan pasangan angka yang sering muncul seperti 9+9=18 (tulis 8), 5+5=10 (tulis 0), dll.',
      ],
    },
    {
      heading: 'Langkah 3: Manajemen Waktu',
      paragraphs: [
        'Biasanya tes Kraepelin memiliki waktu terbatas per kolom (misalnya 1-2 menit per kolom). Kerjakan sebanyak mungkin dengan tetap akurat.',
        'Jangan terlalu lama pada satu pasangan angka. Lebih baik melewati satu pasangan daripada kehilangan banyak waktu.',
      ],
    },
    {
      heading: 'Contoh Latihan Kraepelin',
      paragraphs: ['Berikut adalah contoh soal latihan:'],
      examples: [
        {
          question: 'Kolom: 3 8 5 2 9 1 7 4 6 3',
          answer: '1, 3, 7, 1, 0, 8, 1, 0, 9',
          explanation: '3+8=11→1, 8+5=13→3, 5+2=7, 2+9=11→1, 9+1=10→0, 1+7=8, 7+4=11→1, 4+6=10→0, 6+3=9',
        },
      ],
    },
    {
      heading: 'Kesalahan Umum dan Cara Menghindarinya',
      paragraphs: ['Kesalahan yang sering terjadi saat mengerjakan tes Kraepelin:'],
      tips: [
        'Jangan lupa hanya menulis digit satuan (misal 12 → tulis 2)',
        'Jangan salah posisi, selalu jumlahkan angka di atas dengan angka di bawahnya',
        'Hindari melihat terlalu jauh ke depan, fokus pada pasangan saat ini',
        'Jangan terburu-buru sampai mengorbankan akurasi',
        'Istirahatkan mata sejenak jika merasa lelah',
        'Pastikan tulisan tetap rapi agar tidak bingung sendiri',
      ],
    },
  ],
  'tes-wartegg': [
    {
      heading: 'Pengertian Tes Wartegg',
      paragraphs: [
        'Tes Wartegg adalah tes psikologi proyektif yang menggunakan gambar untuk menggali aspek kepribadian seseorang. Tes ini dikembangkan oleh Ehrig Wartegg pada tahun 1939.',
        'Dalam tes ini, peserta diberikan 8 kotak dengan garis dasar atau bentuk dasar yang berbeda-beda. Peserta diminta melanjutkan/menggambar di dalam kotak tersebut sesuai imajinasinya.',
      ],
      tips: [
        'Gambarlah dengan natural, jangan terlalu dipikir',
        'Jangan terlalu sederhana atau terlalu rumit',
        'Usahakan menggambar sesuatu yang bermakna',
        'Jangan mencontek atau melihat contoh sebelumnya',
        'Gunakan seluruh ruang kotak dengan baik',
      ],
    },
    {
      heading: '8 Kotak Tes Wartegg',
      paragraphs: [
        'Setiap kotak memiliki bentuk dasar yang berbeda dan menggali aspek kepribadian yang berbeda pula:',
      ],
    },
    {
      heading: 'Penjelasan Masing-masing Kotak',
      paragraphs: [
        'Berikut penjelasan 8 kotak dalam tes Wartegg:',
      ],
      tips: [
        'Kotak 1 (Garis lengkung di atas): Menggali kreativitas dan imajinasi',
        'Kotak 2 (Titik di tengah): Menggali fokus dan konsentrasi',
        'Kotak 3 (Garis vertikal): Menggali struktur dan kedisiplinan',
        'Kotak 4 (Garis melengkung kiri): Menggali emosi dan perasaan',
        'Kotak 5 (Garis horizontal): Menggali stabilitas dan keseimbangan',
        'Kotak 6 (Garis melengkung kanan): Menggali adaptasi sosial',
        'Kotak 7 (Garis vertikal terputus): Menggali ketahanan dan motivasi',
        'Kotak 8 (Garis diagonal): Menggali agresivitas dan ambisi',
      ],
    },
    {
      heading: 'Cara Menggambar yang Baik',
      paragraphs: [
        'Berikut tips menggambar yang dianggap baik dalam tes Wartegg:',
      ],
      tips: [
        'Gambar sesuatu yang konkret (bukan abstrak/acak)',
        'Gunakan seluruh ruang kotak',
        'Buat gambar yang bermakna dan utuh',
        'Hindari gambar yang terlalu simpel seperti garis atau titik saja',
        'Hindari gambar yang terlalu rumit atau berlebihan',
        'Jangan menggambar hal-hal negatif seperti kekerasan',
        'Usahakan gambar terhubung dengan garis dasar yang ada',
        'Waktu penggambaran juga dinilai (jangan terlalu cepat atau lambat)',
      ],
    },
    {
      heading: 'Kesalahan yang Harus Dihindari',
      paragraphs: [
        'Hindari kesalahan-kesalahan berikut saat mengerjakan tes Wartegg:',
      ],
      tips: [
        'Jangan menggambar hal-hang berbau seksual atau tidak senonoh',
        'Jangan meninggalkan kotak kosong',
        'Jangan menggambar hal yang sama di semua kotak',
        'Jangan menggunakan alat bantu seperti penggaris',
        'Jangan terlalu lama berpikir sebelum menggambar',
        'Jangan mengoreksi atau menghapus terlalu banyak',
        'Jangan menggambar terlalu kecil atau terlalu besar',
      ],
    },
  ],
  'logika-penalaran': [
    {
      heading: 'Pengertian Logika Penalaran',
      paragraphs: [
        'Logika penalaran menguji kemampuan berpikir logis, analitis, dan sistematis. Soal-soal ini memerlukan kemampuan menarik kesimpulan dari premis-premis yang diberikan.',
        'Tes logika penalaran umumnya meliputi: silogisme, analitis (mengurutkan, menyusun), dan penalaran matematis.',
      ],
      tips: [
        'Baca seluruh pernyataan dengan teliti',
        'Buat catatan singkat atau diagram jika perlu',
        'Identifikasi fakta yang pasti dan yang kemungkinan',
        'Gunakan proses eliminasi untuk opsi yang salah',
        'Perhatikan kata kunci seperti "semua", "beberapa", "tidak ada"',
      ],
    },
    {
      heading: 'Silogisme',
      paragraphs: [
        'Silogisme adalah bentuk penalaran deduktif yang terdiri dari dua premis dan satu kesimpulan.',
      ],
      examples: [
        {
          question: 'Semua A adalah B. Semua B adalah C. Kesimpulan?',
          answer: 'Semua A adalah C',
          explanation: 'Jika A termasuk B, dan B termasuk C, maka A termasuk C',
        },
      ],
    },
    {
      heading: 'Logika Analitis',
      paragraphs: [
        'Soal analitis menguji kemampuan menganalisis informasi dan menyusun urutan atau hubungan.',
      ],
      examples: [
        {
          question: 'A lebih tinggi dari B. B lebih tinggi dari C. Siapa yang paling tinggi?',
          answer: 'A',
          explanation: 'Urutan: A > B > C, jadi A paling tinggi',
        },
      ],
    },
    {
      heading: 'Tips Menyelesaikan Soal Penalaran',
      paragraphs: ['Strategi untuk soal logika penalaran:'],
      tips: [
        'Buat skema atau tabel untuk soal yang kompleks',
        'Kerjakan dari informasi yang paling pasti',
        'Gunakan proses eliminasi',
        'Perhatikan kata penghubung dan penegas',
        'Jangan membuat asumsi di luar informasi yang diberikan',
        'Latih dengan berbagai variasi soal',
      ],
    },
  ],
};

export const categories = ['Semua', 'Logika', 'Verbal', 'Numerik', 'Gambar', 'Khusus'];
