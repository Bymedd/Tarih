/* ========================================
   Data Loader – Veri Yükleme Modülü
   ======================================== */

const DataLoader = (() => {
    const cache = {};

    async function loadJSON(path) {
        if (cache[path]) return cache[path];
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`HTTP ${response.status}: ${path}`);
            const data = await response.json();
            cache[path] = data;
            return data;
        } catch (err) {
            console.warn(`[DataLoader] Veri yüklenemedi: ${path}`, err);
            return null;
        }
    }

    async function loadText(path) {
        if (cache[path]) return cache[path];
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`HTTP ${response.status}: ${path}`);
            const text = await response.text();
            cache[path] = text;
            return text;
        } catch (err) {
            console.warn(`[DataLoader] Metin yüklenemedi: ${path}`, err);
            return null;
        }
    }

    function get(path) {
        return cache[path] || null;
    }

    function clear() {
        Object.keys(cache).forEach(key => delete cache[key]);
    }

    return { loadJSON, loadText, get, clear };
})();

window.AppData = {
    periods: [
        {
            id: 1,
            name: "Coğrafyanın Hikayesi",
            start: "10000 BCE",
            end: "3000 BCE",
            description: "Orta Asya'nın coğrafyası ve erken yaşam"
        },
        {
            id: 2,
            name: "Tarih Öncesi Topluluklar",
            start: "3000 BCE",
            end: "200 BCE",
            description: "Arkeolojik kültürler ve erken yerleşimler"
        },
        {
            id: 3,
            name: "İlk Siyasi Oluşumlar",
            start: "200 BCE",
            end: "100 CE",
            description: "Erken Türk siyasi teşkilâtları"
        },
        {
            id: 4,
            name: "Hunlar",
            start: "100 CE",
            end: "400 CE",
            description: "Büyük göçler ve İmparatorluk"
        }
    ],
    scenes: [
        {
            id: 1,
            periodId: 1,
            title: "Bölüm 1 – Coğrafyanın Hikayesi",
            paragraphs: [
                "Orta Asya, geniş bozkırlar, yüksek dağlar ve uçsuz bucaksız vadilerin evidir.",
                "Bu coğrafya, binlerce yıl boyunca insan topluluklarının hayvancılık, tarım ve ticaret etrafında geliştiği bir topraktır.",
                "Dağlar mevkii koruma sağlamış, nehirler yaşam kaynağı olurken, bozkırlar sürü hayvancılığı ve göç için geniş alanlar sunmuştur."
            ],
            scrollStart: 0,
            scrollEnd: 100,
            mapAction: "highlight-central-asia"
        },
        {
            id: 2,
            periodId: 2,
            title: "Bölüm 2 – Tarih Öncesi ve Erken Topluluklar",
            paragraphs: [
                "Tarih öncesi dönemde Orta Asya'da farklı arkeolojik kültürler yaşardı.",
                "Bu topluluklar, tarım ve hayvancılık etrafında organize olmaya başlamışlardı.",
                "Not: Bu kültürlerin doğrudan Türk kimliğiyle ilişkisi kesin tarihî kanıtla desteklenmemektedir. (Tartışmalı görüş)"
            ],
            scrollStart: 100,
            scrollEnd: 200,
            mapAction: "show-prehistoric"
        },
        {
            id: 3,
            periodId: 3,
            title: "Bölüm 3 – İlk Türk Siyasi Oluşumları",
            paragraphs: [
                "Tarihî kaynakların desteklediği erken dönem Türk toplulukları ve siyasi oluşumları burada anlatılmaktadır.",
                "Bu dönemde Türk toplulukları, Orta Asya'nın farklı coğrafyasında siyasi teşebbüler geliştirmeye başlamışlardır."
            ],
            scrollStart: 200,
            scrollEnd: 300,
            mapAction: "show-early-states"
        },
        {
            id: 4,
            periodId: 4,
            title: "Bölüm 4 – Hunlar",
            paragraphs: [
                "Hunlar, tarihî kayıtlara geçen ilk büyük Türk göçleri arasında yer alır.",
                "Orta Asya'dan Avrasya'ya uzanan geniş bir coğrafyada hüküm sürmüşler, tarihi yönlendirici savaşlar etmişlerdir.",
                "Göç hareketleri harita üzerinde animasyonla gösterilmektedir."
            ],
            scrollStart: 300,
            scrollEnd: 400,
            mapAction: "show-hun-migration"
        }
    ],
    cities: [
        { name: "Samarkand", x: 520, y: 480, period: 1 },
        { name: "Bukhara", x: 500, y: 500, period: 1 },
        { name: "Kaşgar", x: 620, y: 440, period: 2 },
        { name: "Ordu Balık", x: 580, y: 430, period: 3 }
    ],
    sources: [
        { name: "Türk Tarih Kurumu", url: "https://ttk.gov.tr/" },
        { name: "Kültür Portalı", url: "https://www.kulturportali.gov.tr/" },
        { name: "Wikipedia (TR)", url: "https://tr.wikipedia.org/" },
        { name: "Wikipedia (EN)", url: "https://en.wikipedia.org/" }
    ]
};