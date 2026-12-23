import dotenv from 'dotenv';     // .env fileni o'qish uchun package

dotenv.config();
/* dotenv ning config methodi bor.
1. .env faylini topadi.
2. Fayl ichidagi ma'lumotlarni o'qiydi.
3. Ularni process.env object'iga joylashtiradi.
*/

console.log("PORT:", process.env.PORT);

/*
process — Node.js tomonidan taqdim etiladigan GLOBAL object.
U hozir ishlayotgan Node.js process haqida ma'lumot va boshqaruv imkoniyatlarini beradi.
env — uning property'si.

process.env — environment variable'lar saqlanadigan object. 
 */

console.log("Mongo:", process.env.MONGO_URL)
