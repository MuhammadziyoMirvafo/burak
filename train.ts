/*TASK L

So'zlarni ketma-ketligini buzmasdan har bir so'zni alohida teskarisiga o'girib beradigan function tuzing.

Masalan: reverseSentence("we like coding!") return "ew ekil !gnidoc"

SOLUTION:
*/

function reverseSentence(sentence: string) {
    return sentence
        .split(" ")
        .map(word => word.split("").reverse().join(""))
        .join(" ");
}

const result = reverseSentence("we like coding!")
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