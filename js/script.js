/**
 * Production-ready website template – i18n & behavior
 *
 * Language preference (AR/EN) is persisted in localStorage (key: site-lang)
 * and applied on every page load, so it is retained when navigating between
 * index, services, portfolio, contact and on refresh.
 */

const translations = {
  ar: {
    // Meta & brand (pageTitle = home)
    pageTitle: 'الرئيسية - [Brand Name]',
    pageTitleHome: 'الرئيسية - [Brand Name]',
    pageTitleServices: 'خدماتنا - [Brand Name]',
    pageTitlePortfolio: 'معرض الأعمال - [Brand Name]',
    pageTitleContact: 'اتصل بنا - [Brand Name]',
    metaDescription: '[Brand Name] – حلول كهربائية متكاملة، منظمات، UPS، طاقة شمسية ومركز صيانة موتورات. خدمة احترافية وموثوقة.',
    metaKeywords: 'حلول كهربائية، UPS، طاقة شمسية، صيانة موتورات، منظمات كهرباء، [Brand Name]',
    brandName: '[Brand Name]',
    brandNameShort: '[BRAND]',

    // Nav
    navHome: 'الرئيسية',
    navServices: 'تخصصاتنا',
    navRepair: 'مركز الصيانة',
    navPortfolio: 'معرض الأعمال',
    navContact: 'اتصل بنا',
    phone: '000-000-000',
    switchToEn: 'English',

    // Hero
    heroTagline: 'حلول الطاقة المتكاملة - من التأسيس المنزلي إلى المعدات الصناعية الثقيلة',
    heroCta: 'اكتشف تخصصاتنا',

    servicesOverviewTitle: 'خدماتنا',
    servicesOverviewText: 'نقدم حلولاً كهربائية متكاملة تشمل المنظمات، البطاريات، أنظمة UPS، الكهرباء المنزلية والطاقة الشمسية، وصيانة الموتورات.',
    viewAllServices: 'عرض كل الخدمات',

    // Services section
    sectionServices: 'تخصصاتنا',
    serviceRegulators: 'المنظمات الكهربائية',
    serviceRegulatorsDesc: 'حماية فائقة وحلول استقرار التيار.',
    serviceRegulatorsDetail: 'منظمات جهد كهربائي عالية الدقة لحماية الأجهزة الحساسة والمعدات الصناعية من تقلبات التيار.',
    serviceBatteries: 'البطاريات والشواحن',
    serviceBatteriesDesc: 'أنظمة شحن ذكية.',
    serviceBatteriesDetail: 'بطاريات صناعية ومنزلية عالية الكفاءة مع شواحن ذكية للأحمال الثقيلة والاستمرارية الطويلة.',
    serviceUps: 'أنظمة UPS',
    serviceUpsDesc: 'استمرارية الطاقة.',
    serviceUpsDetail: 'أنظمة UPS متطورة لحماية البيانات وضمان عدم انقطاع التيار في المؤسسات والمنازل.',
    serviceHome: 'الكهرباء المنزلية والطاقة الشمسية',
    serviceHomeDesc: 'تأسيس وصيانة وحلول طاقة متكاملة.',
    serviceHomeDetail: 'تنفيذ جميع أعمال الكهرباء المنزلية باحترافية عالية، بالإضافة إلى تركيب أنظمة الطاقة الشمسية للمنازل والمكاتب والمصانع لتوفير الطاقة وخفض التكاليف.',

    // Repair section
    repairTitle: 'مركز صيانة الموتورات',
    repairDesc: 'خبراء في إعادة لف وتصليح كافة أنواع الموتورات الصناعية والمنزلية بدقة متناهية.',
    repairCta: 'تواصل عبر واتساب',

    // Footer & form
    address: '[Your Address]',
    copyright: 'جميع الحقوق محفوظة',
    formTitle: 'اتصل بنا',
    formName: 'الاسم',
    formEmail: 'البريد الإلكتروني',
    formMessage: 'رسالتك',
    formSubmit: 'إرسال',
    formErrorEmpty: 'يرجى تعبئة جميع الحقول.',
    breadcrumbHome: 'الرئيسية',
    breadcrumbServices: 'خدماتنا',
    breadcrumbPortfolio: 'معرض الأعمال',
    breadcrumbContact: 'اتصل بنا',
    portfolioTitle: 'معرض الأعمال',
    portfolioSubtitle: 'مشاريعنا في الكهرباء والطاقة الشمسية والصناعة',
    categoryResidential: 'سكني',
    categoryIndustrial: 'صناعي',
    categorySolar: 'طاقة شمسية',
    servicesPageTitle: 'خدماتنا',
    servicesPageIntro: 'نقدم حلولاً كهربائية متكاملة تلبي احتياجات المنازل والمؤسسات والصناعة.',
    contactPageTitle: 'اتصل بنا',
    contactPageIntro: 'نحن هنا لمساعدتك. أرسل رسالتك وسنتواصل معك في أقرب وقت.',
  },
  en: {
    pageTitle: 'Home - [Brand Name]',
    pageTitleHome: 'Home - [Brand Name]',
    pageTitleServices: 'Our Services - [Brand Name]',
    pageTitlePortfolio: 'Portfolio - [Brand Name]',
    pageTitleContact: 'Contact - [Brand Name]',
    metaDescription: '[Brand Name] – Integrated electrical solutions, regulators, UPS, solar energy, and motor repair. Professional and reliable.',
    metaKeywords: 'electrical solutions, UPS, solar energy, motor repair, electrical regulators, [Brand Name]',
    brandName: '[Brand Name]',
    brandNameShort: '[BRAND]',

    navHome: 'Home',
    navServices: 'Our Services',
    navRepair: 'Service Center',
    navPortfolio: 'Portfolio',
    navContact: 'Contact',
    phone: '000-000-000',
    switchToEn: 'العربية',

    heroTagline: 'Integrated power solutions – from home setup to heavy industrial equipment.',
    heroCta: 'Discover our services',

    servicesOverviewTitle: 'Our Services',
    servicesOverviewText: 'We offer integrated electrical solutions including regulators, batteries, UPS systems, home electrical & solar, and motor repair.',
    viewAllServices: 'View All Services',

    sectionServices: 'Our Services',
    serviceRegulators: 'Electrical Regulators',
    serviceRegulatorsDesc: 'Premium protection and current stability.',
    serviceRegulatorsDetail: 'High-precision voltage regulators to protect sensitive devices and industrial equipment from power fluctuations.',
    serviceBatteries: 'Batteries & Chargers',
    serviceBatteriesDesc: 'Smart charging systems.',
    serviceBatteriesDetail: 'Efficient industrial and domestic batteries with smart chargers for heavy loads and long runtime.',
    serviceUps: 'UPS Systems',
    serviceUpsDesc: 'Power continuity.',
    serviceUpsDetail: 'Advanced UPS systems to protect data and ensure uninterrupted power in offices and homes.',
    serviceHome: 'Home Electrical & Solar',
    serviceHomeDesc: 'Installation, maintenance, and integrated power solutions.',
    serviceHomeDetail: 'Professional home electrical work plus solar installation for homes, offices, and factories to save energy and reduce costs.',

    repairTitle: 'Motor Service Center',
    repairDesc: 'Experts in rewinding and repairing all types of industrial and domestic motors with precision.',
    repairCta: 'Contact via WhatsApp',

    address: '[Your Address]',
    copyright: 'All rights reserved',
    formTitle: 'Contact Us',
    formName: 'Name',
    formEmail: 'Email',
    formMessage: 'Your message',
    formSubmit: 'Send',
    formErrorEmpty: 'Please fill in all fields.',
    breadcrumbHome: 'Home',
    breadcrumbServices: 'Our Services',
    breadcrumbPortfolio: 'Portfolio',
    breadcrumbContact: 'Contact',
    portfolioTitle: 'Our Portfolio',
    portfolioSubtitle: 'Projects in electrical, solar, and industrial solutions',
    categoryResidential: 'Residential',
    categoryIndustrial: 'Industrial',
    categorySolar: 'Solar',
    servicesPageTitle: 'Our Services',
    servicesPageIntro: 'We provide integrated electrical solutions for homes, businesses, and industry.',
    contactPageTitle: 'Contact Us',
    contactPageIntro: 'We\'re here to help. Send your message and we\'ll get back to you soon.',
  },
};

const STORAGE_KEY = 'site-lang';
/** Persisted language; read on each page load so AR/EN is kept across navigation and refresh. */
let currentLang = localStorage.getItem(STORAGE_KEY) || 'ar';

function getCurrentPage() {
  const body = document.body;
  const dataPage = body && body.getAttribute('data-page');
  if (dataPage) return dataPage;
  const path = (window.location.pathname || '').replace(/^\//, '').toLowerCase();
  if (path === '' || path === 'index.html' || path === 'index') return 'home';
  if (path.includes('services')) return 'services';
  if (path.includes('portfolio')) return 'portfolio';
  if (path.includes('contact')) return 'contact';
  return 'home';
}

function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  const t = translations[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', dir);

  const page = getCurrentPage();
  const titleKey = page === 'home' ? 'pageTitle' : 'pageTitle' + page.charAt(0).toUpperCase() + page.slice(1);
  document.title = t[titleKey] || t.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && t.metaDescription) metaDesc.setAttribute('content', t.metaDescription);
  const metaKw = document.querySelector('meta[name="keywords"]');
  if (metaKw && t.metaKeywords) metaKw.setAttribute('content', t.metaKeywords);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
  });

  const langSpan = document.querySelector('#lang-switcher [data-i18n="switchToEn"]');
  if (langSpan) langSpan.textContent = t.switchToEn;

  document.documentElement.classList.remove('font-ar', 'font-en');
  document.documentElement.classList.add(lang === 'ar' ? 'font-ar' : 'font-en');
}

function initActiveNavLink() {
  const page = getCurrentPage();
  document.querySelectorAll('.nav-links a[data-nav-page]').forEach((a) => {
    if (a.getAttribute('data-nav-page') === page) a.classList.add('active');
    else a.classList.remove('active');
  });
}

function initLangSwitcher() {
  const btn = document.getElementById('lang-switcher');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = currentLang === 'ar' ? 'en' : 'ar';
      applyTranslations(next);
      initActiveNavLink();
      const navLinks = document.getElementById('nav-links');
      const hamburger = document.getElementById('hamburger');
      if (navLinks) navLinks.classList.remove('is-open');
      if (hamburger) {
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

function toggleDetails(id) {
  const allDetails = document.querySelectorAll('.details');
  const current = document.getElementById(id);
  if (!current) return;

  if (current.classList.contains('active')) {
    current.classList.remove('active');
    return;
  }
  allDetails.forEach((d) => d.classList.remove('active'));
  current.classList.add('active');
}

function initCardToggles() {
  document.querySelectorAll('.card').forEach((card) => {
    const detailsEl = card.querySelector('.details');
    if (detailsEl && detailsEl.id) {
      card.addEventListener('click', (e) => {
        if (!e.target.closest('a')) toggleDetails(detailsEl.id);
      });
    }
  });
}

function initNavbarScroll() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('nav-scrolled');
    else nav.classList.remove('nav-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initScrollReveal() {
  const sections = document.querySelectorAll('.reveal-section');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
        }
      });
    },
    { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  function closeMenu() {
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('is-open');
  }

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('is-open');
  });

  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeMenu);
  });
}

/** Back to Top: show button after user scrolls 400px. */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  const SCROLL_THRESHOLD = 400;
  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) btn.classList.add('is-visible');
    else btn.classList.remove('is-visible');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const t = translations[currentLang] || translations.en;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#contact-name');
    const email = form.querySelector('#contact-email');
    const message = form.querySelector('#contact-message');
    const fields = [name, email, message];
    let valid = true;
    fields.forEach((el) => {
      const isEmpty = !el.value || !el.value.trim();
      if (isEmpty) {
        valid = false;
        el.setAttribute('aria-invalid', 'true');
      } else {
        el.removeAttribute('aria-invalid');
      }
    });
    if (!valid) {
      alert(t.formErrorEmpty || 'Please fill in all fields.');
      return;
    }
    alert('Form would be submitted (placeholder).');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(currentLang);
  initActiveNavLink();
  initLangSwitcher();
  initCardToggles();
  initNavbarScroll();
  initScrollReveal();
  initHamburger();
  initBackToTop();
  initContactForm();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  requestAnimationFrame(() => {
    document.body.classList.add('page-loaded');
  });
});
