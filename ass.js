// 1 1. Foydalanuvchi kiritgan matn ichidagi harflar sonini aniqlang. Misol: 'salom' → 5

// let matn = prompt("matn kiriting");

// console.log(matn.length);

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 2 2. Matndagi oxirgi harfni chiqarib bering. Misol: 'hello' → o

// let matn = "salom dunyo";

// console.log(matn.slice(-1));

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 3 3. Matndagi birinchi harfni katta harfga o‘tkazing. Misol: 'salom' → Salom

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 4 4. Matn ichida nechta 'a' harfi borligini aniqlang. Misol: 'banana' → 3

// let matn = "gozal shaharlar arooooo";
// let sanoq = 0;

// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] === "o") {
//     sanoq++;
//   }
// }

// console.log(sanoq);

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 5 5. Matndagi barcha harflarni katta harfga o‘tkazing. Misol: 'salom' → SALOM

// let soz = "qwertyuiop";

// console.log(soz.toUpperCase());

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 6 6. Matndagi barcha harflarni kichik harfga o‘tkazing. Misol: 'HELLO' → hello

// let soz = "QWERTYUIIIIIIIIII";

// console.log(soz.toLowerCase());
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 7 7. Matnda 'js' so‘zi bor yoki yo‘qligini tekshiring. Misol: 'I love js' → true

// let matn = "salom oquvchilar qaleslar";

// console.log(matn.includes("salom"));

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 8 8. Matndan faqat birinchi 5 ta belgini chiqarib bering. Misol: 'javascript' → javas

// let matn = prompt("matn kirit uka");

// console.log(matn.slice(0, 5));

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 9 9. Matndan oxirgi 3 ta belgini chiqarib bering. Misol: 'javascript' → ipt

// let matn = prompt("matn kirit uka");

// console.log(matn.slice(-3));
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 10 10. Matndagi bo‘sh joylar sonini aniqlang. Misol: 'hello world js' → 2
// var bash = "salom alik qiloib turaveraylik eeee";

// let boshjoy = bash.split(" ").length - 1;
// console.log(boshjoy);

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 11 11. Matndagi unli harflar sonini aniqlang (a, e, i, o, u). Misol: 'hello' → 2

// let matn = "gozal shaharlar arooooo";
// let sanoq = 0;

// let unli = "oaeiu";

// for (let i = 0; i < matn.length; i++) {
//   if (unli.includes(matn[i])) {
//     sanoq++;
//   }
// }

// console.log(sanoq);
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 12 12. Matndagi undosh harflar sonini aniqlang. Misol: 'hello' → 3

// let matn = "gozal shaharlar arooooo";
// let sanoq = 0;

// let unli = "oaeiu` `";

// for (let i = 0; i < matn.length; i++) {
//   if (!unli.includes(matn[i])) {
//     sanoq++;
//   }
// }

// console.log(sanoq);
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 13 13. Matnni teskarisiga o‘girib chiqaring. Misol: 'hello' → olleh

// let matn = "salom hayot";
// let teskari = "";

// for (let i = matn.length - 1; i >= 0; i--) {
//   teskari += matn[i];
// }

// console.log(teskari);
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 14 14. Matn palindrom ekanligini tekshiring. Misol: 'level' → true

// let matn = prompt("palindrom soz kiriting");
// let teskari = "";

// for (let i = matn.length - 1; i >= 0; i--) {
//   teskari += matn[i];
// }

// if (matn === teskari) {
//   console.log("palindrom");
// } else {
//   console.log("palindrom emas");
// }

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 15 15. Matndagi barcha 'a' harflarini '@' ga almashtiring. Misol: 'banana' → b@n@n@

// let matn = "salom dunyo";

// let yangi = matn.replace("a", "@");
// console.log(yangi);

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 16 16. Matnda 'javascript' so‘zi nechta ekanligini aniqlang. Misol: 'javascript is good javascript' → 2

var bash = "salom alik qiloib turaveraylik eeee alik";

let boshjoy = bash.split("alik").length - 1;
console.log(boshjoy);
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 17 17. Matndan faqat harflarni qoldirib, raqamlarni olib tashlang. Misol: 'js123code' → jscode

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 18 18. Matndagi eng uzun so‘zni toping. Misol: 'I love javascript programming' → programming

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 19 19. Matndagi har bir harfni orasiga '-' qo‘shib chiqaring. Misol: 'hello' → h-e-l-l-o

//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-==-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
// 20 20. Matndagi har bir harfni tekshirib, agar unli bo‘lsa '*' bilan almashtiring. Misol: 'hello' → h*ll*
