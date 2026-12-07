/* ========================================
   Timeline – Zaman Çizelgesi Modülü
   ======================================== */

const Timeline = (() => {
    const items = document.querySelectorAll('.timeline-item');
    const timelineNav = document.getElementById('timeline');

    function init() {
        items.forEach(item => {
            item.addEventListener('click', onItemClick);
        });
    }

    function onItemClick(e) {
        const sceneId = e.currentTarget.getAttribute('data-scene');
        const scrollStart = document.getElementById(`scene-${sceneId}`)?.getAttribute('data-scroll-start') || '0';
        const scrollPosition = parseInt(scrollStart, 10) * 10;
        
        items.forEach(i => i.classList.remove('active'));
        e.currentTarget.classList.add('active');

        window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
    }

    function setActive(sceneId) {
        items.forEach(item => {
            if (item.getAttribute('data-scene') === sceneId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    function show() {
        timelineNav.classList.remove('hidden');
    }

    function hide() {
        timelineNav.classList.add('hidden');
    }

    return {
        init,
        setActive,
        show,
        hide
    };
})();