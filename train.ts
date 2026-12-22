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

function reverseSentence(sentence: string) {
    return sentence
        .split(" ")
        .map(word => word.split("").reverse().join(""))    // bu qatror manosi: Array ichidagi har bir word elementiga quyidagi amallarni bajar va natijalarni yangi Array'ga joylashtir.
        // yuqorida: "word" bu arrow functionni parametri.
        .join(" ");
}

const result = reverseSentence("Muhammadziyo Mirvafo")
console.log("result:", result);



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