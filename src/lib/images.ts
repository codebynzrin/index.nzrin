// Every photograph on the site is routed through this one map. The files in
// public/images were generated for this project: replace them with your own
// photography (keep the keys) and every page picks them up.
export const IMAGES = {
  hero: '/images/hero.jpg',
  about: '/images/about.jpg',
  qebele: '/images/qebele.jpg',
  seki: '/images/seki.jpg',
  baki: '/images/baki.jpg',
  quba: '/images/quba.jpg',
  susa: '/images/susa.jpg',
  qusar: '/images/qusar.jpg',
  lenkeran: '/images/lenkeran.jpg',
  qobustan: '/images/qobustan.jpg',
  naxcivan: '/images/naxcivan.jpg',
  hotelQafqaz: '/images/hotel-qafqaz.jpg',
  hotelSeki: '/images/hotel-seki.jpg',
  hotelBaki: '/images/hotel-baki.jpg',
  hotelHirkan: '/images/hotel-hirkan.jpg',
  hotelXezer: '/images/hotel-xezer.jpg',
  hotelLodge: '/images/hotel-lodge.jpg',
  hotelQala: '/images/hotel-qala.jpg',
  hotelBag: '/images/hotel-bag.jpg',
} as const

export type PhotoKey = keyof typeof IMAGES

/** Short descriptions used as alt text wherever a photo carries meaning. */
export const IMAGE_ALT: Record<PhotoKey, string> = {
  hero: 'Böyük Qafqaz dağları, dumanlı vadidə firuzəyi göl və günəş işığı',
  about: 'Dağ kəndində samovar və armudu stəkanlarla Azərbaycan çay süfrəsi',
  qebele: 'Qəbələnin sıx meşələri və dağ yamacları',
  seki: 'Şəki Xan Sarayının rəngli şəbəkə pəncərələri',
  baki: 'Axşam çağı Xəzər sahilindən Bakının işıqlı silueti',
  quba: 'Qubanın alma bağları və dağ kəndləri',
  susa: 'Şuşanın meşəli dərələri və qayalı yaylası',
  qusar: 'Qusarda qarlı Şahdağ zirvələri və alp çəmənliyi',
  lenkeran: 'Lənkəranın çay plantasiyaları və subtropik meşələri',
  qobustan: 'Qobustanda qayaüstü təsvirlər və palçıq vulkanları',
  naxcivan: 'Naxçıvanda qayalı silsilə üzərində Əlincə qalası',
  hotelQafqaz: 'Dağ mənzərəli lüks kurort otelinin fasadı',
  hotelSeki: 'Şəki üslubunda daş həyətli butik otel',
  hotelBaki: 'Bakı bulvarında müasir beşulduzlu otel',
  hotelHirkan: 'Hirkan meşəsində taxta eko-loclar',
  hotelXezer: 'Xəzər sahilində hovuzlu kurort',
  hotelLodge: 'Qafqazda şam meşəsi içində dağ lodge-u',
  hotelQala: 'Şuşada daş divarlı kiçik qonaq evi',
  hotelBag: 'Qubada alma bağı içində qonaq evi',
}
