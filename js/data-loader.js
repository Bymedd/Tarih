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
        { id: 1, name: "Coğrafyanın Hikayesi", start: "10000 BCE", end: "3000 BCE", description: "Orta Asya'nın coğrafyası ve erken yaşam", evidence: "Coğrafi ve arkeolojik bulgular" },
        { id: 2, name: "Tarih Öncesi Topluluklar", start: "3000 BCE", end: "200 BCE", description: "Arkeolojik kültürler ve erken yerleşimler", evidence: "Arkeolojik bulgu" },
        { id: 3, name: "İlk Türk Siyasi Oluşumları", start: "200 BCE", end: "100 CE", description: "Erken Türk siyasi teşkilâtları", evidence: "Akademik görüş" },
        { id: 4, name: "Hunlar", start: "100 CE", end: "400 CE", description: "Büyük göçler ve İmparatorluk", evidence: "Güçlü tarihî kanıt" },
        { id: 5, name: "Avrupa Hunları", start: "370 CE", end: "469 CE", description: "Avrupa'daki Hun varlığı ve etkileri", evidence: "Güçlü tarihî kanıt" },
        { id: 6, name: "Göktürkler", start: "552 CE", end: "744 CE", description: "Göktürk Kağanlığı'nın kuruluşu ve çöküşü", evidence: "Güçlü tarihî kanıt" },
        { id: 7, name: "İkinci Göktürk Kağanlığı", start: "682 CE", end: "744 CE", description: "Orhun Yazıtları dönemi", evidence: "Güçlü tarihî kanıt" },
        { id: 8, name: "Uygurlar", start: "744 CE", end: "840 CE", description: "Uygur Devleti ve kültür", evidence: "Güçlü tarihî kanıt" },
        { id: 9, name: "Kırgızlar ve Diğer Erken Dönem Toplulukları", start: "550 CE", end: "1200 CE", description: "Kırgız Kağanlığı ve diğer Türk oluşumları", evidence: "Akademik görüş" },
        { id: 10, name: "Karahanlılar", start: "840 CE", end: "1212 CE", description: "İslamiyet'i kabul eden ilk Türk devleti", evidence: "Güçlü tarihî kanıt" },
        { id: 11, name: "Gazneliler", start: "977 CE", end: "1186 CE", description: "Gazneli Sultanlığı ve Hindistan seferleri", evidence: "Güçlü tarihî kanıt" },
        { id: 12, name: "Büyük Selçuklu Devleti", start: "1037 CE", end: "1194 CE", description: "Selçuklu İmparatorluğu ve Manşert Zaferi", evidence: "Güçlü tarihî kanıt" },
        { id: 13, name: "Anadolu Selçuklu Devleti", start: "1077 CE", end: "1308 CE", description: "Anadolu'daki Türk devlet kuruluşu", evidence: "Güçlü tarihî kanıt" },
        { id: 14, name: "Harezmşahlar", start: "1077 CE", end: "1231 CE", description: "Harezmşah Devleti ve coğrafya", evidence: "Güçlü tarihî kanıt" },
        { id: 15, name: "Türk Beylikleri", start: "1080 CE", end: "1300 CE", description: "Anadolu Türk beylikleri", evidence: "Güçlü tarihî kanıt" },
        { id: 16, name: "Altın Orda ve Kıpçak Oluşumları", start: "1200 CE", end: "1500 CE", description: "Altın Orda Hanlığı ve Kıpçak steppi", evidence: "Güçlü tarihî kanıt" },
        { id: 17, name: "Timur ve Timurî Dönem", start: "1370 CE", end: "1507 CE", description: "Timur İmparatorluğu ve Timurlü Devranlar", evidence: "Güçlü tarihî kanıt" },
        { id: 18, name: "Babürlüler", start: "1526 CE", end: "1857 CE", description: "Hindistan'daki Mogol İmparatorluğu", evidence: "Güçlü tarihî kanıt" },
        { id: 19, name: "Osmanlı Devleti", start: "1299 CE", end: "1922 CE", description: "Osmanlı İmparatorluğu ve tarihi gelişim", evidence: "Güçlü tarihî kanıt" },
        { id: 20, name: "Kırım Hanlığı ve Diğer Türk Hanlıkları", start: "1441 CE", end: "1783 CE", description: "Kırım Hanlığı ve Kuzey Türk hanlıkları", evidence: "Güçlü tarihî kanıt" },
        { id: 21, name: "19. Yüzyıl Dönüşümleri", start: "1800 CE", end: "1900 CE", description: "Türk dünyasında modernleşme çabaları", evidence: "Güçlü tarihî kanıt" },
        { id: 22, name: "Türkistan ve Rus Hâkimiyeti", start: "1800 CE", end: "1991 CE", description: "Orta Asya'daki Rus kolonizasyonu", evidence: "Güçlü tarihî kanıt" },
        { id: 23, name: "Millî Mücadele", start: "1919 CE", end: "1923 CE", description: "Türkiye Millî Mücadele ve kurtuluş Savaşı", evidence: "Güçlü tarihî kanıt" },
        { id: 24, name: "Türkiye Cumhuriyeti Kuruluşu", start: "1923 CE", end: "1938 CE", description: "Cumhuriyet'in ilanı ve Atatürk dönemi", evidence: "Güçlü tarihî kanıt" },
        { id: 25, name: "Cumhuriyet Dönemi", start: "1938 CE", end: "2000 CE", description: "Çok partili yaşam ve modern Türkiye", evidence: "Güçlü tarihî kanıt" },
        { id: 26, name: "Günümüz Türk Dünyası", start: "2000 CE", end: "Devam Ediyor", description: "Bağımsız Türk devletleri ve Türk dünyası", evidence: "Güçlü tarihî kanıt" }
    ],
    scenes: [