export const DELIVERY_FEE = 12000;
export const CABIN_BOX_FEE = 10000;
export const WHATSAPP_NUMBER = '6289526513764';

export const DELIVERY_POINTS = [
  'Lobi Hotel Area Simpang Lima/Pemuda',
  'Stasiun Semarang Tawang',
  'Stasiun Semarang Poncol',
];

export const PRODUCT_CATEGORIES = [
  'Semua',
  'Gurih & Lauk',
  'Kue & Jajanan',
  'Tahan Lama / Kabin',
];

export const PRODUCTS = [
  {
    id: 'lumpia-cik-me',
    name: 'Lumpia Basah / Goreng Original (Isi 5)',
    umkm: 'UMKM Lumpia Cik Me',
    umkmArea: 'Kawasan Pecinan / Gang Lombok, Semarang',
    price: 65000,
    category: 'Gurih & Lauk',
    shelfLife: 'Tahan 1–2 hari (suhu ruang)',
    supportsFrozen: true,
    description:
      'Rebung manis pilihan, udang segar, dan telur orak-arik dengan saus bawang kental serta acar timun cabai rawit.',
    variants: ['Frozen (Vakum)', 'Siap Santap / Biasa'],
    image: '/images/lumpia.jpg',
    badge: 'Terlaris',
  },
  {
    id: 'wingko-pak-moel',
    name: 'Wingko Babat Aneka Rasa (Isi 10)',
    umkm: 'UMKM Wingko Pak Moel',
    umkmArea: 'Kawasan Kota Lama / Stasiun Tawang, Semarang',
    price: 35000,
    category: 'Kue & Jajanan',
    shelfLife: 'Tahan 4 hari',
    description:
      'Perpaduan kelapa muda parut dan tepung ketan panggang dengan varian original, nangka, cokelat, dan durian.',
    variants: ['Campur Aneka Rasa', 'Original Kelapa', 'Nangka', 'Cokelat', 'Durian'],
    image: '/images/wingko.jpg',
    badge: 'Favorit Kereta',
  },
  {
    id: 'tahu-bakso-bu-pudji',
    name: 'Tahu Bakso Sapi Komplit (Isi 10)',
    umkm: 'UMKM Tahu Bakso Bu Pudji Lestari',
    umkmArea: 'Kawasan Ungaran, Semarang',
    price: 40000,
    category: 'Gurih & Lauk',
    shelfLife: 'Vakum tahan 3 hari',
    supportsFrozen: true,
    description:
      'Tahu kulit lembut dengan isian daging sapi padat dan gurih. Dikemas rapi lengkap dengan cabai rawit hijau.',
    variants: ['Frozen (Vakum)', 'Siap Santap / Biasa'],
    image: '/images/tahubakso.jpg',
    badge: 'Produksi H-1',
  },
  {
    id: 'bandeng-juwana-kaligawe',
    name: 'Bandeng Presto Duri Lunak (Isi 2 Ekor)',
    umkm: 'UMKM Bandeng Juwana Kaligawe',
    umkmArea: 'Kawasan Pandanaran / Kaligawe, Semarang',
    price: 75000,
    category: 'Tahan Lama / Kabin',
    shelfLife: 'Vakum tahan 7 hari',
    supportsFrozen: true,
    description:
      'Bandeng segar dimasak presto bumbu kunyit rempah hingga duri lunak sempurna. Dilengkapi sambal terasi khas.',
    variants: ['Frozen (Vakum)', 'Siap Santap / Biasa'],
    image: '/images/bandeng.jpg',
    badge: 'Kemasan Vakum',
  },
  {
    id: 'moaci-gemini-semarang',
    name: 'Moaci Gemini Wijen (Isi 16)',
    umkm: 'UMKM Moaci Semarang',
    umkmArea: 'Kawasan Pecinan / Kentangan, Semarang',
    price: 45000,
    category: 'Kue & Jajanan',
    shelfLife: 'Tahan 5 hari',
    description:
      'Kue mochi kenyal dengan balutan wijen sangrai harum dan isian kacang tanah tumbuk manis yang legit.',
    variants: ['Wijen Original', 'Tanpa Wijen (Tepung)'],
    image: '/images/mochi.jpg',
    badge: 'Khas Pecinan',
  },
  {
    id: 'ganjel-rel-lawang-sewu',
    name: 'Kue Ganjel Rel & Roti Gambang',
    umkm: 'UMKM Toko Roti Lawang Sewu',
    umkmArea: 'Kawasan Pemuda / Lawang Sewu, Semarang',
    price: 30000,
    category: 'Tahan Lama / Kabin',
    shelfLife: 'Tahan 7 hari',
    description:
      'Roti rempah kayu manis klasik warisan Semarang bertekstur padat lembut dengan gula aren dan taburan wijen.',
    image: '/images/rotiganjelrel.jpg',
    badge: 'Heritage',
  },
];
