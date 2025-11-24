import swe from 'swisseph'; 

// --- ВХОДНЫЕ ДАННЫЕ ---
const year = 1998;
const month = 3;
const day = 2;
const hour = 14;
const minute = 9;
const second = 0;
const tzOffset = 2.0; // Например, для Киева
const latitude = 50.4501; // Широта Киева
const longitude = 30.5234; // Долгота Киева

// Функция для получения имени Раси (Знака)
function getRasiName(rasiNum: number) {
    const rasiNames = [
        "Овен (Меша)", "Телец (Вришабха)", "Близнецы (Митхуна)", 
        "Рак (Карка)", "Лев (Симха)", "Дева (Канья)", 
        "Весы (Тула)", "Скорпион (Вришчика)", "Стрелец (Дхану)", 
        "Козерог (Макара)", "Водолей (Кумбха)", "Рыбы (Мина)"
    ];
    // swisseph возвращает 1-12
    return rasiNames[rasiNum - 1] || 'Неизвестно';
}

function calculateVedicAscendant() {
    try {
        // 1. Установите Аянамшу (Lahiri Ayanamsa)
        swe.swe_set_sid_mode(swe.SE_SIDM_LAHIRI, 0, 0);

        // 2. Преобразование местного времени в UT Julian Day
        // ПРИМЕЧАНИЕ: Функции преобразования могут отличаться в вашей Node.js обертке!
        // Здесь используется условная логика:
        const ut_hour = hour - tzOffset;
        const jd_ut = swe.swe_julday(year, month, day, ut_hour + minute/60 + second/3600, swe.SE_GREG_CAL);
        
        // 3. Расчет домов и углов (Ascendant)
        const geolat = latitude;
        const geolon = longitude;
        const hsys = 'W'; // 'A' для Equal House (для Jyotish часто совпадает с Rasi)
        const flag = swe.SEFLG_SIDEREAL;

        // swe_houses_ex возвращает массив [cusps, ascmc]
        const r: any = swe.swe_houses_ex(jd_ut, flag, geolat, geolon, String(hsys.charCodeAt(0)));
        
        // Асцендент (Lagna) - это первый элемент в массиве ascmc (индекс 0)
        const ascendantLongitude = r.house[0]; 

        // 4. Определение Раси (Знака)
        const ascendantRasiIndex = Math.floor(ascendantLongitude / 30) + 1; // 1-12
        const rasiName = getRasiName(ascendantRasiIndex);
        
        // 5. Вывод результата
        console.log(`--- Данные рождения ---`);
        console.log(`Дата/Время (UT+${tzOffset}): ${year}-${month}-${day} ${hour}:${minute}:${second}`);
        console.log(`Координаты: Широта ${latitude}, Долгота ${longitude}`);
        console.log(`Юлианская Дата (UT): ${jd_ut.toFixed(6)}`);
        console.log(`Аянамша: Lahiri`);
        
        console.log(`\n--- Результат ---`);
        console.log(`**Сидерический Асцендент (Лагна):** ${ascendantLongitude.toFixed(4)}°`);
        console.log(`**Раси (Знак) Асцендента:** ${rasiName}`);
        
        // Закрытие библиотеки (хорошая практика)
        swe.swe_close();

    } catch (error) {
        console.error("Ошибка при расчете Асцендента:", error);
    }
}

calculateVedicAscendant();