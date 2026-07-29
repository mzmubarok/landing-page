/* Language switching (EN / RU / ID) + small progressive enhancements. */
(function () {
  'use strict';

  var STORE = 'mzm-lang';
  var DICT = {
    en: {
      'lang.label': 'Lang',
      'hero.kicker': '01 / Graphic Designer',
      'hero.name': 'Muhammad<br>Zaky<br>Mubarok',
      'hero.lede': 'Branding, social media, promotional and editorial design. Four years of visual work for institutions, companies and digital brands.',
      'hero.cta1': 'View portfolio →',
      'hero.cta2': 'Get in touch',
      'hero.fig': 'Fig. 01 — Portrait',
      'stats.years': 'Years experience',
      'stats.services': 'Design services',
      'stats.tools': 'Core tools',
      'stats.langs': 'Working languages',
      'about.kicker': '02 / About',
      'about.p1': 'Graphic Designer with over four years of experience creating visual content for educational institutions, corporate organizations and digital brands. Experienced in branding, social media design, promotional materials, event publications and visual communication.',
      'about.p2': 'Proficient in Adobe Photoshop, Adobe Illustrator and Canva, with a strong understanding of layout, typography and brand consistency. Focused on impactful visual solutions built in multicultural and international teams.',
      'services.kicker': '03 / Services',
      'services.s1': 'Branding &amp; identity',
      'services.s2': 'Social media design',
      'services.s3': 'Promotional material',
      'services.s4': 'Event publications',
      'services.s5': 'Visual communication',
      'work.kicker': '04 / Portfolio',
      'work.aside': 'Three archives',
      'work.behance': 'Selected case studies',
      'work.yandex': 'Full portfolio archive',
      'work.drive': 'Mirror of the archive',
      'selected.kicker': '05 / Selected Work',
      'selected.aside': 'Case studies',
      'selected.p1': 'Event identity &amp; publications',
      'contact.kicker': '06 / Contact',
      'close.kicker': '07 / Available for work',
      'close.head': "Let's build the visual system your brand is missing.",
      'close.cv': 'Download CV (PDF) ↓',
      'foot.role': 'Graphic Designer',
      'title': 'Muhammad Zaky Mubarok — Graphic Designer'
    },
    ru: {
      'lang.label': 'Язык',
      'hero.kicker': '01 / Графический дизайнер',
      'hero.name': 'Мухаммад<br>Заки<br>Мубарок',
      'hero.lede': 'Брендинг, соцсети, рекламные и издательские материалы. Четыре года визуальной работы для организаций, компаний и цифровых брендов.',
      'hero.cta1': 'Портфолио →',
      'hero.cta2': 'Связаться',
      'hero.fig': 'Рис. 01 — Портрет',
      'stats.years': 'Года опыта',
      'stats.services': 'Направления',
      'stats.tools': 'Основных программ',
      'stats.langs': 'Языки работы',
      'about.kicker': '02 / О себе',
      'about.p1': 'Графический дизайнер с более чем четырёхлетним опытом создания визуального контента для образовательных учреждений, корпоративных организаций и цифровых брендов. Опыт в брендинге, дизайне для социальных сетей, рекламных материалах, публикациях для мероприятий и визуальной коммуникации.',
      'about.p2': 'Владею Adobe Photoshop, Adobe Illustrator и Canva, хорошо понимаю вёрстку, типографику и единство фирменного стиля. Ориентирован на выразительные визуальные решения в мультикультурных и международных командах.',
      'services.kicker': '03 / Услуги',
      'services.s1': 'Брендинг и айдентика',
      'services.s2': 'Дизайн для соцсетей',
      'services.s3': 'Рекламные материалы',
      'services.s4': 'Публикации мероприятий',
      'services.s5': 'Визуальная коммуникация',
      'work.kicker': '04 / Портфолио',
      'work.aside': 'Три архива',
      'work.behance': 'Избранные проекты',
      'work.yandex': 'Полный архив портфолио',
      'work.drive': 'Копия архива',
      'selected.kicker': '05 / Избранные работы',
      'selected.aside': 'Кейсы',
      'selected.p1': 'Айдентика и публикации мероприятия',
      'contact.kicker': '06 / Контакты',
      'close.kicker': '07 / Открыт к работе',
      'close.head': 'Соберём визуальную систему, которой не хватает вашему бренду.',
      'close.cv': 'Скачать резюме (PDF) ↓',
      'foot.role': 'Графический дизайнер',
      'title': 'Мухаммад Заки Мубарок — графический дизайнер'
    },
    id: {
      'lang.label': 'Bahasa',
      'hero.kicker': '01 / Desainer Grafis',
      'hero.name': 'Muhammad<br>Zaky<br>Mubarok',
      'hero.lede': 'Branding, media sosial, materi promosi, dan desain editorial. Empat tahun karya visual untuk institusi, perusahaan, dan merek digital.',
      'hero.cta1': 'Lihat portofolio →',
      'hero.cta2': 'Hubungi saya',
      'hero.fig': 'Gbr. 01 — Potret',
      'stats.years': 'Tahun pengalaman',
      'stats.services': 'Bidang layanan',
      'stats.tools': 'Program utama',
      'stats.langs': 'Bahasa kerja',
      'about.kicker': '02 / Tentang',
      'about.p1': 'Desainer grafis dengan pengalaman lebih dari empat tahun membuat konten visual untuk institusi pendidikan, organisasi korporat, dan merek digital. Berpengalaman dalam branding, desain media sosial, materi promosi, publikasi acara, dan komunikasi visual.',
      'about.p2': 'Menguasai Adobe Photoshop, Adobe Illustrator, dan Canva, dengan pemahaman kuat tentang tata letak, tipografi, dan konsistensi merek. Fokus pada solusi visual yang berdampak dalam tim multikultural dan internasional.',
      'services.kicker': '03 / Layanan',
      'services.s1': 'Branding &amp; identitas',
      'services.s2': 'Desain media sosial',
      'services.s3': 'Materi promosi',
      'services.s4': 'Publikasi acara',
      'services.s5': 'Komunikasi visual',
      'work.kicker': '04 / Portofolio',
      'work.aside': 'Tiga arsip',
      'work.behance': 'Studi kasus terpilih',
      'work.yandex': 'Arsip portofolio lengkap',
      'work.drive': 'Salinan arsip',
      'selected.kicker': '05 / Karya Terpilih',
      'selected.aside': 'Studi kasus',
      'selected.p1': 'Identitas &amp; publikasi acara',
      'contact.kicker': '06 / Kontak',
      'close.kicker': '07 / Terbuka untuk kerja',
      'close.head': 'Mari bangun sistem visual yang belum dimiliki merek Anda.',
      'close.cv': 'Unduh CV (PDF) ↓',
      'foot.role': 'Desainer Grafis',
      'title': 'Muhammad Zaky Mubarok — Desainer Grafis'
    }
  };

  function detect() {
    try {
      var saved = localStorage.getItem(STORE);
      if (saved && DICT[saved]) return saved;
    } catch (e) {}
    var qs = new URLSearchParams(location.search).get('lang');
    if (qs && DICT[qs]) return qs;
    var langs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var t = String(langs[i]).slice(0, 2).toLowerCase();
      if (t === 'ru') return 'ru';
      if (t === 'id' || t === 'in') return 'id';
      if (t === 'en') return 'en';
    }
    return 'en';
  }

  function apply(lang) {
    var d = DICT[lang] || DICT.en;
    document.documentElement.lang = lang;
    if (d.title) document.title = d.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v == null) return;
      el.innerHTML = v;
    });
    document.querySelectorAll('.seg-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  document.querySelectorAll('.seg-opt').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang); });
  });

  apply(detect());

  // Hide the portrait figure if the image file is missing, so no broken image shows.
  var fig = document.querySelector('.portrait');
  var img = fig && fig.querySelector('img');
  if (img) {
    img.addEventListener('error', function () { fig.hidden = true; });
  }
})();
