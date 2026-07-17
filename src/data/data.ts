export interface Recipe {
  id: number;
  title: string;
  category: string;
  containsAllergen: boolean;
  imageUrl: string;
  ingredients: string[];
  steps: string[];
}

export const recipeData: Recipe[] = [
  { 
    id: 1, 
    title: "Mille Crepes 20 Layers", 
    category: "Dessert", 
    containsAllergen: true,
    imageUrl: "/mille_creeps.jpg",
    ingredients: [
      "250 gr tepung terigu",
      "4 butir telur",
      "500 ml susu cair",
      "50 gr mentega cair",
      "Whipping cream secukupnya"
    ],
    steps: [
      "Campurkan terigu, telur, dan susu cair. Aduk rata hingga tidak bergerindil.",
      "Masukkan mentega cair, aduk kembali, lalu saring adonan.",
      "Panaskan teflon anti lengket, tuang 1 sendok sayur adonan, ratakan hingga tipis. Lakukan hingga adonan habis (target 20 lapis).",
      "Susun lembaran crepes, olesi whipping cream di setiap lapisannya.",
      "Simpan dalam kulkas minimal 2 jam sebelum disajikan."
    ]
  },
  { 
    id: 2, 
    title: "Ayam Panggang Rempah", 
    category: "Main Course", 
    containsAllergen: false,
    imageUrl: "/ayam_panggang.jpg",
    ingredients: [
      "1 ekor ayam, potong 4 bagian",
      "4 siung bawang putih, haluskan",
      "1 sdt ketumbar bubuk",
      "2 sdm kecap manis",
      "Garam dan merica secukupnya"
    ],
    steps: [
      "Cuci bersih ayam, lumuri dengan bawang putih, ketumbar, garam, dan merica.",
      "Diamkan (marinasi) selama minimal 30 menit agar bumbu meresap.",
      "Siapkan alat pemanggang atau teflon.",
      "Panggang ayam dengan api sedang sambil sesekali diolesi kecap manis hingga matang kecokelatan.",
      "Angkat dan sajikan hangat."
    ]
  },
  { 
    id: 3, 
    title: "Takoyaki", 
    category: "Snacks", 
    containsAllergen: true,
    imageUrl: "/takoyaki.jpg",
    ingredients: [
      "150 gr tepung terigu",
      "1 butir telur",
      "400 ml air kaldu dashi dingin",
      "1 sdt kecap asin",
      "Potongan gurita rebus secukupnya untuk isian",
      "Daun bawang iris, tenkasu (kremesan), katsuobushi, dan saus takoyaki untuk topping"
    ],
    steps: [
      "Campurkan tepung terigu, telur, kecap asin, dan air kaldu dashi. Aduk menggunakan whisk hingga benar-benar rata dan encer.",
      "Panaskan cetakan takoyaki, olesi dengan minyak agak banyak agar nanti hasilnya renyah di luar.",
      "Tuang adonan hingga penuh di setiap lubang cetakan, lalu masukkan potongan gurita dan daun bawang ke dalamnya.",
      "Setelah bagian bawah agak mengeras, gunakan tusuk sate untuk memutar adonan 90 derajat, lalu masukkan sisa adonan yang meluber ke dalam lubang hingga membentuk bulatan utuh.",
      "Putar-putar takoyaki secara berkala hingga seluruh permukaannya matang merata dan berwarna cokelat keemasan.",
      "Angkat, sajikan di piring, lalu beri siraman saus takoyaki, mayones, taburan katsuobushi, dan rumput laut bubuk."
    ]
  },
  { 
    id: 4, 
    title: "Okonomiyaki", 
    category: "Snacks", 
    containsAllergen: true,
    imageUrl: "/okonomiyaki.jpg",
    ingredients: [
     "100 gr tepung terigu",
      "2 butir telur",
      "100 ml air atau kaldu dashi",
      "150 gr kubis (kol), iris tipis-tipis",
      "50 gr daging ayam fillet, iris tipis atau cincang",
      "Saus okonomiyaki, mayones, dan katsuobushi untuk penyajian"
    ],
    steps: [
      "Dalam wadah besar, campurkan tepung terigu, kaldu dashi, dan telur. Aduk hingga menjadi adonan yang halus.",
      "Masukkan irisan kubis dan potongan daging ayam ke dalam adonan, lalu aduk perlahan sampai semua kubis terselimuti adonan.",
      "Panaskan teflon anti lengket dengan sedikit minyak di atas api sedang.",
      "Tuang seluruh adonan ke teflon, lalu bentuk menjadi bulatan tebal (seperti pancake besar) dengan ketebalan sekitar 2 cm.",
      "Masak selama kurang lebih 4-5 menit sampai bagian bawahnya matang dan kecokelatan. Balik okonomiyaki dengan hati-hati.",
      "Tutup teflon dan masak kembali sisi satunya selama 4-5 menit hingga daging ayam di dalamnya matang sempurna.",
      "Pindahkan ke piring saji, olesi permukaannya dengan saus okonomiyaki secara merata, beri hiasan mayones, dan taburi dengan katsuobushi selagi panas."
    ]
  },
    { 
    id: 5, 
    title: "Strawberry Mochi", 
    category: "Dessert", 
    containsAllergen: false,
    imageUrl: "/mochi-strawberry.jpg",
    ingredients: [
     "150 gr tepung ketan",
      "30 gr font gula pasir",
      "200 ml susu cair atau air",
      "1 sdm minyak goreng",
      "Pasta kacang merah (anko) secukupnya untuk isian",
      "6 buah strawberry segar, cuci bersih dan buang daunnya",
      "Tepung maizena sangrai secukupnya untuk taburan"
    ],
    steps: [
      "Campurkan tepung ketan, gula pasir, susu cair, dan minyak dalam wadah tahan panas. Aduk hingga rata dan tidak ada gumpalan.",
      "Kukus adonan selama 20 menit hingga matang dan berubah menjadi transparan/kenyal. (Bisa juga dimasak di microwave selama 2-3 menit).",
      "Selagi menunggu adonan mochi dingin, bungkus setiap buah strawberry dengan pasta kacang merah hingga tertutup rapi. Sisihkan.",
      "Setelah adonan mochi agak hangat, taburi meja kerja dengan maizena sangrai. Ambil sebagian adonan, pipihkan membentuk lingkaran.",
      "Letakkan bola strawberry kacang merah di tengah adonan mochi, lalu bungkus dengan cara menarik ujung-ujungnya hingga rapat.",
      "Gulingkan kembali ke tepung maizena agar tidak lengket. Potong menjadi dua bagian saat disajikan untuk melihat potongan strawberry yang estetik."
    ]
  },
      { 
    id: 6, 
    title: "Dubai Chewy Cookie", 
    category: "Dessert", 
    containsAllergen: true,
    imageUrl: "/dubai-chewy-cookies.jpg",
    ingredients: [
    "150 gr mentega (unsalted butter), lelehkan hingga kecokelatan (brown butter)",
      "100 gr gula palem & 50 gr gula pasir",
      "1 butir telur ukuran besar",
      "220 gr tepung terigu protein sedang",
      "1/2 sdt baking powder",
      "50 gr kunafa pastry (kataifi), cincang kasar dan tumis dengan sedikit mentega hingga garing",
      "3 sdm pasta pistacio instan",
      "Potongan cokelat susu (milk chocolate chunks) secukupnya"  
    ],
    steps: [
      "Kocok brown butter yang sudah dingin bersama gula palem dan gula pasir hingga menyatu lembut. Masukkan telur, kocok kembali hingga rata.",
      "Ayak tepung terigu dan baking powder ke dalam adonan basah. Aduk menggunakan spatula hingga membentuk adonan cookie, lalu masukkan potongan cokelat chunks.",
      "Di wadah terpisah, campurkan kunafa garing yang sudah ditumis dengan pasta pistacio hingga rata. Ini untuk isian khas Dubai-nya.",
      "Ambil sekitar 50-60 gram adonan cookie, pipihkan di tangan, lalu beri 1 sendok teh isian kunafa pistacio di tengahnya. Bulatkan kembali hingga rapat agar isian tidak bocor saat dipanggang.",
      "Simpan bulatan cookie di dalam kulkas (chiller) selama minimal 1 jam supaya teksturnya kokoh dan tidak meleber berlebihan.",
      "Panggang dalam oven yang sudah dipanaskan pada suhu 180°C selama 12-14 saja menit agar bagian tengahnya tetap lembut (*chewy*). Taburi sedikit garam laut (*sea salt*) di atasnya begitu matang."
    ]
  },
];