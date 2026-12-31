let name = prompt("Adınız nədir?");
alert("Salam, " + name + "!");

let num1 = Number(prompt("Zəhmət olmasa birinci ədədi daxil edin:"));
let num2 = Number(prompt("Zəhmət olmasa ikinci ədədi daxil edin:"));
alert("Cəmi: " + (num1 + num2));
alert("Fərqi: " + (num1 - num2));
alert("Hasili: " + (num1 * num2));
alert("Qisməti: " + (num1 / num2));

let birthYear = Number(prompt("Neçənci ildə anadan olmusunuz?"));
let currentYear = 2026;
let age = currentYear - birthYear;
alert("Sizin yaşınız: " + age);

let a = Number(prompt("Zəhmət olmasa birinci ədədi daxil edin:"));
let b = Number(prompt("Zəhmət olmasa ikinci ədədi daxil edin:"));
alert("Qalıq: " + (a % b));

let price = Number(prompt("Məhsulun qiyməti neçədir?"));
let count = Number(prompt("Neçə ədəd almaq istəyirsiniz?"));
let total = price * count;

let answer = confirm("Ümumi məbləğ:" + total + "Alış-verişi təsdiqləyirsiniz?");

if (answer) {
    alert("Sifariş qəbul edildi!")
}
else {
    alert("Sifariş ləğv edildi!")
}