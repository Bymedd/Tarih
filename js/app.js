/* ========================================
   App.js – Ana Uygulama Giriş Noktası
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    console.log('[App] Türklerin Tarihi projesi başlatılıyor...');

    const loader = document.getElementById('loader');
    const loaderProgress = document.getElementById('loader-progress');

    let loadProgress = 0;
    const loadInterval = setInterval(() => {
        loadProgress += 10;
        loaderProgress.style.width = `${loadProgress}%`;
        if (loadProgress >= 100) {
            clearInterval(loadInterval);
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    initApp();
                }, 600);
            }, 400);
        }
    }, 100);

    function initApp() {
        console.log('[App] Tüm modüller başlatılıyor...');

        window.MapEngine.init();
        window.ScrollEngine.init();
        window.SceneManager.init();
        window.Timeline.init();
        window.AnimationEngine.init();
        window.Interactions.init();

        console.log('[App] Proje başarıyla yüklendi. Scroll ile yolculuğa başlayabilirsiniz.');

        window.addEventListener('resize', () => {
            window.ScrollEngine.onResize();
        });
    }
});

window.addEventListener('error', (e) => {
    console.error('[App] Hata:', e.message, e.filename, e.lineno);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('[App] Promise hatası:', e.reason);
});