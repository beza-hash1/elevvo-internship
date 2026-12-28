
document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initMobileMenu();
    initActiveNav();
    initPricingToggle();
    initModal();
    initFormHandler();
    initAnimations();
});


function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const icon = themeToggle.querySelector('i');
    const body = document.body;

    
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (icon) {
            icon.className = 'fas fa-moon';
        }
    } else {
        body.classList.remove('dark-mode');
        if (icon) {
            icon.className = 'fas fa-sun';
        }
    }

    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            if (icon) {
                icon.className = 'fas fa-sun';
            }
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.add('dark-mode');
            if (icon) {
                icon.className = 'fas fa-moon';
            }
            localStorage.setItem('theme', 'dark');
        }
    });
}

function initMobileMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const isOpen = mobileMenu.style.display === 'flex';
        mobileMenu.style.display = isOpen ? 'none' : 'flex';
        hamburger.classList.toggle('active');
        
        
        document.body.style.overflow = isOpen ? '' : 'hidden';
    });

   
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.style.display = 'none';
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

   
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            mobileMenu.style.display = 'none';
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

   
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.style.display = 'none';
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

function initPricingToggle() {
    const billingToggle = document.getElementById('billingToggle');
    if (!billingToggle) return;

    const starterPrice = document.getElementById('starterPrice');
    const proPrice = document.getElementById('proPrice');
    const monthlyLabels = document.querySelectorAll('.monthly');
    const yearlyLabels = document.querySelectorAll('.yearly');

    billingToggle.addEventListener('change', function() {
        if (this.checked) {
           
            if (starterPrice) starterPrice.textContent = '$278';
            if (proPrice) proPrice.textContent = '$758';
            monthlyLabels.forEach(label => label?.classList.remove('active'));
            yearlyLabels.forEach(label => label?.classList.add('active'));
        } else {
        
            if (starterPrice) starterPrice.textContent = '$29';
            if (proPrice) proPrice.textContent = '$79';
            monthlyLabels.forEach(label => label?.classList.add('active'));
            yearlyLabels.forEach(label => label?.classList.remove('active'));
        }
    });
}


function initModal() {

    window.openDemoModal = function() {
        const modal = document.getElementById('demoModal');
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeDemoModal = function() {
        const modal = document.getElementById('demoModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    };
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDemoModal();
        }
    });


    const modal = document.getElementById('demoModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeDemoModal();
            }
        });
    }
}


function initFormHandler() {
    window.handleSubmit = function(event) {
        event.preventDefault();
        
        const nameInput = document.getElementById('name');
        const name = nameInput ? nameInput.value : 'there';
        
        alert(`✨ Thanks for reaching out, ${name}! We'll respond within 24 hours.`);
        
        if (event.target) {
            event.target.reset();
        }
        
        return false;
    };
}


function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    
    document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .feature-detailed-card, .pricing-detailed-card, .testimonial-detailed-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

console.log('%c✨ NexaFlow - Theme toggle ready!', 'color: #4f46e5; font-size: 14px; font-weight: bold;');