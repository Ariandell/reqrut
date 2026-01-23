document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initSmoothScroll();
    initBackToTop();
    initCounterAnimation();
    initRevealAnimations();
    initContactForm();
    initLanguageSwitcher();
    initHeroVisual();
    initContactModal();
    initMagneticButtons();
    initTextReveal();
    initMobileNavIsland();
});

const translations = {
    uk: {
        'nav.about': 'Про нас',
        'nav.services': 'Послуги',
        'nav.industries': 'Галузі',
        'nav.whyUs': 'Чому ми',
        'nav.contact': 'Контакти',
        'nav.cta': "Зв'язатися",

        'hero.badge': 'Провідне рекрутингове агентство',
        'hero.titleLine1': 'ЗНАХОДИМО',
        'hero.titleLine2': 'ТАЛАНТИ',
        'hero.titleLine3': 'ДЛЯ ВАШОГО БІЗНЕСУ',
        'hero.industriesLabel': 'Галузі:',
        'hero.description': 'Ми допомагаємо компаніям знаходити найкращих фахівців, а кандидатам — роботу мрії. Понад 5 років досвіду у сфері рекрутингу.',
        'hero.ctaPrimary': 'Знайти спеціаліста',
        'hero.ctaSecondary': 'Наші послуги →',
        'hero.stat1': 'Закритих вакансій',
        'hero.stat2': 'Років досвіду',
        'hero.stat3': 'Задоволених клієнтів',

        'about.badge': 'Про нас',
        'about.title': 'ХТО МИ ТАКІ',
        'about.lead': 'WorkPulse — це команда професіоналів у сфері рекрутингу, яка поєднує глибоке розуміння ринку праці з індивідуальним підходом до кожного клієнта.',
        'about.text1': 'Ми спеціалізуємося на пошуку та підборі кваліфікованих фахівців для компаній різних галузей та масштабів. Наша місія — створювати ідеальні match між роботодавцями та кандидатами.',
        'about.text2': 'За роки роботи ми побудували потужну мережу контактів та розробили ефективні методології підбору персоналу, які гарантують результат.',
        'about.feature1Title': 'Точний підбір',
        'about.feature1Text': 'Аналізуємо потреби компанії та знаходимо ідеальних кандидатів',
        'about.feature2Title': 'Швидкість',
        'about.feature2Text': 'Скорочуємо час закриття вакансії до 2-3 тижнів',
        'about.feature3Title': 'Гарантія',
        'about.feature3Text': 'Безкоштовна заміна кандидата протягом 3 місяців',
        'about.feature4Title': 'Експертиза',
        'about.feature4Text': 'Глибоке знання ринку праці та трендів',

        'services.badge': 'Послуги',
        'services.title': 'ЩО МИ ПРОПОНУЄМО',
        'services.subtitle': 'Комплексні рішення для вашого бізнесу',
        'services.popular': 'Популярне',
        'services.service1Title': 'Пошук та підбір персоналу',
        'services.service1Text': 'Повний цикл рекрутингу від створення профілю вакансії до виходу кандидата на роботу. Працюємо з позиціями від junior до C-level.',
        'services.service1Feature1': 'Аналіз вакансії',
        'services.service1Feature2': 'Пошук кандидатів',
        'services.service1Feature3': "Проведення інтерв'ю",
        'services.service1Feature4': 'Супровід найму',
        'services.service2Title': 'Executive Search',
        'services.service2Text': 'Пошук топ-менеджерів та керівників вищого рівня. Конфіденційно, професійно, з гарантією результату.',
        'services.service2Feature1': 'Head Hunting',
        'services.service2Feature2': 'Оцінка компетенцій',
        'services.service2Feature3': 'Перевірка рекомендацій',
        'services.service2Feature4': 'Онбординг підтримка',
        'services.service3Title': 'Масовий підбір',
        'services.service3Text': 'Підбір великої кількості співробітників у стислі терміни. Ідеально для нових проектів та розширення бізнесу.',
        'services.service3Feature1': 'Від 10+ позицій',
        'services.service3Feature2': 'Швидкий старт',
        'services.service3Feature3': 'Оптимізовані процеси',
        'services.service3Feature4': 'Звітність',
        'services.service4Title': 'HR-консалтинг',
        'services.service4Text': 'Аудит HR-процесів, розробка стратегії залучення талантів, оптимізація системи найму.',
        'services.service4Feature1': 'HR-аудит',
        'services.service4Feature2': 'Employer branding',
        'services.service4Feature3': 'Процеси найму',
        'services.service4Feature4': 'Навчання команди',

        'industries.badge': 'Галузі',
        'industries.title': 'З КИМ МИ ПРАЦЮЄМО',
        'industries.it': 'Розробники, DevOps, PM, QA та інші IT-спеціалісти',
        'industries.fintech': 'Фінансові аналітики, трейдери, compliance',
        'industries.ecommerce': 'Менеджери, маркетологи, логісти',
        'industries.marketing': 'Digital-маркетологи, sales-менеджери',
        'industries.healthcare': 'Медичні представники, менеджери',
        'industries.logistics': 'Логісти, менеджери з закупівель',


        'cta.title': 'ГОТОВІ ЗНАЙТИ ІДЕАЛЬНОГО РОБОТОДАВЦЯ?',
        'cta.text': 'знаходимо ідеальну роботу за 2 хвилини',
        'cta.button': 'Почати пошук →',

        'whyUs.badge': 'Переваги',
        'whyUs.title': 'ЧОМУ ОБИРАЮТЬ НАС',
        'whyUs.item1Title': 'Глибока експертиза',
        'whyUs.item1Text': '5+ років досвіду у рекрутингу. Знаємо ринок, тренди та специфіку кожної галузі.',
        'whyUs.item2Title': 'Власна база',
        'whyUs.item2Text': '10,000+ перевірених кандидатів у нашій базі. Швидкий доступ до найкращих фахівців.',
        'whyUs.item3Title': 'Гарантія результату',
        'whyUs.item3Text': 'Безкоштовна заміна кандидата, якщо він не пройшов випробувальний термін.',
        'whyUs.item4Title': 'Прозорі умови',
        'whyUs.item4Text': 'Чіткі терміни, фіксована вартість, регулярна звітність на кожному етапі.',
        'whyUs.item5Title': 'Індивідуальний підхід',
        'whyUs.item5Text': 'Аналізуємо культуру компанії та підбираємо кандидатів, які ідеально впишуться.',
        'whyUs.item6Title': 'Технологічність',
        'whyUs.item6Text': 'Сучасні інструменти пошуку та оцінки кандидатів для максимальної ефективності.',

        'process.badge': 'Процес',
        'process.title': 'ЯК МИ ПРАЦЮЄМО',
        'process.step1Title': 'Аналіз потреб',
        'process.step1Text': 'Детально вивчаємо вашу компанію, культуру та вимоги до кандидата',
        'process.step2Title': 'Пошук кандидатів',
        'process.step2Text': 'Активний пошук через нашу базу, соцмережі та професійні спільноти',
        'process.step3Title': 'Оцінка та відбір',
        'process.step3Text': "Проводимо інтерв'ю, перевіряємо компетенції та рекомендації",
        'process.step4Title': 'Представлення',
        'process.step4Text': 'Надаємо детальні профілі найкращих кандидатів з нашими коментарями',
        'process.step5Title': 'Супровід',
        'process.step5Text': 'Допомагаємо з переговорами та онбордингом нового співробітника',

        'contact.badge': 'Контакти',
        'contact.title': "ЗВ'ЯЖІТЬСЯ З НАМИ",
        'contact.description': "Готові обговорити ваші потреби у підборі персоналу? Залиште заявку або зв'яжіться з нами напряму.",
        'contact.phoneLabel': 'Телефон',
        'contact.addressLabel': 'Адреса',
        'contact.address': 'м. Київ, вул. Хрещатик 1, офіс 101',
        'contact.nameLabel': "Ім'я *",
        'contact.phoneFormLabel': 'Телефон',
        'contact.companyLabel': 'Компанія',
        'contact.messageLabel': 'Повідомлення *',
        'contact.submitBtn': 'Надіслати заявку',

        'footer.tagline': 'Знаходимо таланти для вашого бізнесу',
        'footer.servicesTitle': 'Послуги',
        'footer.service1': 'Пошук персоналу',
        'footer.service2': 'Executive Search',
        'footer.service3': 'Масовий підбір',
        'footer.service4': 'HR-консалтинг',
        'footer.companyTitle': 'Компанія',
        'footer.about': 'Про нас',
        'footer.whyUs': 'Чому ми',
        'footer.industries': 'Галузі',
        'footer.contacts': 'Контакти',
        'footer.contactTitle': 'Контакти',
        'footer.address': 'м. Київ',
        'footer.copyright': '© 2024 WorkPulse. Всі права захищено.',
        'footer.privacy': 'Політика конфіденційності',
        'footer.terms': 'Умови використання'
    },
    en: {
        'nav.about': 'About Us',
        'nav.services': 'Services',
        'nav.industries': 'Industries',
        'nav.whyUs': 'Why Us',
        'nav.contact': 'Contact',
        'nav.cta': 'Get in Touch',

        'hero.badge': 'Leading Recruiting Agency',
        'hero.titleLine1': 'WE FIND',
        'hero.titleLine2': 'TALENTS',
        'hero.titleLine3': 'FOR YOUR BUSINESS',
        'hero.industriesLabel': 'Industries:',
        'hero.description': 'We help companies find the best professionals, and candidates — their dream job. Over 5 years of experience in recruiting.',
        'hero.ctaPrimary': 'Find a Specialist',
        'hero.ctaSecondary': 'Our Services →',
        'hero.stat1': 'Closed Vacancies',
        'hero.stat2': 'Years of Experience',
        'hero.stat3': 'Satisfied Clients',

        'about.badge': 'About Us',
        'about.title': 'WHO WE ARE',
        'about.lead': 'WorkPulse is a team of recruiting professionals that combines deep understanding of the labor market with an individual approach to each client.',
        'about.text1': 'We specialize in finding and selecting qualified specialists for companies of various industries and scales. Our mission is to create the perfect match between employers and candidates.',
        'about.text2': 'Over the years, we have built a powerful network of contacts and developed effective methodologies for personnel selection that guarantee results.',
        'about.feature1Title': 'Precise Selection',
        'about.feature1Text': 'We analyze company needs and find ideal candidates',
        'about.feature2Title': 'Speed',
        'about.feature2Text': 'We reduce vacancy closing time to 2-3 weeks',
        'about.feature3Title': 'Guarantee',
        'about.feature3Text': 'Free candidate replacement within 3 months',
        'about.feature4Title': 'Expertise',
        'about.feature4Text': 'Deep knowledge of the labor market and trends',

        'services.badge': 'Services',
        'services.title': 'WHAT WE OFFER',
        'services.subtitle': 'Comprehensive solutions for your business',
        'services.popular': 'Popular',
        'services.service1Title': 'Recruitment',
        'services.service1Text': 'Full recruitment cycle from vacancy profile creation to candidate onboarding. We work with positions from junior to C-level.',
        'services.service1Feature1': 'Vacancy Analysis',
        'services.service1Feature2': 'Candidate Search',
        'services.service1Feature3': 'Conducting Interviews',
        'services.service1Feature4': 'Hiring Support',
        'services.service2Title': 'Executive Search',
        'services.service2Text': 'Search for top managers and senior executives. Confidentially, professionally, with guaranteed results.',
        'services.service2Feature1': 'Head Hunting',
        'services.service2Feature2': 'Competency Assessment',
        'services.service2Feature3': 'Reference Check',
        'services.service2Feature4': 'Onboarding Support',
        'services.service3Title': 'Mass Recruitment',
        'services.service3Text': 'Selection of a large number of employees in short terms. Ideal for new projects and business expansion.',
        'services.service3Feature1': 'From 10+ positions',
        'services.service3Feature2': 'Quick Start',
        'services.service3Feature3': 'Optimized Processes',
        'services.service3Feature4': 'Reporting',
        'services.service4Title': 'HR Consulting',
        'services.service4Text': 'HR process audit, talent acquisition strategy development, hiring system optimization.',
        'services.service4Feature1': 'HR Audit',
        'services.service4Feature2': 'Employer Branding',
        'services.service4Feature3': 'Hiring Processes',
        'services.service4Feature4': 'Team Training',

        'industries.badge': 'Industries',
        'industries.title': 'WHO WE WORK WITH',
        'industries.it': 'Developers, DevOps, PM, QA and other IT specialists',
        'industries.fintech': 'Financial analysts, traders, compliance',
        'industries.ecommerce': 'Managers, marketers, logisticians',
        'industries.marketing': 'Digital marketers, sales managers',
        'industries.healthcare': 'Medical representatives, managers',
        'industries.logistics': 'Logisticians, procurement managers',

        'cta.title': 'READY TO FIND THE PERFECT EMPLOYER?',
        'cta.text': 'find your perfect job in 2 minutes',
        'cta.button': 'Start Search →',

        'whyUs.badge': 'Advantages',
        'whyUs.title': 'WHY CHOOSE US',
        'whyUs.item1Title': 'Deep Expertise',
        'whyUs.item1Text': '5+ years of recruiting experience. We know the market, trends and specifics of each industry.',
        'whyUs.item2Title': 'Own Database',
        'whyUs.item2Text': '10,000+ verified candidates in our database. Quick access to the best specialists.',
        'whyUs.item3Title': 'Result Guarantee',
        'whyUs.item3Text': 'Free candidate replacement if they fail the probation period.',
        'whyUs.item4Title': 'Transparent Terms',
        'whyUs.item4Text': 'Clear deadlines, fixed cost, regular reporting at every stage.',
        'whyUs.item5Title': 'Individual Approach',
        'whyUs.item5Text': 'We analyze company culture and select candidates who fit perfectly.',
        'whyUs.item6Title': 'Technology',
        'whyUs.item6Text': 'Modern tools for candidate search and assessment for maximum efficiency.',

        'process.badge': 'Process',
        'process.title': 'HOW WE WORK',
        'process.step1Title': 'Needs Analysis',
        'process.step1Text': 'We study your company, culture and candidate requirements in detail',
        'process.step2Title': 'Candidate Search',
        'process.step2Text': 'Active search through our database, social networks and professional communities',
        'process.step3Title': 'Assessment & Selection',
        'process.step3Text': 'We conduct interviews, verify competencies and references',
        'process.step4Title': 'Presentation',
        'process.step4Text': 'We provide detailed profiles of the best candidates with our comments',
        'process.step5Title': 'Support',
        'process.step5Text': 'We help with negotiations and onboarding of the new employee',

        'contact.badge': 'Contact',
        'contact.title': 'GET IN TOUCH',
        'contact.description': 'Ready to discuss your staffing needs? Leave a request or contact us directly.',
        'contact.phoneLabel': 'Phone',
        'contact.addressLabel': 'Address',
        'contact.address': 'Kyiv, Khreshchatyk St. 1, office 101',
        'contact.nameLabel': 'Name *',
        'contact.phoneFormLabel': 'Phone',
        'contact.companyLabel': 'Company',
        'contact.messageLabel': 'Message *',
        'contact.submitBtn': 'Submit Request',

        'footer.tagline': 'Finding talents for your business',
        'footer.servicesTitle': 'Services',
        'footer.service1': 'Recruitment',
        'footer.service2': 'Executive Search',
        'footer.service3': 'Mass Recruitment',
        'footer.service4': 'HR Consulting',
        'footer.companyTitle': 'Company',
        'footer.about': 'About Us',
        'footer.whyUs': 'Why Us',
        'footer.industries': 'Industries',
        'footer.contacts': 'Contact',
        'footer.contactTitle': 'Contact',
        'footer.address': 'Kyiv, Ukraine',
        'footer.copyright': '© 2024 WorkPulse. All rights reserved.',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms of Use'
    }
};

let currentLang = 'uk';

function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.service-card, .feature-card, .industry-card, .why-card, .process-step');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyko5GXmN0SSx5hGtlP8ypPNRnSdKWKXBsxW3MjOVIqETZkO8RcPYCTyF-XhHYTkEH7wQ/exec';

function initContactForm() {
    const mainForm = document.getElementById('contactForm');
    if (mainForm) {
        mainForm.addEventListener('submit', handleFormSubmit);
    }

    const modalForm = document.getElementById('modalContactForm');
    if (modalForm) {
        modalForm.addEventListener('submit', handleFormSubmit);
    }

    const footerForm = document.getElementById('footerContactForm');
    if (footerForm) {
        footerForm.addEventListener('submit', handleFormSubmit);
    }
}

async function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    if (FORM_ENDPOINT === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
        showFormMessage(form, 'error', currentLang === 'uk'
            ? '⚠️ Форма ще не налаштована. Зверніться до адміністратора.'
            : '⚠️ Form not configured yet. Please contact administrator.');
        return;
    }

    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone') || '',
        message: formData.get('message')
    };

    if (!data.name || !data.email || !data.message) {
        showFormMessage(form, 'error', currentLang === 'uk'
            ? '❌ Заповніть всі обов\'язкові поля'
            : '❌ Please fill all required fields');
        return;
    }

    btn.disabled = true;
    btn.innerHTML = currentLang === 'uk'
        ? '<i class="ri-loader-4-line"></i> Відправляємо...'
        : '<i class="ri-loader-4-line"></i> Sending...';

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        showFormMessage(form, 'success', currentLang === 'uk'
            ? '✅ Дякуємо! Ваша заявка відправлена. Ми зв\'яжемося з вами найближчим часом.'
            : '✅ Thank you! Your request has been sent. We will contact you soon.');

        form.reset();

        setTimeout(() => {
            const modal = document.getElementById('contactModal');
            if (modal && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }, 2000);

    } catch (error) {
        console.error('Form submission error:', error);
        showFormMessage(form, 'error', currentLang === 'uk'
            ? '❌ Помилка відправки. Спробуйте ще раз або зв\'яжіться з нами напряму.'
            : '❌ Submission error. Please try again or contact us directly.');
    } finally {
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = originalText;
        }, 3000);
    }
}

function showFormMessage(form, type, message) {
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = message;

    if (!document.querySelector('#form-message-styles')) {
        const style = document.createElement('style');
        style.id = 'form-message-styles';
        style.textContent = `
            .form-message {
                padding: 16px;
                border-radius: 8px;
                margin-bottom: 20px;
                font-size: 0.9375rem;
                font-weight: 500;
                animation: slideIn 0.3s ease;
            }
            .form-message-success {
                background: #d4edda;
                color: #155724;
                border: 1px solid #c3e6cb;
            }
            .form-message-error {
                background: #f8d7da;
                color: #721c24;
                border: 1px solid #f5c6cb;
            }
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    form.insertBefore(messageDiv, form.firstChild);

    setTimeout(() => {
        messageDiv.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

function initLanguageSwitcher() {
    const langSwitcher = document.querySelector('.lang-switcher');
    const langBtns = document.querySelectorAll('.lang-btn');

    if (!langSwitcher) return;

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang === currentLang) return;

            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentLang = lang;
            updateLanguage();

            langSwitcher.setAttribute('data-active', lang);

            document.documentElement.lang = lang;
        });
    });

    langSwitcher.setAttribute('data-active', currentLang);
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-i18n]');

    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = translations[currentLang][key];

        if (translation) {
            el.textContent = translation;
        }
    });

    const namePlaceholder = currentLang === 'uk' ? "Ваше ім'я" : 'Your name';
    const messagePlaceholder = currentLang === 'uk' ? 'Опишіть ваші потреби...' : 'Describe your needs...';
    const companyPlaceholder = currentLang === 'uk' ? 'Назва компанії' : 'Company name';

    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    const companyInput = document.getElementById('company');

    if (nameInput) nameInput.placeholder = namePlaceholder;
    if (messageInput) messageInput.placeholder = messagePlaceholder;
    if (companyInput) companyInput.placeholder = companyPlaceholder;
}

function initHeroVisual() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 60;
    const connectionDistance = 120;
    const mouseDistance = 180;

    let mouse = { x: null, y: null };

    function resize() {
        width = canvas.parentElement.offsetWidth;
        height = canvas.parentElement.offsetHeight;
        canvas.width = width;
        canvas.height = height;
        initParticles();
    }

    window.addEventListener('resize', resize);

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = (Math.random() - 0.5) * 1.5;
            this.size = Math.random() * 2 + 1;
            this.color = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2})`;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseDistance) {
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    const force = (mouseDistance - distance) / mouseDistance;
                    const directionX = forceDirectionX * force * 2;
                    const directionY = forceDirectionY * force * 2;

                    this.x += directionX;
                    this.y += directionY;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    let opacity = 1 - (distance / connectionDistance);
                    ctx.strokeStyle = `rgba(139, 0, 0, ${opacity * 0.6})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    resize();
    animate();
}

function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-text');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

function initContactModal() {
    const openBtn = document.getElementById('openContactModal');
    const modal = document.getElementById('contactModal');
    const closeBtn = document.getElementById('closeContactModal');
    const overlay = modal?.querySelector('.modal-overlay');

    if (!openBtn || !modal) return;

    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    openBtn.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    document.querySelectorAll('a[href="#contact"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });
}

function initTextReveal() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    heroTitle.classList.add('text-reveal-container');

    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent);
        let current = 0;
        const increment = finalValue / 60;
        const duration = 2000;
        const stepTime = duration / 60;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= finalValue) {
                            stat.textContent = finalValue;
                            clearInterval(counter);
                        } else {
                            stat.textContent = Math.floor(current);
                        }
                    }, stepTime);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(stat);
    });
}

function initMobileNavIsland() {
    const navIsland = document.getElementById('mobileNavIsland');
    if (!navIsland) return;

    const checkMobile = () => {
        if (window.innerWidth <= 768) {
            navIsland.classList.remove('hidden');
            document.body.classList.add('has-nav-island');
        } else {
            navIsland.classList.add('hidden');
            document.body.classList.remove('has-nav-island');
        }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const navItems = navIsland.querySelectorAll('.nav-island-item');
    const sections = document.querySelectorAll('section[id], .hero');

    const mobileContactBtn = document.getElementById('mobileContactBtn');
    if (mobileContactBtn) {
        mobileContactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const modal = document.getElementById('contactModal');
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    navItems.forEach(item => {
        if (item.id !== 'mobileContactBtn') {
            item.addEventListener('click', (e) => {
                const href = item.getAttribute('href');
                if (href && href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const headerHeight = document.getElementById('header').offsetHeight;
                        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        }
    });

    const updateActiveState = () => {
        if (window.innerWidth > 768) return;

        let current = 'hero';
        const scrollPosition = window.pageYOffset + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.id || 'hero';
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === current) {
                item.classList.add('active');
            }
        });
    };

    let lastScroll = 0;
    const handleScroll = () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll && currentScroll > 100) {
            navIsland.style.transform = 'translateX(-50%) translateY(100px)';
        } else {
            navIsland.style.transform = 'translateX(-50%) translateY(0)';
        }

        lastScroll = currentScroll;
        updateActiveState();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActiveState();
}
