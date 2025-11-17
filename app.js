// function showUsers(name){
//     return `${name} is a active`
// }

// console.log(showUsers('Abdul'))
// console.log(showUsers('Leyla'))
// console.log(showUsers('Jale'))


// function enBoyuk (a, b, c){
//     let max = a

//     if (b > max) {
//         max = b
//     }
//     if (c > max) {
//         max = c
//     }
//     return `${max} en boyuk ededdir`
// }

// console.log(enBoyuk(1, 2, 3))
// console.log(enBoyuk(10, 20, 30))
// console.log(enBoyuk(100, 200, 300))



// function valuta ( dollar, rubl){
//     const mezenne =75;
//     const dollarRubl = dollar * rubl;
//     const cem = rubl + dollarRubl;

//     return ` butun depozitler wzre mebleg  ${cem} rubl`
// }

// console.log(valuta(20, 2000))



// function number (a, b){
//     let min =a 
//     if (b < min) {
//         min = b
//     }
//     return `${min} en kicik ededdir`

// }
// console.log(number(1, 2))
// console.log(number(10, 20))
// console.log(number(100, 200))


// function calc (n1, o, n2){
//     if (o == '+') {
//         return `${n1} + ${n2} = ${n1 + n2}`
//     } else if (o == '-') {
//         return `${n1} - ${n2} = ${n1 - n2}`
//     } else if (o == '*') {
//         return `${n1} * ${n2} = ${n1 * n2}`
//     } else if (o == '/') {
//         return `${n1} / ${n2} = ${n1 / n2}`
//     } else {
//         return 'yanlisdir'
//     }
// }

// console.log(calc(4, '+', 6))
// console.log(calc(50, '-', 20))
// console.log(calc(100, '*', 20))
// console.log(calc(500, '/', 10))


// let ay = prompt("ay adi daxil edin");

// switch (ay){
//     case "yanvar":
//     case "mart":
//     case "may":
//     case "iyul":
//     case "avqust":
//     case "oktyabr":
//     case "dekabr":
//         console.log (`${ay} ayi 31 gun var`)
//         break;
//     case "aprel":
//     case "iyun":
//     case "iyul":
//     case "sentyabr":
//     case "noyabr":
//         console.log (`${ay} ayi 30 gun var`)
//         break;
//     case "fevral":
//         console.log (`${ay} ayi 28 gun var`)
//         break;
//     default:
//         console.log (`duzgun ay adi daxil etmediniz`)
// }


// function reqemCemi(num) {
//     let str = String(num); 

//     let a = Number(str[0]); 
//     let b = Number(str[1]); 
//     let c = Number(str[2]);

//     return a + b + c;
// }

// console.log(reqemCemi(654)); 



// let metn = prompt("metn daxil edin");
// let herf = prompt("herf daxil edin");
// let say =  0;

// for (let i =0; i<metn.length; i++){
//     if (metn [i]===herf){
//         say++;
//     }
// }
// console.log(`${herf} herfi ${say} defe var`);


// function Palidrome(soz){
//     let length= soz.length;

//     for (let i =0; i <length/2; i++){
//         if (soz [i] !== soz[length-1-i]){
//             return false;
//         }
//     }
//     return true;
// }



// let word = prompt("soz daxil edin"); 

// if (Palidrome(word)){
//     console.log(`${word} palidromdur`);
// } else {
//     console.log(`${word} palidrom deyil`);
// }


// let word = prompt("soz daxil edin"); 

// if (Palidrome(word)){
//     console.log(`${word} palidromdur`);
// } else {
//     console.log(`${word} palidrom deyil`);
// }


// let word = prompt("soz daxil edin"); 

// if (Palidrome(word)){
//     console.log(`${word} palidromdur`);
// } else {
//     console.log(`${word} palidrom deyil`);
// }






