/* ========================================
   Map Engine – Harita ve Animasyon Modülü
   ======================================== */

const MapEngine = (() => {
    const svg = document.getElementById('intro-map');
    const animationLayer = document.getElementById('map-animation-layer');
    const regionCentralAsia = document.getElementById('region-central-asia');
    const continentAsia = document.getElementById('continent-asia');
    
    let migrationPaths = [];
    let cityMarkers = [];
    let borders = [];
    let animationFrameId = null;

    const MAP_WIDTH = 1200;
    const MAP_HEIGHT = 800;

    function init() {
        createCityMarkers();
        createMigrationPaths();
        createBorders();
    }

    function createCityMarkers() {
        const cities = window.AppData?.cities || [];
        cities.forEach(city => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', city.x);
            circle.setAttribute('cy', city.y);
            circle.setAttribute('r', 4);
            circle.setAttribute('class', 'city-marker');
            circle.setAttribute('data-name', city.name);
            circle.setAttribute('data-period', city.period);
            animationLayer.appendChild(circle);
            cityMarkers.push(circle);
            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', city.x + 8);
            label.setAttribute('y', city.y - 4);
            label.setAttribute('class', 'city-label');
            label.setAttribute('data-name', city.name);
            label.textContent = city.name;
            animationLayer.appendChild(label);
        });
    }

    function showCity(name) {
        const marker = cityMarkers.find(m => m.getAttribute('data-name') === name);
        const label = animationLayer.querySelector(`.city-label[data-name="${name}"]`);
        if (marker) {
            marker.setAttribute('r', 6);
            marker.setAttribute('fill', '#c9a227');
        }
        if (label) label.classList.add('visible');
    }

    function hideAllCities() {
        cityMarkers.forEach(m => {
            m.setAttribute('r', 4);
            m.setAttribute('fill', '#c9a227');
        });
        animationLayer.querySelectorAll('.city-label').forEach(l => l.classList.remove('visible'));
    }

    function createMigrationPaths() {
        const hunRoute = [
            { x: 550, y: 440 },
            { x: 600, y: 450 },
            { x: 650, y: 480 },
            { x: 700, y: 520 },
            { x: 750, y: 550 }
        ];
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        let d = `M ${hunRoute[0].x} ${hunRoute[0].y}`;
        for (let i = 1; i < hunRoute.length; i++) {
            d += ` L ${hunRoute[i].x} ${hunRoute[i].y}`;
        }
        path.setAttribute('d', d);
        path.setAttribute('class', 'migration-path animate');
        path.setAttribute('id', 'hun-migration-path');
        animationLayer.appendChild(path);
        migrationPaths.push(path);
    }

    function showMigrationPath(pathId) {
        const path = document.getElementById(pathId);
        if (path) path.classList.add('animate');
    }

    function hideMigrationPaths() {
        migrationPaths.forEach(p => p.classList.remove('animate'));
    }

    function createBorders() {
        const bordersData = [
            { id: 'border-1', d: 'M 400,450 Q 500,400 600,420 Q 700,450 650,550' },
            { id: 'border-2', d: 'M 650,550 Q 550,580 450,560 Q 400,520 400,450' }
        ];
        bordersData.forEach(border => {
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('id', border.id);
            path.setAttribute('d', border.d);
            path.setAttribute('class', 'map-border');
            animationLayer.appendChild(path);
            borders.push(path);
        });
    }

    function showBorder(borderId) {
        const border = document.getElementById(borderId);
        if (border) border.classList.add('visible');
    }

    function hideAllBorders() {
        borders.forEach(b => b.classList.remove('visible'));
    }

    function highlightRegion(regionId) {
        hideAllBorders();
        hideMigrationPaths();
        if (regionId === 'central-asia' && regionCentralAsia) {
            regionCentralAsia.classList.add('map-region-highlight');
        }
    }

    function clearHighlights() {
        if (regionCentralAsia) {
            regionCentralAsia.classList.remove('map-region-highlight');
        }
        hideAllBorders();
        hideMigrationPaths();
        hideAllCities();
    }

    function zoomTo(x, y, scale = 1.5, duration = 1000) {
        const startScale = 1;
        const endScale = scale;
        const startTime = performance.now();
        function animate(time) {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentScale = startScale + (endScale - startScale) * easeProgress;
            const viewBoxX = x - (MAP_WIDTH / 2) / currentScale;
            const viewBoxY = y - (MAP_HEIGHT / 2) / currentScale;
            const viewBoxW = MAP_WIDTH / currentScale;
            const viewBoxH = MAP_HEIGHT / currentScale;
            svg.setAttribute('viewBox', `${viewBoxX} ${viewBoxY} ${viewBoxW} ${viewBoxH}`);
            if (progress < 1) {
                animationFrameId = requestAnimationFrame(animate);
            }
        }
        animationFrameId = requestAnimationFrame(animate);
    }

    function resetView() {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        svg.setAttribute('viewBox', `0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`);
    }

    function setMapOpacity(opacity) {
        const mapLayer = document.getElementById('map-eurasia');
        if (mapLayer) mapLayer.style.opacity = opacity;
    }

    return {
        init,
        highlightRegion,
        clearHighlights,
        showCity,
        hideAllCities,
        showMigrationPath,
        hideMigrationPaths,
        showBorder,
        hideAllBorders,
        zoomTo,
        resetView,
        setMapOpacity
    };
})();