/*TASK N
Stringni palindrom ekanligini aniqlab true yoki false qaytarsin.
Masalan: palindromCheck("dad") return true

SOLUTION:
 */

function palindromCheck(word: string): boolean {
    const reversed = word.split("").reverse().join("");
    // console.log(reversed);

    return word === reversed;
};

const result1 = palindromCheck("bob");
console.log("result1:", result1);

const result2 = palindromCheck("bobom");
console.log("result2:", result2);


// OPTION - 2
// for...of — useful for custom logic

// function reverseString(word: string) {
//     let reversed = "";

//     for (const char of word) {
//         reversed = char + reversed;
//     }

//     return reversed;
// }

// const result3 = palindromCheck("dady");
// console.log("result4:", result3);

// const result4 = palindromCheck("mom");
// console.log("result4:", result4);


/////////////////////////////////////////////////////////////////////////////////////

/* TASK M

Array ichidagi har bir raqam uchun raqamning o'zi va
uning kvadratidan tashkil topgan object hosil qilib qaytarsin.

Masalan: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, ...]

SOLUTION:
*/

// - Ichki return → bitta object qaytaradi.
// - Tashqi return → uchta objectdan tashkil topgan array qaytaradi.
// ST type: number > bitta raqam / number[] > raqamdan iborat array degani.

// OPTION - 1
// function getSquareNumbers(number: number[]) {
//     // console.log("number:", number)
//     return number.map(numb => {
//         // console.log("numb:", numb)
//         return {
//             Number: numb,
//             Square: numb * numb,
//         }
//     })
// };

// const result = getSquareNumbers([4, 5, 8])
// console.log("result:", result)

// OPTION -2
// Bu yerda () JavaScript'ga: "Bu {} function body emas, object ekan", deb bildiradi.
// Natijada object avtomatik qaytariladi.

// function getSquareNumbers(numbers: number[]) {
//     return numbers.map(numb => ({
//         Number: numb,
//         Square: numb * numb
//     }));
// }

// const result = getSquareNumbers([4, 5, 8])
// console.log("result:", result)


// // OPTION -3
// function getSquareNumbers(numbers: number[]) {
//     const result = [];
//     // bo‘sh array yaratyapsiz. keyinchalik hisoblangan objectlarni shu array ichiga yig‘amiz.

//     for (const numb of numbers) {
//         result.push({
//             Number: numb,
//             Square: numb * numb
//         });
//         // result.push({...}) ikkita ish bajaradi > Birinchisi — object yaratadi.
//         //                            > Ikkinchisi — push() orqali yaratilgan objectni result arrayiga qo‘shadi.
//     }

//     return result;    // Bu yerda function tayyor bo‘lgan arrayni qaytaradi.
// }


// const result = getSquareNumbers([4, 5, 8])
// console.log("result:", result)

//////////////////////////////////////////////////////////////////


/*TASK L

So'zlarni ketma-ketligini buzmasdan har bir so'zni alohida teskarisiga o'girib beradigan function tuzing.

Masalan: reverseSentence("we like coding!") return "ew ekil !gnidoc"

SOLUTION:
*/

/* Quyidagi kodni gapda yozaman:
reversesentence gegan function yaratildi. u bitta argument oladi (type :string ).
kelgan gap ustida {} ishidagi amallar bajariladi >
1. split > kelgan gapni so'zlarga ajrat / array qiladi.
2. map > ajragan so'zlar ustida ishla. map() Array ichidagi elementlarni bittadan Arrow Function'ga uzatadi.
map ichi> 3. arrov function > "word.split" - word parametrni ol va ahrflarga ajrat
4. reverse > teskari qil.
5. join > birlashtir. va map ni ichi tugadi,.
6. har bir so'z shunday amallardan o'tgandan keyin >
mapdan chiqadi va tashqaridagi join so'zlarni qayta gapga birlashtiradi.
return sentence uni qaytaradi.

- " " — bitta bo‘sh joy (space).
- "" — bo‘sh String, ya'ni hech qanday belgi yo‘q.
*/

// function reverseSentence(sentence: string) {
//     return sentence
//         .split(" ")
//         .map(word => word.split("").reverse().join(""))    // bu qatror manosi: Array ichidagi har bir word elementiga quyidagi amallarni bajar va natijalarni yangi Array'ga joylashtir.
//         // yuqorida: "word" bu arrow functionni parametri.
//         .join(" ");
// }

// const result = reverseSentence("Muhammadziyo Mirvafo")
// console.log("result:", result);



///////////// just practice


// const sentence = "we like coding!"

// const result = sentence.split(" ");
// console.log("result:", result);
// const reversedWords = [];

// for (const newResult of result) {
//     // console.log("newResult:", newResult)

//     let reversed = "";

//     for (let ilon = newResult.length - 1; ilon >= 0; ilon--) {
//         reversed += newResult[ilon];
//     }

//     reversedWords.push(reversed);
//     console.log("reversed:", reversed)

// }

// const joined = reversedWords.join(" ")
// console.log("joined:", joined)