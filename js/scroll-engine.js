/* ========================================
   Scroll Engine – Scroll Kontrolü Modülü
   ======================================== */

const ScrollEngine = (() => {
    let currentScroll = 0;
    let maxScroll = 0;
    let isScrolling = false;
    let scrollDirection = 'down';
    let lastScrollY = 0;
    let rafId = null;

    const scenes = document.querySelectorAll('.scene');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const introScene = document.getElementById('scene-intro');
    const scenesContainer = document.getElementById('scenes');

    const SCROLL_SPEED = 1;
    const INTRO_HEIGHT = window.innerHeight;

    function init() {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        onResize();
        requestAnimationFrame(loop);
    }

    function onResize() {
        maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    }

    function onScroll(e) {
        currentScroll = window.scrollY;
        scrollDirection = currentScroll > lastScrollY ? 'down' : 'up';
        lastScrollY = currentScroll;
        isScrolling = true;
    }

    function loop() {
        updateScenes();
        updateTimeline();
        updateIntro();
        rafId = requestAnimationFrame(loop);
    }

    function updateIntro() {
        const scrollProgress = Math.min(currentScroll / INTRO_HEIGHT, 1);
        
        if (scrollProgress >= 1) {
            introScene.classList.remove('active');
            scenesContainer.style.display = 'block';
        } else {
            introScene.classList.add('active');
            scenesContainer.style.display = 'none';
        }

        const map = document.getElementById('intro-map');
        if (map) {
            const scale = 1 + scrollProgress * 0.3;
            map.style.transform = `scale(${scale})`;
        }
    }

    function updateScenes() {
        scenes.forEach(scene => {
            const start = parseInt(scene.getAttribute('data-scroll-start') || '0', 10);
            const end = parseInt(scene.getAttribute('data-scroll-end') || '100', 10);
            const period = parseInt(scene.getAttribute('data-period') || '0', 10);

            if (currentScroll >= start * 10 && currentScroll <= end * 10) {
                if (!scene.classList.contains('active')) {
                    scene.classList.add('active');
                    triggerSceneAnimations(scene, period);
                }
                updateSceneContent(scene);
            } else {
                if (scrollDirection === 'up' && currentScroll < start * 10) {
                    scene.classList.remove('active');
                }
            }
        });
    }

    function triggerSceneAnimations(scene, period) {
        const fadeIns = scene.querySelectorAll('.fade-in');
        fadeIns.forEach((el, index) => {
            const trigger = parseInt(el.getAttribute('data-scroll-trigger') || '0', 10);
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 200);
        });

        const marker = scene.querySelector('.scene-timeline-marker');
        if (marker) {
            setTimeout(() => marker.classList.add('visible'), 300);
        }

        if (window.MapEngine) {
            switch(scene.id) {
                case 'scene-1':
                    window.MapEngine.highlightRegion('central-asia');
                    break;
                case 'scene-2':
                    window.MapEngine.showPrehistoric();
                    break;
                case 'scene-3':
                    window.MapEngine.showEarlyStates();
                    break;
                case 'scene-4':
                    window.MapEngine.showHunMigration();
                    break;
            }
        }
    }

    function updateSceneContent(scene) {
        const textParagraphs = scene.querySelectorAll('.scene-text p');
        const scrollPos = currentScroll;
        const start = parseInt(scene.getAttribute('data-scroll-start') || '0', 10) * 10;
        const end = parseInt(scene.getAttribute('data-scroll-end') || '100', 10) * 10;
        
        textParagraphs.forEach((p, index) => {
            const trigger = parseInt(p.getAttribute('data-scroll-trigger') || '0', 10) * 10;
            if (scrollPos >= start + trigger && !p.classList.contains('visible')) {
                p.classList.add('visible');
            }
        });
    }

    function updateTimeline() {
        timelineItems.forEach(item => {
            const sceneId = item.getAttribute('data-scene');
            const scene = document.getElementById(`scene-${sceneId}`);
            
            if (scene && scene.classList.contains('active')) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    function scrollTo(position) {
        window.scrollTo({ top: position, behavior: 'smooth' });
    }

    function getProgress() {
        return maxScroll > 0 ? currentScroll / maxScroll : 0;
    }

    function getCurrentScroll() {
        return currentScroll;
    }

    function getDirection() {
        return scrollDirection;
    }

    return {
        init,
        getProgress,
        getCurrentScroll,
        getDirection,
        scrollTo,
        onResize
    };
})();