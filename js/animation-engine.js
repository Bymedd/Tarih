/* ========================================
   Animation Engine – Animasyon Kontrolcü
   ======================================== */

const AnimationEngine = (() => {
    let isPlaying = true;
    let animationSpeed = 1.0;
    let autoScrollRaf = null;

    function init() {
        const btnPlay = document.getElementById('btn-play-pause');
        const btnSpeed = document.getElementById('btn-speed');

        if (btnPlay) {
            btnPlay.addEventListener('click', togglePlayPause);
        }

        if (btnSpeed) {
            btnSpeed.addEventListener('click', cycleSpeed);
        }
    }

    function togglePlayPause() {
        isPlaying = !isPlaying;
        const btn = document.getElementById('btn-play-pause');
        if (btn) {
            const icon = btn.querySelector('polygon');
            if (isPlaying) {
                icon.setAttribute('points', '5 3 19 12 5 21 5 3');
                btn.title = 'Duraklat';
            } else {
                icon.setAttribute('points', '5 3 9 3 9 21 5 21 5 3');
                btn.title = 'Oynat';
            }
        }
    }

    function cycleSpeed() {
        const speeds = [0.5, 1.0, 2.0];
        const currentIndex = speeds.indexOf(animationSpeed);
        const nextIndex = (currentIndex + 1) % speeds.length;
        animationSpeed = speeds[nextIndex];
        
        const btn = document.getElementById('btn-speed');
        if (btn) {
            btn.title = `Hız: ${animationSpeed}x`;
        }
        console.log(`[AnimationEngine] Hız ayarlandı: ${animationSpeed}x`);
    }

    function startAutoScroll() {
        if (autoScrollRaf) return;
        
        function scrollLoop() {
            if (!isPlaying) {
                autoScrollRaf = requestAnimationFrame(scrollLoop);
                return;
            }
            
            const currentY = window.scrollY;
            const maxY = document.documentElement.scrollHeight - window.innerHeight;
            const step = 2 * animationSpeed;
            
            if (currentY < maxY) {
                window.scrollTo(0, currentY + step);
                autoScrollRaf = requestAnimationFrame(scrollLoop);
            }
        }
        
        autoScrollRaf = requestAnimationFrame(scrollLoop);
    }

    function stopAutoScroll() {
        if (autoScrollRaf) {
            cancelAnimationFrame(autoScrollRaf);
            autoScrollRaf = null;
        }
    }

    function fadeIn(element, duration = 600) {
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease`;
        requestAnimationFrame(() => {
            element.style.opacity = '1';
        });
    }

    function fadeOut(element, duration = 600) {
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease`;
    }

    function getSpeed() {
        return animationSpeed;
    }

    function isPaused() {
        return !isPlaying;
    }

    return {
        init,
        togglePlayPause,
        cycleSpeed,
        startAutoScroll,
        stopAutoScroll,
        fadeIn,
        fadeOut,
        getSpeed,
        isPaused
    };
})();