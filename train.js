console.log("[7] - MITASK K >>>\n");

// Masalani izohi:
// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1;

// ====== Masalani yechimi ========

function countVowels(a) {
    // unli harflarni bitta stringda saqlab berilgan string bilan solishtiramiz
    const vowels = "aeiou";
    let count = 0;   // for counting

    for (let i = 0; i < a.length; i++) {
        if (vowels.includes(a[i])) {
            count++;
        }
    }

    return count;
}

const result1 = countVowels("string");
console.log('result of ("string") is >> ', result1);

const result2 = countVowels("hello");
console.log('result of ("hello") is >> ', result2);

const result3 = countVowels("mitgroup");
console.log('result of ("mit group") is >> ', result3);




// console.log("[6] - MITASK F >>>\n");

// Masalani izohi:
// Yagona string argumentga ega findDoublers nomli function tuzing.
// Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa true yokida false natija qaytarsin.
// MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!

// ======= masalani yechimi =========

// boshida oddiy jaydaricha ichma-ich looplar bilan ishladim
// function findDoublers(a) {
//     for (let i = 0; i < a.length; i++) {
//         for (let j = i + 1; j < a.length; j++) {
//             // har bir harfni o'zidan keyingi barcha harflar bilan solishtiradi
//             if (a[i] === a[j]) {
//                 return true;
//             }
//         }
//     }
//     return false;
// }

// bu yerda indexOf va lastIndexOf metodlaridan foydalandim

// function findDoublers(a) {
//     for (let i = 0; i < a.length; i++) {
//         // osha harf stringda yana uchrasa
//         if (a.indexOf(a[i]) !== a.lastIndexOf(a[i])) {
//             return true;
//         }
//     }

//     // hech qaysi harf takrorlanmasa
//     return false;
// }

// const result1 = findDoublers("hello");
// console.log('result of ("hello") is >> ', result1);

// const result2 = findDoublers("salom");
// console.log('result of ("salom") is >> ', result2);

// const result3 = findDoublers("mitgroup");
// console.log('result of ("mitgroup") is >> ', result3);



// console.log("[5] - MITASK E >>>\n");

// // Masalani izohi:
// // Shunday function tuzing, u bitta string argumentni qabul qilib o'sha stringni teskari qilib return qilsin.
// // MASALAN: getReverse("hello") return qilsin "olleh"

// // ====== Masalani yechimi ========

// function getReverse(a) {
//     // reverse() faqat array bilan ishlaydi
//     // shunga stringni arrayga aylantiramiz va ondan keyin qaytadan stringga birlashtiramiz
//     const reversed = a.split("").reverse().join("");

//     return reversed;
// }

// const result1 = getReverse("hello");
// console.log('result of ("hello") is >> ', result1);

// const result3 = getReverse("MIT group");
// console.log('result of ("MIT group") is >> ', result3);

// const result4 = getReverse("12345");
// console.log('result of ("12345") is >> ', result4);