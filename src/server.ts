import dotenv from 'dotenv';     // .env fileni o'qish uchun package

dotenv.config();
/* dotenv ning config methodi bor.
1. .env faylini topadi.  (biz ham fileni shunday nomlaganimiz yaxshi)
2. Fayl ichidagi ma'lumotlarni o'qiydi.
3. Ularni process.env object'iga joylashtiradi.
*/

// console.log("PORT:", process.env.PORT);

/*
process — Node.js tomonidan taqdim etiladigan GLOBAL object.
U hozir ishlayotgan Node.js process haqida ma'lumot va boshqaruv imkoniyatlarini beradi.
env — uning property'si.

process.env — environment variable'lar saqlanadigan object. 
 */


// console.log("Mongo:", process.env.MONGO_URL)


import mongoose from 'mongoose';
import app from "./app"

mongoose.connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log("MongoDB connected successfully");
        const PORT = process.env.PORT ?? 3003;
        app.listen(PORT, function () {
            console.log(`The server is running successfully on port ${PORT}`)
        })
    })
    .catch((err) => console.log("ERROR on connection MongoDB", err));