import type { PhotoKey } from '../lib/images'

export type Destination = {
  slug: string
  name: string
  region: string
  photo: PhotoKey
  summary: string
  intro: string
  bestTime: string
  gettingThere: string
  /** Where it is, in words, for the detail page. */
  location: string
  /** "lat, lng" used for the map link. */
  coordinates: string
  highlights: { title: string; body: string }[]
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'qebele',
    name: 'Qəbələ',
    region: 'Şimal-qərb',
    photo: 'qebele',
    summary: 'Sıx meşələr, kanat yolu və qədim Qafqaz Albaniyasının izləri.',
    intro:
      'Qəbələ Azərbaycanın ən yaşıl guşələrindən biridir. Şəhərin kənarından başlayan meşə yolları sizi şəlalələrə, qədim qala xarabalıqlarına və Tufandağın sərin yamaclarına aparır. Yayda göl kənarında, payızda isə qızılı meşələrdə gəzmək üçün idealdır.',
    bestTime: 'May – oktyabr',
    gettingThere: 'Bakıdan avtomobillə 3,5 saat, ya da Bakı–Qəbələ avtobusu ilə',
    location: 'Qəbələ rayonu, Şəki–Zaqatala turizm zonası',
    coordinates: '40.9981, 47.8492',
    highlights: [
      { title: 'Tufandağ kanat yolu', body: '1 700 metrə qalxan kanat yolu Qafqazın panoramasını ayaqlarınızın altına sərir.' },
      { title: 'Qədim Qəbələ qalıqları', body: 'Antik şəhərin qala divarları və arxeoloji qazıntı sahəsi.' },
      { title: 'Yeddi gözəl şəlaləsi', body: 'Meşə içindəki cığırla addım-addım açılan yeddi şəlalə.' },
    ],
  },
  {
    slug: 'seki',
    name: 'Şəki',
    region: 'Şəki–Zaqatala',
    photo: 'seki',
    summary: 'Xan sarayı, şəbəkə pəncərələri və dünyanın ən şirin halvası.',
    intro:
      'Şəki daş döşəməli küçələri, karvansarayları və Xan Sarayı ilə Azərbaycanın ən romantik şəhəridir. Burada hər şey yavaşdır: çay süfrəsi uzanır, sənətkarlar ipək toxuyur, şirniyyatçılar halvanı qaynadır. Tarixi mərkəz UNESCO-nun Dünya İrs Siyahısındadır.',
    bestTime: 'Aprel – iyun, sentyabr – oktyabr',
    gettingThere: 'Bakıdan avtomobillə 5 saat; Bakı–Şəki qatarı ilə gecə yolu',
    location: 'Şəki şəhəri, Yuxarı Karvansaray küçəsi',
    coordinates: '41.1919, 47.1706',
    highlights: [
      { title: 'Şəki Xan Sarayı', body: 'XVIII əsr sarayı, şəbəkə pəncərələri və divar rəsmləri ilə.' },
      { title: 'Yuxarı Karvansaray', body: 'İpək Yolu tacirlərinin dayandığı daş karvansaray.' },
      { title: 'Şəki halvası', body: 'Şirniyyat emalatxanalarında təzə hazırlanmış halva və piti.' },
    ],
  },
  {
    slug: 'baki',
    name: 'Bakı',
    region: 'Abşeron',
    photo: 'baki',
    summary: 'İçərişəhər, Qız Qalası və Xəzər sahilində müasir siluet.',
    intro:
      'Bakı iki şəhərdir: qala divarları içindəki İçərişəhər və bulvar boyu uzanan müasir paytaxt. Səhəri daş küçələrdə, axşamı Flame Towers-ın işıqları altında keçirmək tamamilə mümkündür.',
    bestTime: 'Aprel – iyun, sentyabr – noyabr',
    gettingThere: 'Heydər Əliyev Beynəlxalq Hava Limanı, mərkəzə 30 dəqiqə',
    location: 'Bakı şəhəri, İçərişəhər və Bulvar',
    coordinates: '40.4093, 49.8671',
    highlights: [
      { title: 'İçərişəhər', body: 'Qız Qalası, Şirvanşahlar Sarayı və daş döşəməli dar küçələr.' },
      { title: 'Xəzər bulvarı', body: 'Dəniz kənarında 3,5 km-lik piyada zonası, kafelər və günəş batımı.' },
      { title: 'Müasir Bakı', body: 'Flame Towers, Heydər Əliyev Mərkəzi və axşam işıqları.' },
    ],
  },
  {
    slug: 'quba',
    name: 'Quba',
    region: 'Şimal',
    photo: 'quba',
    summary: 'Alma bağları, Qırmızı Qəsəbə və Xınalığa aparan dağ yolu.',
    intro:
      'Quba şəhərinin ətrafında alma bağları, meşələr və Dağ Yəhudilərinin yaşadığı Qırmızı Qəsəbə yerləşir. Şəhərdən yuxarı qalxdıqca yollar Xınalıq kəndinə qalxır — burada evlər dağın üstündə, göy isə daha yaxındır.',
    bestTime: 'May – oktyabr',
    gettingThere: 'Bakıdan avtomobillə 2,5 saat',
    location: 'Quba rayonu, Qudyal çayı vadisi',
    coordinates: '41.3611, 48.5136',
    highlights: [
      { title: 'Qırmızı Qəsəbə', body: 'Abşeron yarımadasından kənarda yeganə yəhudi qəsəbəsi və sinaqoq.' },
      { title: 'Xınalıq kəndi', body: 'Dəniz səviyyəsindən 2 200 metr yüksəklikdə qədim dağ kəndi.' },
      { title: 'Alma bağları', body: 'Payızda bağlardan təzə alma və yerli bal dadmaq imkanı.' },
    ],
  },
  {
    slug: 'susa',
    name: 'Şuşa',
    region: 'Qarabağ',
    photo: 'susa',
    summary: 'Cıdır düzü, Xarıbülbül və Qarabağın musiqi şəhəri.',
    intro:
      'Şuşa dağların üstündə oturan, Azərbaycan musiqisinin beşiyi sayılan şəhərdir. Cıdır düzündən açılan mənzərə Qarabağın bütün gözəlliyini bir çərçivəyə sığdırır. Daşaltı dərəsi və qədim məhəllələr şəhərin yaddaşını qoruyur.',
    bestTime: 'May – oktyabr',
    gettingThere: 'Bakıdan avtomobillə 6 saat; Xankəndi hava limanına uçuş',
    location: 'Şuşa şəhəri, Cıdır düzü və Daşaltı dərəsi',
    coordinates: '39.7601, 46.7494',
    highlights: [
      { title: 'Cıdır düzü', body: 'Şəhərin üstündəki geniş düzənlikdən Qarabağ dağlarına baxış.' },
      { title: 'Daşaltı dərəsi', body: 'Qayalar arasından axan çay və sərin meşə cığırları.' },
      { title: 'Musiqi irsi', body: 'Xarıbülbül festivalı və Şuşanın muğam ənənələri.' },
    ],
  },
  {
    slug: 'qusar',
    name: 'Qusar',
    region: 'Şimal',
    photo: 'qusar',
    summary: 'Şahdağın qarlı zirvələri, alp çəmənlikləri və xizək kurortu.',
    intro:
      'Qusar Qafqazın ən yüksək hissəsində yerləşir. Qışda Şahdağ xizək kurortu, yayda isə Laza və Şahdağ ətəklərindəki çəmənliklər qonaq qəbul edir. Yol boyu kəndlərdə qəhvəyi daş evlər və qoyun sürüləri görünür.',
    bestTime: 'Yanvar – mart (xizək), iyun – sentyabr (gəzinti)',
    gettingThere: 'Bakıdan avtomobillə 3 saat',
    location: 'Qusar rayonu, Şahdağ Milli Parkı',
    coordinates: '41.4267, 48.4306',
    highlights: [
      { title: 'Şahdağ kurortu', body: '1 400–2 350 metr aralığında xizək yolları və kanat yolu.' },
      { title: 'Laza kəndi', body: 'Şəlalələr və alp çəmənlikləri ilə əhatə olunmuş dağ kəndi.' },
      { title: 'Qafqaz panoraması', body: 'Bazardüzü zirvəsinə baxan ən yaxşı nöqtələr.' },
    ],
  },
  {
    slug: 'lenkeran',
    name: 'Lənkəran',
    region: 'Cənub',
    photo: 'lenkeran',
    summary: 'Hirkan meşələri, çay plantasiyaları və Xəzərin isti sahilləri.',
    intro:
      'Cənubda iqlim dəyişir: rütubət artır, palıd və dəmirağac meşələri sıxlaşır, çay plantasiyaları yamaclara düzülür. Lənkəran yeməkləri, xüsusilə levəngi və kükü, Azərbaycan mətbəxinin ən parlaq hissəsidir.',
    bestTime: 'Aprel – iyun, sentyabr – oktyabr',
    gettingThere: 'Bakıdan avtomobillə 4 saat; Bakı–Lənkəran qatarı',
    location: 'Lənkəran şəhəri, Hirkan Milli Parkı',
    coordinates: '38.7529, 48.8475',
    highlights: [
      { title: 'Hirkan Milli Parkı', body: 'Milyon illik relikt meşələr və endemik bitkilər.' },
      { title: 'Çay plantasiyaları', body: 'Yaşıl yamaclarda çay yarpağının toplanmasını izləmək.' },
      { title: 'Cənub mətbəxi', body: 'Levəngi, kükü və təzə balıq — yerli restoranlarda.' },
    ],
  },
  {
    slug: 'qobustan',
    name: 'Qobustan',
    region: 'Abşeron',
    photo: 'qobustan',
    summary: 'Qayaüstü rəsmlər, palçıq vulkanları və qədim insan izləri.',
    intro:
      'Bakıdan cəmi bir saatlıq yolda başqa bir dünya var: qayaüstü təsvirlər, “yanan daş” və vulkan konusları. Qobustanın petroqlifləri UNESCO siyahısındadır və bəziləri 20 min ildən çox yaşındadır.',
    bestTime: 'Mart – iyun, sentyabr – noyabr',
    gettingThere: 'Bakıdan avtomobillə 1 saat',
    location: 'Qobustan rayonu, Böyükdaş və Kiçikdaş qayaları',
    coordinates: '40.0846, 49.4154',
    highlights: [
      { title: 'Petroqliflər', body: 'Ov səhnələri, rəqslər və qayıqlar təsvir edilmiş qaya rəsmləri.' },
      { title: 'Palçıq vulkanları', body: 'Yer qabığından səssizcə qabaran soyuq palçıq konusları.' },
      { title: 'Yanan daş', body: 'Təbii qazın yandığı, su ilə sönməyən alov.' },
    ],
  },
  {
    slug: 'naxcivan',
    name: 'Naxçıvan',
    region: 'Naxçıvan MR',
    photo: 'naxcivan',
    summary: 'Əlincə qalası, duz mağaraları və Araz vadisi.',
    intro:
      'Naxçıvan Azərbaycanın qədim və quru bölgəsidir. Əlincə qalası qayalı silsilənin üstündə ucalır, Duzdağ isə yeraltı duz mağaraları ilə tanınır. Araz çayı boyunca uzanan yollar qədim yaşayış məskənlərindən keçir.',
    bestTime: 'Aprel – iyun, sentyabr – oktyabr',
    gettingThere: 'Bakıdan birbaşa uçuş və ya quru yolla',
    location: 'Naxçıvan MR, Culfa rayonu, Əlincə dağı',
    coordinates: '39.2089, 45.4122',
    highlights: [
      { title: 'Əlincə qalası', body: 'Dik qaya üzərində Orta əsrlər qalası və Araz vadisinin mənzərəsi.' },
      { title: 'Duzdağ', body: 'Astmalı xəstələr üçün təbii duz mağaraları.' },
      { title: 'Naxçıvan mətbəxi', body: 'Araz kətəsi, qovurma və yerli şərab ənənəsi.' },
    ],
  },
]
