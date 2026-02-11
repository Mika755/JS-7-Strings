//Opg. 1
var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
console.log(abc.length)

//Opg. 2
let hauiguiea = prompt("Skriv inn noe... eller ikke.");
if (hauiguiea.length > 0) {
    console.log("Du har skrevet noe!");
   
} else {
    console.log("Du har ikke skrevet noe!");
}

//Opg. 3
var hlw = "HELLO WORLD!"
console.log(hlw.indexOf("W"));

//Opg. 4
// charAT() returnerer det utvalgte elementet, mens at() returnerer elementer fra en array (en liste).

//Opg. 5
// Slice tar en del av en string og retunerer den delen av stringen som en egen string.
 
// Substring en nesten det samme som slice, men Substring tar values som er mindre en 0 og behandler dem som 0.
 
// Substr er nesten det samme som slice, men i substr er den andre parameteren lengden på stringen som blir retunert.

//Opg. 6
let text1 = "Apple, Banana, Kiwi"; 
var banana = text1.slice(6, 13)
console.log(banana.trim());

//Opg. 7

let text2 = "Apple, Banana, Kiwi"; 
var banana = text2.substring(6, 13)
console.log(banana.trim());

//Opg. 8
let text3 = "Apple, Banana, Kiwi"; 
var banana = text3.substr(6, 7)
console.log(banana.trim());

//Opg. 9
let text4 = "Hello World!"; 
console.log(text4.toUpperCase());

//Opg. 10
let text5 = "Hello World!"; 
console.log(text4.toLowerCase());

//Opg. 11
let text6 = '      Røyken Videregående Skole      ' 
var arr = text6.trim().split(" ");

console.log(arr);

//Opg. 12
let audi = prompt("");
let uh = audi.split("").reverse().join("");
if (audi == uh) {
    console.log("Denne teksten er et pallidrom");
   
} else {
    console.log("Denne teksten er ikke et pallidrom.");
}

//Opg. 13
let lihkugfyh = prompt("Skriv noe for å sortere bokstavene :D");
let pioulhl = lihkugfyh.split("").sort().join("");
console.log(pioulhl);

//Opg. 14
let sum = 0;
let sng = prompt("Skriv en setning");
let afa = prompt("Skriv en bokstav");

let ahduiw = sng.split("");

ahduiw.forEach(ipukgjyhft => {
    if(ipukgjyhft == afa){
        sum = sum + 1;
    }
});

console.log(sum);