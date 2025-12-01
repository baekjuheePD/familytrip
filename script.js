document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // Snow Effect
    createSnow();
});

function createSnow() {
    const container = document.getElementById('snow-container');
    const snowCount = 50;

    for (let i = 0; i < snowCount; i++) {
        const snow = document.createElement('div');
        snow.className = 'snow';

        // Random properties
        const size = Math.random() * 5 + 2 + 'px';
        const left = Math.random() * 100 + '%';
        const duration = Math.random() * 3 + 2 + 's';
        const delay = Math.random() * 5 + 's';
        const opacity = Math.random() * 0.5 + 0.3;

        snow.style.width = size;
        snow.style.height = size;
        snow.style.left = left;
        snow.style.animationDuration = duration;
        snow.style.animationDelay = delay;
        snow.style.opacity = opacity;

        // CSS for snow particle
        snow.style.position = 'absolute';
        snow.style.top = '-10px';
        snow.style.background = 'white';
        snow.style.borderRadius = '50%';
        snow.style.animation = `fall ${duration} linear infinite`;

        container.appendChild(snow);
    }

    // Add keyframes dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            0% { transform: translateY(-10vh) translateX(0); }
            100% { transform: translateY(100vh) translateX(20px); }
        }
    `;
    document.head.appendChild(style);
}
