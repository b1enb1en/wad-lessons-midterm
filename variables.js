// VARIABLES SYNTAX
// var = global variable.
var name1 = "Bien";
// let = same with var but it is only available inside the variable also called as local variable.
let name2 = "Aurea";
// const = immutable variable, which means it cannot be alter or hindi nababago.
const name3 = "Theorenz";

console.log(name1, name2, name3);

// TEMPLATE LITERALS
console.log(`Good morning, ${name1}`);

// DATA TYPES
// string
const str = "Hello"; //string
const isActive = true; //boolean
const nothing = null; //null or empty
const notAssigned = undefined; //undefined
let notAssigned1; //undefined
const age = 20; //int
const bigNumber = 151515n; //big integer

const n1 = 1; //tawag dito assignment of value. na kailangan ay mayroong "=" na sign.
const n2 = "1";

// LOOSE COERCION
const value1 = n1 == n2;  
console.log(value1);

// STRICT COERCION
const value2 = n1 === n2;  
console.log(value1);

const sum = 1 + 1;
const diff = 2 - 1;
const prod = 3 * 3;
const quo = 10 / 2;



