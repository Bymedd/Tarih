/* ========================================
   Interactions – Kullanıcı Etkileşimleri
   ======================================== */

const Interactions = (() => {
    let mapLegend = null;
    let legendVisible = false;

    function init() {
        setupMapButtons();
        setupTimelineInteractions();
        setupControlButtons();
        setupMapLegend();
    }

    function setupMapButtons() {
        const buttons = document.querySelectorAll('.map-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const btnId = e.target.id;
                
                switch (btnId) {
                    case 'btn-zoom-central-asia':
                        if (window.MapEngine) {
                            window.MapEngine.zoomTo(520, 500, 1.6, 1200);
                        }
                        break;
                    case 'btn-show-prehistoric':
                        if (window.MapEngine) {
                            window.MapEngine.clearHighlights();
                            window.MapEngine.showCity('Samarkand');
                            window.MapEngine.showCity('Bukhara');
                        }
                        break;
                    case 'btn-show-early-states':
                        if (window.MapEngine) {
                            window.MapEngine.clearHighlights();
                            window.MapEngine.showCity('Kaşgar');
                            window.MapEngine.showCity('Ordu Balık');
                        }
                        break;
                    case 'btn-show-hun-migration':
                        if (window.MapEngine) {
                            window.MapEngine.clearHighlights();
                            window.MapEngine.showMigrationPath('hun-migration-path');
                        }
                        break;
                }
            });
        });
    }

    function setupTimelineInteractions() {
        const items = document.querySelectorAll('.timeline-item');
        items.forEach(item => {
            item.addEventListener('click', (e) => {
                const sceneId = e.currentTarget.getAttribute('data-scene');
                const scene = document.getElementById(`scene-${sceneId}`);
                
                if (scene) {
                    const scrollStart = parseInt(scene.getAttribute('data-scroll-start') || '0', 10) * 10;
                    window.scrollTo({ top: scrollStart, behavior: 'smooth' });
                }
            });
        });
    }

    function setupControlButtons() {
        const btnMapInfo = document.getElementById('btn-map-info');
        if (btnMapInfo) {
            btnMapInfo.addEventListener('click', toggleMapLegend);
        }
    }

    function setupMapLegend() {
        mapLegend = document.createElement('div');
        mapLegend.className = 'map-legend';
        mapLegend.innerHTML = `
            <h3>Harita Lejantı</h3>
            <div class="legend-item">
                <div class="legend-dot city"></div>
                <span>Tarihî Şehirler</span>
            </div>
            <div class="legend-item">
                <div class="legend-dot border"></div>
                <span>Devlet Sınırları</span>
            </div>
            <div class="legend-item">
                <div class="legend-dot migration"></div>
                <span>Göç Rotaları</span>
            </div>
            <div class="legend-item" style="margin-top: 1rem; font-size: 0.8rem; color: #8a6d3b; border-top: 1px solid var(--color-border); padding-top: 0.5rem;">
                Kaynak: Türk Tarih Kurumu, Kültür Portalı, akademik çalışmalar
            </div>
        `;
        document.body.appendChild(mapLegend);
    }

    function toggleMapLegend() {
        legendVisible = !legendVisible;
        if (legendVisible) {
            mapLegend.classList.add('visible');
        } else {
            mapLegend.classList.remove('visible');
        }
    }

    function showInfo(message, type = 'info') {
        console.log(`[Interactions] ${type}: ${message}`);
    }

    return {
        init,
        toggleMapLegend,
        showInfo
    };
})();