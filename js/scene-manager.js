/* ========================================
   Scene Manager – Sahne Yöneticisi
   ======================================== */

const SceneManager = (() => {
    const scenes = document.querySelectorAll('.scene');
    const sceneContents = document.querySelectorAll('.scene-content');

    function init() {
        updateActiveScene(0);
    }

    function updateActiveScene(index) {
        scenes.forEach((scene, i) => {
            if (i === index) {
                scene.classList.add('active');
            } else {
                scene.classList.remove('active');
            }
        });
    }

    function getSceneByPeriod(periodId) {
        return document.getElementById(`scene-${periodId}`);
    }

    function getActiveScene() {
        return document.querySelector('.scene.active');
    }

    function setSceneContent(sceneId, htmlContent) {
        const scene = document.getElementById(sceneId);
        if (scene) {
            const content = scene.querySelector('.scene-content');
            if (content) content.innerHTML = htmlContent;
        }
    }

    return {
        init,
        updateActiveScene,
        getSceneByPeriod,
        getActiveScene,
        setSceneContent
    };
})();