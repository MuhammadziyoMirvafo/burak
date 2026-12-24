import express from "express";
import path from "path";
// "path" fayl va papkalar manzilini yaratish va boshqarish uchun ishlatiladi.

// 1-ENTRANCE
const app = express();
console.log("__dirname: ", __dirname)
// __dirname — hozir ishlayotgan TS fayli joylashgan papkaning to‘liq (absolute) manzili. terminalga qara.

app.use(express.static(path.join(__dirname, "public")));
/*
path.join() operatsion tizimga mos ravishda manzilni birlashtiradi.
Windows va Linux'da fayl manzillari turlicha yozilishi mumkin.
 path.join() shu farqni hisobga oladi.

!!! Statik fayllar deganda:
- CSS
- JavaScript
- Rasmlar
- Iconlar
- Fontlar
*/
app.use(express.urlencoded({ extended: true }))
// Bu middleware HTML formadan kelgan ma'lumotlarni o'qish uchun ishlatiladi.
// express.urlencoded() uni JavaScript object'ga aylantiradi.
// ex: username: Adam / email: adam@gmail.com

app.use(express.json());
//Server JSON ma'lumotni JavaScript object'ga aylantiradi.
// ex:  {
//       "username": "Adam",
//       "age": 26
//      }


// 2- SESSIONS

// 3- VIEW
app.set('views', path.join(__dirname, 'views'))
app.set("view engine", "ejs")

// 4- ROUTERS


export default app;