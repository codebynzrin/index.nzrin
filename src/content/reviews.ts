export type Review = {
  id: string
  name: string
  from: string
  tour: string
  rating: number
  date: string
  title: string
  body: string
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aysel M.',
    from: 'Bakı',
    tour: 'seki-heftesonu',
    rating: 5,
    date: '2026-10-18',
    title: 'İki günə bir ilin yükünü atdıq',
    body: 'Karvansarayda qalmaq, səhər Xan Sarayının həyətində çay içmək — hər şey düşünülmüşdü. Bələdçimiz Rəşad bölgənin tarixini elə danışırdı ki, sanki roman oxuyurduq.',
  },
  {
    id: 'r2',
    name: 'Orxan Ə.',
    from: 'Sumqayıt',
    tour: 'qebele-tebiet-turu',
    rating: 5,
    date: '2026-10-05',
    title: 'Uşaqlar üçün ideal gün',
    body: 'Kanat yolu, şəlalə və piknik — 7 yaşlı oğlum hələ də şəlalədən danışır. Qrup kiçik idi, heç kəs tələsmirdi.',
  },
  {
    id: 'r3',
    name: 'Nigar H.',
    from: 'Gəncə',
    tour: 'baki-bir-gun',
    rating: 5,
    date: '2026-09-27',
    title: 'Bakını ilk dəfə belə gördüm',
    body: '10 ildir Bakıda yaşayıram, amma İçərişəhərin bu qədər hekayəsi olduğunu bilmirdim. Nahar da əla idi.',
  },
  {
    id: 'r4',
    name: 'Elvin Q.',
    from: 'Bakı',
    tour: 'quba-xinaliq-heftesonu',
    rating: 5,
    date: '2026-09-12',
    title: 'Xınalıq yoluna dəyər',
    body: 'Yol uzun və dolanbaclıdır, amma kəndə çatanda hər şey dəyişir. Yerli ailədə içdiyimiz çay səfərin ən yaxşı hissəsi idi.',
  },
  {
    id: 'r5',
    name: 'Leyla R.',
    from: 'Naxçıvan',
    tour: 'qobustan-palciq-vulkanlari',
    rating: 4,
    date: '2026-08-30',
    title: 'Qısa, maraqlı və rahat',
    body: 'Yarım günlük plan üçün çox uyğundur. Palçıq vulkanları təəccüblü dərəcədə səssizdir. Nahar daxil olsaydı beş ulduz verərdim.',
  },
  {
    id: 'r6',
    name: 'Tural S.',
    from: 'Şəki',
    tour: 'boyuk-qafqaz-alti-gun',
    rating: 5,
    date: '2026-08-14',
    title: 'Altı gündə üç fərqli Azərbaycan',
    body: 'Qəbələnin meşəsi, Şəkinin daşı, Qubanın bağları — hamısı bir marşrutda. Otellər diqqətlə seçilmişdi.',
  },
  {
    id: 'r7',
    name: 'Kamran V.',
    from: 'Bakı',
    tour: 'susa-heftesonu',
    rating: 5,
    date: '2026-07-22',
    title: 'Cıdır düzündə günəş batımı',
    body: 'Şuşanın enerjisini sözlə çətin izah edim. Bələdçi çox həssas və bilgili idi. Mütləq yenidən gedəcəyəm.',
  },
  {
    id: 'r8',
    name: 'Zəhra A.',
    from: 'Quba',
    tour: 'cenub-marsrutu',
    rating: 5,
    date: '2026-06-30',
    title: 'Cənubun dadı başqadır',
    body: 'Hirkan meşəsində gəzinti, çay plantasiyası və levəngi — bu tur yemək həvəskarları üçündür. Eko-loc da çox rahat idi.',
  },
]
