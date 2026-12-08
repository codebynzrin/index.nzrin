import type { PhotoKey } from '../lib/images'

export type HotelType = 'Kurort' | 'Butik' | 'Şəhər' | 'Eko' | 'Qonaq evi'

export type Hotel = {
  slug: string
  name: string
  place: string
  destination?: string
  type: HotelType
  stars: number
  price: number
  rating: number
  reviews: number
  photo: PhotoKey
  summary: string
  amenities: string[]
  address: string
  badge?: string
}

export const HOTELS: Hotel[] = [
  {
    slug: 'qafqaz-grand-resort',
    name: 'Qafqaz Grand Resort',
    place: 'Qəbələ',
    destination: 'qebele',
    type: 'Kurort',
    stars: 5,
    price: 260,
    rating: 9.2,
    reviews: 412,
    photo: 'hotelQafqaz',
    summary: 'Meşə ilə əhatə olunmuş, dağ mənzərəli spa və qapalı hovuzlu kurort.',
    amenities: ['Səhər yeməyi', 'Spa & hamam', 'Qapalı hovuz', 'Pulsuz Wi-Fi', 'Parkinq', 'Restoran'],
    address: 'Qəbələ rayonu, Tufandağ yolu 12',
    badge: 'Qonaqların seçimi',
  },
  {
    slug: 'seki-xan-butik',
    name: 'Şəki Xan Butik Otel',
    place: 'Şəki',
    destination: 'seki',
    type: 'Butik',
    stars: 4,
    price: 155,
    rating: 9.0,
    reviews: 268,
    photo: 'hotelSeki',
    summary: 'Tarixi mərkəzdə, daş həyətli və şəbəkə pəncərəli kiçik otel.',
    amenities: ['Səhər yeməyi', 'Terras', 'Pulsuz Wi-Fi', 'Bələdçi xidməti', 'Çay süfrəsi'],
    address: 'Şəki, Yuxarı Karvansaray küçəsi 8',
  },
  {
    slug: 'xezer-sahil-hotel',
    name: 'Xəzər Sahil Hotel',
    place: 'Bakı',
    destination: 'baki',
    type: 'Şəhər',
    stars: 5,
    price: 320,
    rating: 9.4,
    reviews: 736,
    photo: 'hotelBaki',
    summary: 'Bulvarın üstündə, dəniz mənzərəli otaqlar və damda bar.',
    amenities: ['Səhər yeməyi', 'Dəniz mənzərəsi', 'Fitness', 'Pulsuz Wi-Fi', 'Aeroport transferi', 'Bar'],
    address: 'Bakı, Neftçilər prospekti 103',
    badge: 'Ən yüksək reytinq',
  },
  {
    slug: 'hirkan-eco-lodge',
    name: 'Hirkan Eco Lodge',
    place: 'Lənkəran',
    destination: 'lenkeran',
    type: 'Eko',
    stars: 4,
    price: 140,
    rating: 8.8,
    reviews: 194,
    photo: 'hotelHirkan',
    summary: 'Hirkan meşəsinin içində taxta evlər, səssizlik və təbiət səhəri.',
    amenities: ['Səhər yeməyi', 'Meşə gəzintisi', 'Pulsuz Wi-Fi', 'Parkinq', 'Yerli mətbəx'],
    address: 'Lənkəran, Hirkan Milli Parkı, 4-cü km',
  },
  {
    slug: 'nabran-beach-resort',
    name: 'Nabran Beach Resort',
    place: 'Xaçmaz',
    type: 'Kurort',
    stars: 4,
    price: 190,
    rating: 8.9,
    reviews: 521,
    photo: 'hotelXezer',
    summary: 'Xəzər sahilində hovuz, çimərlik və uşaqlar üçün əyləncə zonası.',
    amenities: ['Açıq hovuz', 'Çimərlik', 'Uşaq klubu', 'Pulsuz Wi-Fi', 'Restoran', 'Parkinq'],
    address: 'Xaçmaz rayonu, Nabran qəsəbəsi',
    badge: 'Ailələr üçün',
  },
  {
    slug: 'sahdag-mountain-lodge',
    name: 'Şahdağ Mountain Lodge',
    place: 'Qusar',
    destination: 'qusar',
    type: 'Kurort',
    stars: 4,
    price: 210,
    rating: 9.1,
    reviews: 307,
    photo: 'hotelLodge',
    summary: 'Xizək yollarına 5 dəqiqə, şam meşəsi içində isti otaqlar.',
    amenities: ['Səhər yeməyi', 'Xizək anbarı', 'Şömine', 'Spa', 'Pulsuz Wi-Fi', 'Transfer'],
    address: 'Qusar, Şahdağ turizm mərkəzi',
  },
  {
    slug: 'susa-qala-hotel',
    name: 'Şuşa Qala Hotel',
    place: 'Şuşa',
    destination: 'susa',
    type: 'Butik',
    stars: 4,
    price: 165,
    rating: 9.3,
    reviews: 176,
    photo: 'hotelQala',
    summary: 'Şuşanın daş küçələrində, Cıdır düzünə piyada məsafədə.',
    amenities: ['Səhər yeməyi', 'Dağ mənzərəsi', 'Pulsuz Wi-Fi', 'Restoran', 'Bələdçi xidməti'],
    address: 'Şuşa, Nizami küçəsi 21',
    badge: 'Yeni',
  },
  {
    slug: 'alma-bagi-guesthouse',
    name: 'Alma Bağı Guesthouse',
    place: 'Quba',
    destination: 'quba',
    type: 'Qonaq evi',
    stars: 3,
    price: 95,
    rating: 8.6,
    reviews: 132,
    photo: 'hotelBag',
    summary: 'Alma bağının içində ailə qonaq evi, səhər yeməyi bağdan.',
    amenities: ['Səhər yeməyi', 'Bağ', 'Pulsuz Wi-Fi', 'Parkinq', 'Ev yeməyi'],
    address: 'Quba, Alpan kəndi, bağ yolu 3',
  },
]

export const HOTEL_TYPES: HotelType[] = ['Kurort', 'Butik', 'Şəhər', 'Eko', 'Qonaq evi']
