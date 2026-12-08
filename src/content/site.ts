// Site-wide copy and settings for YELP KAMP, the Azerbaijan travel platform.
// Edit this file to rename the brand, change contact details or rewrite copy.

export const BRAND = {
  name: 'YELP KAMP',
  fullName: 'YELP KAMP',
  tagline: 'Azərbaycanı kəşf et',
  email: 'salam@yelpkamp.az',
  phone: '+994 12 310 24 24',
  phoneHref: '+994123102424',
  address: 'Nizami küçəsi 42, Bakı, AZ1010, Azərbaycan',
  hours: 'Bazar ertəsi – şənbə, 09:00–19:00',
  licence: 'Dövlət Turizm Agentliyinin lisenziyası № AZ-2026-118 (demo)',
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Facebook', href: 'https://facebook.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
  ],
}

export const NAV: { label: string; to: string; menu?: boolean }[] = [
  { label: 'Ana səhifə', to: '/' },
  { label: 'Məkanlar', to: '/mekanlar', menu: true },
  { label: 'Turlar', to: '/turlar' },
  { label: 'Otellər', to: '/oteller' },
  { label: 'Haqqımızda', to: '/haqqimizda' },
  { label: 'Əlaqə', to: '/elaqe' },
]

export const HOME = {
  hero: {
    eyebrow: '2016-dan bəri Azərbaycanda',
    title: 'Azərbaycanı kəşf et',
    line: 'Qafqazın qarlı zirvələrindən Xəzərin mavi sahillərinə qədər — hər marşrut yerli bələdçilərlə, kiçik qruplarla və qayğı ilə hazırlanır.',
    searchTitle: 'Səyahətini planlaşdır',
    searchNote: 'Məkan, tur növü və tarix seçin — sizə uyğun variantları göstərək.',
  },
  stats: [
    { value: '14 500+', label: 'Məmnun səyyah' },
    { value: '64', label: 'Tur marşrutu' },
    { value: '38', label: 'Seçilmiş otel' },
  ],
  discover: {
    eyebrow: 'Təbiət və mədəniyyət',
    title: 'Bir ölkə, saysız təəssürat',
    body: 'Yeddi iqlim zonası, beş minillik tarix və qonaqpərvər insanlar — Azərbaycan kiçik ölkə deyil, böyük bir səyahətdir. Biz sizi turist marşrutlarından kənara, yerli həyatın içərisinə aparırıq.',
  },
  statement: {
    lead: 'Dağların səssizliyi, çay süfrəsinin istisi və Xəzərin sonsuzluğu — bir səyahətdə hamısı.',
    tail: 'Yerini indi ayır.',
  },
  why: {
    eyebrow: 'Ölkə haqqında',
    title: 'Nə üçün Azərbaycan?',
    body: 'Səhər Qafqazın alp çəmənliyində, günorta Şəkinin daş küçələrində, axşam isə Xəzər sahilində ola bilərsiniz. Azərbaycan kiçik məsafələrə böyük mənzərələr sığdıran ölkədir.',
    photoLabel: 'Qafqaz',
    cta: 'Məkanlara bax',
  },
  promises: {
    eyebrow: 'YELP KAMP ilə səyahət',
    title: 'Hər detalı yerində planlaşdırırıq',
    note: 'İlk mesajdan son transferə qədər səyahətinizi bir komanda idarə edir.',
    items: [
      { title: 'Yerli bələdçilər', body: 'Hər bölgədə yaşayan, dilini və adətlərini bilən bələdçilərlə səyahət edirsiniz.' },
      { title: 'Kiçik qruplar', body: 'Ən çoxu 12 nəfər. Ailə və dostlarınız üçün fərdi turlar da təşkil edirik.' },
      { title: 'Şəffaf qiymət', body: 'Transfer, bilet və bələdçi qiymətə daxildir. Gizli ödəniş yoxdur.' },
      { title: '24/7 dəstək', body: 'Səyahət boyunca Azərbaycan nömrəmiz hər zaman cavab verir.' },
    ],
  },
  featured: {
    eyebrow: 'Seçilmiş turlar',
    title: 'Ən çox seçilən marşrutlar',
    cta: 'Bütün turlar',
  },
  places: {
    eyebrow: 'Gəzməli yerlər',
    title: 'Kəşf etməyə dəyər məkanlar',
    cta: 'Bütün məkanlar',
  },
  hotels: {
    eyebrow: 'Qalacağınız yer',
    title: 'Seçilmiş otellər',
    lead: 'Dağ kurortlarından şəhərin qəlbindəki butik otellərə qədər — hamısı yerində yoxlanılıb.',
    cta: 'Bütün otellər',
  },
  about: {
    eyebrow: 'Haqqımızda',
    title: 'Azərbaycanı ürəkdən tanıyan komanda',
    body: '2016-cı ildən Bakıda fəaliyyət göstəririk. Kiçik bir bələdçi qrupu kimi başladığımız yol bu gün 60-dan çox marşrut və 38 tərəfdaş otellə davam edir.',
    cta: 'Hekayəmizi oxu',
  },
  reviews: {
    eyebrow: 'Səyahətçi rəyləri',
    title: '4.9 — 1 840 rəy əsasında',
    cta: 'Bütün rəylər',
  },
  cta: {
    title: 'Növbəti səyahətiniz buradan başlayır',
    body: 'Tarixlərinizi deyin, marşrutu biz quraq. 24 saat ərzində fərdi təkliflə cavab veririk.',
  },
}

export const FOOTER = {
  ctaTitle: 'Azərbaycanın ən yaxşı təklifləri poçtunuzda',
  ctaBody: 'Ayda bir dəfə yeni marşrutlar, mövsüm endirimləri və yoldan kiçik hekayələr.',
  columns: [
    {
      title: 'Kəşf et',
      links: [
        { label: 'Bütün turlar', to: '/turlar' },
        { label: 'Gəzməli yerlər', to: '/mekanlar' },
        { label: 'Otellər', to: '/oteller' },
        { label: 'Fərdi tur', to: '/elaqe?nov=fərdi' },
      ],
    },
    {
      title: 'Şirkət',
      links: [
        { label: 'Haqqımızda', to: '/haqqimizda' },
        { label: 'Əlaqə', to: '/elaqe' },
        { label: 'Giriş', to: '/giris' },
        { label: 'Qeydiyyat', to: '/qeydiyyat' },
      ],
    },
  ],
  legal: 'YELP KAMP. Bütün hüquqlar qorunur.',
  privacy: 'Məxfilik siyasəti',
}

export const ABOUT = {
  eyebrow: 'Haqqımızda',
  title: 'Azərbaycanı ürəkdən tanıyan komanda',
  lead: 'YELP KAMP — Azərbaycanın təbiətini, mətbəxini və insanlarını yerli bələdçilərlə tanıtmaq üçün qurulmuş səyahət platformasıdır.',
  story: [
    '2016-cı ildə Bakıda üç bələdçinin kiçik ofisində başladıq. İlk il yalnız Qəbələ və Şəkiyə həftəsonu turları təşkil edirdik. Qonaqlarımızın çoxu deyirdi ki, Azərbaycanı yalnız oteldən görmək kifayət deyil — biz də məhz bunu dəyişməyə çalışdıq.',
    'Bu gün komandamızda 22 yerli bələdçi, 9 marşrut planlaşdırıcısı və 6 sürücü çalışır. Dağ kəndlərində ailələrlə, otel sahibləri ilə və yerli aşpazlarla birbaşa işləyirik: səyahətinizin pulu bölgədə qalır.',
    'Məqsədimiz sadədir — Azərbaycandan ayrılanda sizə yalnız şəkillər deyil, həqiqi bir hekayə qalsın.',
  ],
  stats: [
    { value: '2016', label: 'Təsis ili' },
    { value: '22', label: 'Yerli bələdçi' },
    { value: '64', label: 'Marşrut' },
    { value: '14 500+', label: 'Səyyah' },
  ],
  values: [
    { title: 'Yerli olmaq', body: 'Hər bölgədə orada yaşayan bələdçilərlə işləyirik. Bilik kitabdan deyil, küçədən gəlir.' },
    { title: 'Kiçik qruplar', body: '12 nəfərdən böyük qrup təşkil etmirik ki, hər kəs bələdçinin səsini eşitsin.' },
    { title: 'Şəffaflıq', body: 'Qiymətə nəyin daxil olduğunu əvvəlcədən açıq yazırıq. Sürpriz ödəniş olmur.' },
    { title: 'Bölgəyə qayğı', body: 'Yerli ailələrdə qalır, yerli mətbəxdə yeyir, təbiətə iz buraxmadan səyahət edirik.' },
  ],
}

export const CONTACT = {
  eyebrow: 'Bizimlə əlaqə',
  title: 'Səyahətinizi birlikdə planlaşdıraq',
  body: 'Tur seçimi, fərdi marşrut və ya rezervasiya ilə bağlı sualınızı yazın. Bakıdakı komandamız bir iş günü ərzində cavab verir.',
  topics: ['Tur haqqında məlumat', 'Fərdi marşrut', 'Rezervasiya', 'Digər'] as const,
  budgets: ['300 ₼-dək', '300–700 ₼', '700–1 500 ₼', '1 500 ₼-dən çox'] as const,
}

export const FAQ = [
  {
    q: 'Tur qiymətinə nələr daxildir?',
    a: 'Bütün gediş-gəliş transferləri, bələdçi xidməti, proqramda göstərilən giriş biletləri və qidalanma daxildir. Hər turun səhifəsində “Daxildir” bölməsi tam siyahını göstərir.',
  },
  {
    q: 'Qrupda neçə nəfər olur?',
    a: 'Günlük turlarda ən çoxu 16, çoxgünlük turlarda isə 12 nəfər. Ailə və dost qrupları üçün fərdi tur da təşkil edirik.',
  },
  {
    q: 'Rezervasiya üçün ön ödəniş tələb olunur?',
    a: 'Yer ayırmaq üçün 20% ön ödəniş kifayətdir; qalan məbləğ tur başlamazdan 7 gün əvvəl ödənilir. Bu sayt hazırda demo mərhələsindədir və onlayn ödəniş qəbul etmir.',
  },
  {
    q: 'Uşaqlarla səyahət mümkündür?',
    a: 'Bəli. Günlük və həftəsonu turları ailələr üçün uyğundur. 6 yaşadək uşaqlar avtomobil oturacağı ilə təmin olunur.',
  },
  {
    q: 'Tur ərəfəsində hava pisləşsə nə olur?',
    a: 'Təhlükəsizlik prioritetdir. Dağ marşrutlarında hava şəraiti uyğun olmadıqda proqram dəyişdirilir və ya ödəniş tam geri qaytarılır.',
  },
  {
    q: 'Fərdi tur sifariş etmək olar?',
    a: 'Əlbəttə. Tarix, büdcə və maraqlarınızı əlaqə formasında yazın — 24 saat ərzində fərdi təklif hazırlayırıq.',
  },
]

export const RATING_SUMMARY = { average: 4.9, total: 1840, breakdown: [1582, 198, 41, 12, 7] }
