

function toggleImageExpansion(container) {
    const placeholder = container.querySelector('.image-placeholder');
    const isExpanded = placeholder.classList.contains('expanded');

    document.querySelectorAll('.image-placeholder.expanded').forEach(el => {
        if (el !== placeholder) {
            el.classList.remove('expanded');
            el.parentElement.classList.remove('expanded');
        }
    });
    if (isExpanded) {
        placeholder.classList.remove('expanded');
        container.classList.remove('expanded');
    } else {
        placeholder.classList.add('expanded');
        container.classList.add('expanded');
        setTimeout(() => {
            placeholder.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 200);
    }
}
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}
function setupSmoothNavigation() {
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
document.addEventListener('DOMContentLoaded', function () {
    observeElements();
    setupSmoothNavigation();

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.classList.add('visible');
    }
});

let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function (event) {
    touchStartY = event.changedTouches[0].screenY;
});

document.addEventListener('touchend', function (event) {
    touchEndY = event.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;

    if (Math.abs(diff) > swipeThreshold) {
        console.log('Swipe detectado:', diff > 0 ? 'arriba' : 'abajo');
    }
}
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);