console.log("[5] - MITASK E >>>\n");

// Masalani izohi:
// Shunday function tuzing, u bitta string argumentni qabul qilib o'sha stringni teskari qilib return qilsin.
// MASALAN: getReverse("hello") return qilsin "olleh"

// ====== Masalani yechimi ========

function getReverse(a) {
    // reverse() faqat array bilan ishlaydi
    // shunga stringni arrayga aylantiramiz va ondan keyin qaytadan stringga birlashtiramiz
    const reversed = a.split("").reverse().join("");

    return reversed;
}

const result1 = getReverse("hello");
console.log('result of ("hello") is >> ', result1);

const result3 = getReverse("MIT group");
console.log('result of ("MIT group") is >> ', result3);

const result4 = getReverse("12345");
console.log('result of ("12345") is >> ', result4);