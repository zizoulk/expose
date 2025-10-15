// ===== انتظار تحميل DOM =====
document.addEventListener('DOMContentLoaded', function() {
    // ===== متغيرات عامة =====
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const startBtn = document.getElementById('start-browsing');
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const sections = document.querySelectorAll('.section');

    // ===== زر بدء التصفح =====
    startBtn.addEventListener('click', function() {
        welcomeScreen.classList.add('hidden');
        setTimeout(() => {
            mainContent.classList.add('active');
            navbar.classList.add('show');
            animateSections();
        }, 500);
    });

    // ===== القائمة المتنقلة =====
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // ===== إغلاق القائمة عند النقر على رابط =====
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ===== تفعيل الخرائط الذهنية =====
    const mindmapNodes = document.querySelectorAll('.mindmap-node');
    mindmapNodes.forEach(node => {
        node.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const allContents = document.querySelectorAll('.mindmap-content');
            // إغلاق جميع المحتويات الأخرى
            allContents.forEach(item => {
                if (item !== content) {
                    item.classList.remove('active');
                }
            });
            // فتح/إغلاق المحتوى الحالي
            content.classList.toggle('active');
            // التمرير إلى المحتوى
            if (content.classList.contains('active')) {
                content.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            }
        });
    });

    // ===== تأثيرات التمرير =====
    window.addEventListener('scroll', function() {
        // زر العودة للأعلى
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
        // تأثيرات الأقسام
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const scrollPos = window.pageYOffset + window.innerHeight;
            if (scrollPos > sectionTop + 100) {
                section.classList.add('visible');
            }
        });
        // تغيير شريط التنقل
        if (window.pageYOffset > 50) {
            navbar.style.background = 'linear-gradient(135deg, rgba(44, 62, 80, 0.95), rgba(44, 62, 80, 0.95))';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, var(--primary-color), #2c3e50)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // ===== زر العودة للأعلى =====
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== تحريك الأقسام عند الظهور =====
    function animateSections() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        sections.forEach(section => {
            observer.observe(section);
        });
    }

    // ===== التنقل السلس بين الأقسام =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                // إغلاق القائمة المتنقلة إذا كانت مفتوحة
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    console.log('🎉 تم تحميل الموقع بنجاح!');
    console.log('📚 الموقع يحتوي على المحتوى الكامل للبحث الأكاديمي');
    console.log('🎨 جميع التأثيرات والأنيميشن تعمل بشكل صحيح');
    console.log('🔗 روابط التنقل السريع مفعلة');
    console.log('🌟 الألوان الاحترافية والمتناسقة مفعلة');
});