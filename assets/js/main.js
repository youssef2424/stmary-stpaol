// Initialize AOS animations
if (window.AOS) {
  AOS.init({ once: true, offset: 60 });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
}

// Search bar controls
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchClose = document.getElementById('searchClose');
const serviceSearch = document.getElementById('serviceSearch');

function openSearch() {
  if (!searchBar) return;
  searchBar.classList.add('active');
  searchBar.setAttribute('aria-hidden', 'false');
  setTimeout(() => serviceSearch && serviceSearch.focus(), 50);
}
function closeSearch() {
  if (!searchBar) return;
  searchBar.classList.remove('active');
  searchBar.setAttribute('aria-hidden', 'true');
}
if (searchToggle) searchToggle.addEventListener('click', openSearch);
if (searchClose) searchClose.addEventListener('click', closeSearch);
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSearch(); });

// Service search: redirect to services page with query
if (serviceSearch) {
  serviceSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = encodeURIComponent(serviceSearch.value.trim());
      window.location.href = `services.html?q=${q}`;
    }
  });
}

// Simple i18n
const i18n = {
  en: {
    brandName: 'ST Mary & St Paul HG',
    brandNameAr: 'كنيسة العذراء مريم والقديس بولس في الحضرة الجديدة',
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.masses': 'Masses & Occasions',
    'nav.contact': 'Contact Us',
    'nav.searchServices': 'Search Services',
    'nav.toggleLanguage': 'Toggle Language',

    // Landing (Home hero)
    'landing.title': 'Welcome to ST Mary & St Paul HG',
    'landing.subtitle': 'A Christ-centered community, growing in faith, hope, and love.',
    'landing.ctaPrimary': 'Explore Our Services',
    'landing.ctaSecondary': 'Learn About Us',

    'highlights.worship.title': 'Worship With Us',
    'highlights.worship.desc': 'Join our weekly services and experience heartfelt worship and fellowship.',
    'highlights.children.title': 'Children & Youth',
    'highlights.children.desc': 'Programs for all ages to grow in faith and community.',
    'highlights.ministries.title': 'Ministries',
    'highlights.ministries.desc': 'Serve and be served through our caring ministries.',

    'ctaStrip.title': 'Stay Connected',
    'ctaStrip.desc': 'Get updates about services, events, and community news.',
    'ctaStrip.button': 'Subscribe',

    // Home upcoming
    'home.upcoming.title': 'Upcoming Event',
    'home.upcoming.desc': 'Community Fellowship Night — Friday, Sep 20, 7:00 PM',
    'home.upcoming.cta': 'See details',

    'footer.contact': 'Contact',
    'footer.follow': 'Follow Us',
    'footer.about': 'About',
    'footer.aboutText': 'A big welcoming in the church page -_-.',
    'footer.address': 'Hadra El Gedida, Alexandria, Egypt',

    'about.title': 'About Us',
    'about.historyTitle': 'Our Story',
    'about.historyText': 'Founded to serve the faithful in Hadra El Gedida, our church is a home for worship, teaching, and service. We cherish our heritage and look forward with hope, welcoming all to the love of Christ.',
    'about.missionTitle': 'Mission',
    'about.missionText': "To proclaim the Gospel, nurture discipleship, and embody Christ's love through worship, teaching, and service.",
    'about.visionTitle': 'Vision',
    'about.visionText': 'A vibrant, welcoming community where all generations grow together in faith and impact our city with hope.',
    'about.galleryTitle': 'Photo Gallery',

    'services.title': 'Our Services',
    'services.subtitle': 'Explore ministries and programs by age group.',
    'services.filterAll': 'All',
    'services.filterChildren': 'Children',
    'services.filterYouth': 'Youth',
    'services.filterAdults': 'Adults',
    'services.filterFamilies': 'Families',

    // Services cards (titles & meta)
    'services.card.sunday.title': 'Sunday School',
    'services.card.sunday.meta': 'By grade level',
    'services.card.youth.title': 'Middle & High School',
    'services.card.youth.meta': 'Faith, friendship, and growth',
    'services.card.children.title': 'Children Service',
    'services.card.children.meta': 'A joyful space to learn and worship',
    'services.card.nursery.title': 'Church Nursery',
    'services.card.nursery.meta': 'Care with love and safety',
    'services.card.biblestudy.title': 'Bible Study',
    'services.card.biblestudy.meta': 'Adults & Families',
    'services.card.outreach.title': 'Community Outreach',
    'services.card.outreach.meta': 'Serving our neighborhood',

    // Services age badges
    'services.age.kg': 'KG',
    'services.age.grade13': 'Grade 1-3',
    'services.age.grade46': 'Grade 4-6',
    'services.age.prep': 'Preparatory',
    'services.age.middleschool': 'Middle School',
    'services.age.highschool': 'High School',
    'services.age.ages35': 'Ages 3-5',
    'services.age.ages68': 'Ages 6-8',
    'services.age.infants': 'Infants',
    'services.age.toddlers': 'Toddlers',
    'services.age.adults': 'Adults',
    'services.age.families': 'Families',
    'services.age.volunteers': 'Volunteers',

    // Home news
    'home.news.title': 'Church News',
    'home.news.cta': 'View all news',
    'home.news.card1.title': 'Community Fellowship Night',
    'home.news.card1.meta': 'Sep 20 • 7:00 PM • Parish Hall',
    'home.news.card1.excerpt': 'Join us for worship, sharing, and refreshments. All ages welcome.',
    'home.news.card2.title': 'Children’s Retreat',
    'home.news.card2.meta': 'Oct 5 • 10:00 AM',
    'home.news.card2.excerpt': 'A day of learning, prayer, and fun activities for kids.',

    // Masses & Occasions
    'masses.weekly.title': 'Weekly Masses Schedule',
    'masses.table.day': 'Day',
    'masses.table.morning': 'Morning Liturgy',
    'masses.table.vespers': 'Evening Vespers',
    'masses.table.rosary': 'Rosary',
    'masses.vespers.title': 'Evening (Vespers)',
    'masses.vespers.desc': 'Daily at 7:00 PM unless otherwise announced.',
    'masses.rosary.title': 'Rosary',
    'masses.rosary.desc': 'Daily at 6:30 PM; Friday & Saturday at 6:00 PM.',
    'masses.news.title': 'Church News',

    'contact.title': 'Contact Us',
    'contact.subtitle': 'We would love to hear from you.',
    'contact.name': 'Your Name',
    'contact.phone': 'Your Phone Number',
    'contact.email': 'Your Email',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',

    // Service detail pages (EN)
    'service.youth.overview': 'For middle and high school students: faith formation, fellowship, and service.',
    'service.youth.scheduleTitle': 'Schedule',
    'service.youth.schedule1': 'Middle School: Friday 7:00 PM',
    'service.youth.schedule2': 'High School: Friday 7:30 PM',

    'service.children.overview': 'Joyful and age-appropriate sessions helping children grow in Christ.',
    'service.children.scheduleTitle': 'Schedule',
    'service.children.schedule1': 'Ages 3–5: Friday 6:00 PM',
    'service.children.schedule2': 'Ages 6–8: Friday 6:30 PM',

    'service.nursery.overview': 'Loving and safe care for infants and toddlers during select services.',
    'service.nursery.scheduleTitle': 'Schedule',
    'service.nursery.schedule1': 'Infants: Sunday 9:00 AM',
    'service.nursery.schedule2': 'Toddlers: Sunday 9:00 AM',

    'service.biblestudy.overview': 'Deepen your understanding of Scripture with interactive, practical study.',
    'service.biblestudy.scheduleTitle': 'Schedule',
    'service.biblestudy.schedule1': 'Adults & Families: Wednesday 7:30 PM',

    'service.outreach.overview': 'Serving our neighborhood through charity, visitation, and community events.',
    'service.outreach.scheduleTitle': 'Schedule',
    'service.outreach.schedule1': 'Outreach Team: First Saturday, 11:00 AM',

    'service.seeUpcoming': 'See upcoming events',

    // Masses page extra headings & items (EN)
    'masses.upcoming.title': 'Upcoming',
    'masses.past.title': 'Past',
    'masses.upcoming.item1.title': 'Divine Liturgy',
    'masses.upcoming.item2.title': 'Vespers & Praise',
    'masses.upcoming.item3.title': 'Community Fellowship Night',
    'masses.past.item1.title': 'Feast of St. Mary — Celebration',
    'masses.past.item2.title': 'Summer Youth Kickoff',

    'search.placeholder': 'Search services...'
  },
  ar: {
    brandName: 'ST Mary & St Paul HG',
    brandNameAr: 'كنيسة العذراء مريم والقديس بولس في الحضرة الجديدة',
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'الخدمات',
    'nav.masses': 'القداسات والمناسبات',
    'nav.contact': 'اتصل بنا',
    'nav.searchServices': 'ابحث عن الخدمات',
    'nav.toggleLanguage': 'تبديل اللغة',

    // Landing (Home hero)
    'landing.title': 'مرحبًا بكم في كنيسة العذراء مريم والقديس بولس',
    'landing.subtitle': 'جماعة مسيحية تتمحور حول المسيح، ننمو في الإيمان والرجاء والمحبة.',
    'landing.ctaPrimary': 'اكتشف خدماتنا',
    'landing.ctaSecondary': 'تعرّف علينا',

    'highlights.worship.title': 'صلّ معنا',
    'highlights.worship.desc': 'انضم إلى صلواتنا الأسبوعية وتمتّع بالعبادة والشركة.',
    'highlights.children.title': 'الأطفال والشباب',
    'highlights.children.desc': 'برامج لكل الأعمار للنمو في الإيمان والمجتمع.',
    'highlights.ministries.title': 'الخدمات والرعايات',
    'highlights.ministries.desc': 'اخدم وتلقَّى الخدمة من خلال رعايانا.',

    'ctaStrip.title': 'ابقَ على تواصل',
    'ctaStrip.desc': 'احصل على تحديثات حول الخدمات والأنشطة وأخبار المجتمع.',
    'ctaStrip.button': 'اشترك',

    // Home upcoming
    'home.upcoming.title': 'الفعالية القادمة',
    'home.upcoming.desc': 'أمسية الشركة — الجمعة 20 سبتمبر، 7:00 مساءً',
    'home.upcoming.cta': 'عرض التفاصيل',

    'footer.contact': 'التواصل',
    'footer.follow': 'تابعنا',
    'footer.about': 'نبذة',
    'footer.aboutText': 'مرحّبة في الصفحة.',
    'footer.address': 'الحضرة الجديدة، الإسكندرية، مصر',

    'about.title': 'من نحن',
    'about.historyTitle': 'قصتنا',
    'about.historyText': 'تأسست كنيستنا لخدمة المؤمنين في الحضرة الجديدة، وهي بيت للعبادة والتعليم والخدمة. نعتزّ بتراثنا ونتطلع برجاء، مرحّبين بالجميع إلى محبة المسيح.',
    'about.missionTitle': 'الرسالة',
    'about.missionText': 'نعلن الإنجيل وننمي التلمذة ونجسّد محبة المسيح من خلال العبادة والتعليم والخدمة.',
    'about.visionTitle': 'الرؤية',
    'about.visionText': 'مجتمع حيّ ومرحّب تنمو فيه كل الأجيال معًا في الإيمان ويؤثر في مدينتنا بالرجاء.',
    'about.galleryTitle': 'معرض الصور',

    'services.title': 'خدماتنا',
    'services.subtitle': 'استكشف الخدمات والبرامج حسب الفئة العمرية.',
    'services.filterAll': 'الكل',
    'services.filterChildren': 'الأطفال',
    'services.filterYouth': 'الشباب',
    'services.filterAdults': 'الكبار',
    'services.filterFamilies': 'العائلات',

    // Services cards (titles & meta)
    'services.card.sunday.title': 'مدرسة الأحد',
    'services.card.sunday.meta': 'حسب المرحلة الدراسية',
    'services.card.youth.title': 'الإعدادي والثانوي',
    'services.card.youth.meta': 'إيمان وصداقة ونمو',
    'services.card.children.title': 'خدمة الأطفال',
    'services.card.children.meta': 'مكان مفرح للتعلّم والعبادة',
    'services.card.nursery.title': 'حضانة الكنيسة',
    'services.card.nursery.meta': 'رعاية بمحبة وأمان',
    'services.card.biblestudy.title': 'دراسة الكتاب المقدس',
    'services.card.biblestudy.meta': 'للكبار والعائلات',
    'services.card.outreach.title': 'خدمة المجتمع',
    'services.card.outreach.meta': 'نخدم حيّنا معًا',

    // Services age badges
    'services.age.kg': 'كي جي',
    'services.age.grade13': 'الصف 1-3',
    'services.age.grade46': 'الصف 4-6',
    'services.age.prep': 'إعدادي',
    'services.age.middleschool': 'إعدادي',
    'services.age.highschool': 'ثانوي',
    'services.age.ages35': 'الأعمار 3-5',
    'services.age.ages68': 'الأعمار 6-8',
    'services.age.infants': 'رضّع',
    'services.age.toddlers': 'صغار',
    'services.age.adults': 'الكبار',
    'services.age.families': 'العائلات',
    'services.age.volunteers': 'متطوعون',

    // Home news
    'home.news.title': 'أخبار الكنيسة',
    'home.news.cta': 'عرض كل الأخبار',
    'home.news.card1.title': 'أمسية الشركة',
    'home.news.card1.meta': '20 سبتمبر • 7:00 مساءً • قاعة الكنيسة',
    'home.news.card1.excerpt': 'انضموا إلينا للعبادة والمشاركة والضيافة. مرحّب بالجميع.',
    'home.news.card2.title': 'خلوة الأطفال',
    'home.news.card2.meta': '5 أكتوبر • 10:00 صباحًا',
    'home.news.card2.excerpt': 'يوم للتعلّم والصلاة والأنشطة الممتعة للأطفال.',

    // Masses & Occasions
    'masses.weekly.title': 'جدول القداسات الأسبوعي',
    'masses.table.day': 'اليوم',
    'masses.table.morning': 'القداس الصباحي',
    'masses.table.vespers': 'عشية',
    'masses.table.rosary': 'التسبحة',
    'masses.vespers.title': 'عشية',
    'masses.vespers.desc': 'يوميًا الساعة 7:00 مساءً إلا عند الإعلان بخلاف ذلك.',
    'masses.rosary.title': 'التسبحة',
    'masses.rosary.desc': 'يوميًا الساعة 6:30 مساءً؛ الجمعة والسبت الساعة 6:00 مساءً.',
    'masses.news.title': 'أخبار الكنيسة',

    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'يسعدنا تواصلكم معنا.',
    'contact.name': 'الاسم',
    'contact.phone': 'رقم الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.message': 'رسالتك',
    'contact.send': 'إرسال الرسالة',

    // صفحات تفاصيل الخدمات (AR)
    'service.youth.overview': 'للإعدادي والثانوي: ترسيخ الإيمان والشركة والخدمة.',
    'service.youth.scheduleTitle': 'المواعيد',
    'service.youth.schedule1': 'الإعدادي: الجمعة 7:00 مساءً',
    'service.youth.schedule2': 'الثانوي: الجمعة 7:30 مساءً',

    'service.children.overview': 'لقاءات مفرِحة وملائمة للعمر لمساعدة الأطفال على النمو في المسيح.',
    'service.children.scheduleTitle': 'المواعيد',
    'service.children.schedule1': 'الأعمار 3-5: الجمعة 6:00 مساءً',
    'service.children.schedule2': 'الأعمار 6-8: الجمعة 6:30 مساءً',

    'service.nursery.overview': 'رعاية محِبة وآمنة للرضّع والصغار أثناء بعض الخدمات.',
    'service.nursery.scheduleTitle': 'المواعيد',
    'service.nursery.schedule1': 'الرضّع: الأحد 9:00 صباحًا',
    'service.nursery.schedule2': 'الصغار: الأحد 9:00 صباحًا',

    'service.biblestudy.overview': 'تعمّق في فهم الكتاب المقدس بدراسة تفاعلية وعملية.',
    'service.biblestudy.scheduleTitle': 'المواعيد',
    'service.biblestudy.schedule1': 'الكبار والعائلات: الأربعاء 7:30 مساءً',

    'service.outreach.overview': 'نخدم حيّنا من خلال أعمال الرحمة والزيارات والفعاليات المجتمعية.',
    'service.outreach.scheduleTitle': 'المواعيد',
    'service.outreach.schedule1': 'فريق الخدمة المجتمعية: السبت الأول، 11:00 صباحًا',

    'service.seeUpcoming': 'عرض الفعاليات القادمة',

    // عناوين إضافية لصفحة القداسات (AR)
    'masses.upcoming.title': 'القادمة',
    'masses.past.title': 'السابقة',
    'masses.upcoming.item1.title': 'القداس الإلهي',
    'masses.upcoming.item2.title': 'عشية وتسبيح',
    'masses.upcoming.item3.title': 'أمسية الشركة',
    'masses.past.item1.title': 'عيد السيدة العذراء — احتفال',
    'masses.past.item2.title': 'انطلاق برنامج الشباب الصيفي',

    'search.placeholder': 'ابحث عن خدمة...'
  }
};

function applyI18n(lang) {
  const dict = i18n[lang] || i18n.en;
  // Data text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });
  // Aria labels
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (dict[key]) el.setAttribute('aria-label', dict[key]);
  });
}

const langToggle = document.getElementById('langToggle');
const toggleLabel = langToggle ? langToggle.querySelector('.toggle-label') : null;
const savedLang = localStorage.getItem('lang') || 'en';
setLang(savedLang);

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const next = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    setLang(next);
  });
}

function setLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  localStorage.setItem('lang', lang);
  if (toggleLabel) toggleLabel.textContent = (lang === 'ar') ? 'AR' : 'EN';
  applyI18n(lang);
}

// Services page enhancements
(function () {
  const grid = document.querySelector('.services-grid');
  if (!grid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const q = (urlParams.get('q') || '').toLowerCase();

  const cards = Array.from(grid.querySelectorAll('.service-card'));
  function filterCards() {
    const term = (currentQuery || '').trim();
    const active = currentFilter; // e.g., 'children', 'youth', etc. or 'all'
    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      const cat = card.getAttribute('data-category') || '';
      const matchText = !term || text.includes(term);
      const matchCat = !active || active === 'all' || cat.includes(active);
      card.style.display = (matchText && matchCat) ? '' : 'none';
    });
  }
  let currentQuery = q;
  let currentFilter = 'all';
  filterCards();

  // Click on age group badge -> navigate to detail (placeholder behavior)
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-age]');
    if (!btn) return;
    const age = btn.getAttribute('data-age');
    alert((document.documentElement.lang === 'ar' ? 'الفئة العمرية: ' : 'Age Group: ') + age);
  });

  // Category filters
  const filterBar = document.querySelector('.filters');
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const badge = e.target.closest('.badge');
      if (!badge) return;
      const filter = (badge.getAttribute('data-filter') || 'all').toLowerCase();
      currentFilter = filter;
      // active class UI
      filterBar.querySelectorAll('.badge').forEach(b => b.classList.remove('active'));
      badge.classList.add('active');
      filterCards();
    });
  }
})();

// Contact form AJAX submit
(function () {
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    try {
      const res = await fetch('contact.php', { method: 'POST', body: data });
      const json = await res.json();
      showAlert(json.success ? 'success' : 'error', json.message || '');
      if (json.success) form.reset();
    } catch (err) {
      showAlert('error', 'Network error. Please try again later.');
    }
  });
  function showAlert(type, message) {
    if (!alertBox) return;
    alertBox.className = 'alert ' + (type === 'success' ? 'success' : 'error');
    alertBox.textContent = message;
    alertBox.style.display = 'block';
  }
})();
