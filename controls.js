const score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score =80) {
    console.log("Grade: B");
} else if (score =80) {
    console.log("Grade: C");
} else {
    console.log("FAILED");
}

// SWITCH STATEMENT 
let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the week!");
        break;
    case "Friday":
        console.log("End of the week!");
        break;
    case "Saturday":
    case "Sunday":
        console.log("Family day!");
        break;
    default:
        console.log("Weekdays!");
}

// FOR LOOP
for (let i = 0; i <= 5; i++) {
    console.log(`For loop count: ${i}`);
}

let count = 1;
while (count <= 3) {
    console.log("While loop count:", i);
    count++;
}

let num = 5;
do {
    console.log("DO... while loop runs once.");
    num++;
} while (num <5);

// BREAK
for (let i = 1; i <= 10; i++) {
    if (i === 5) break;
    console.log("Break Example");
}

// CONTINUE
for (let i = 1; i <= 5; i++) {
    if (i === 5) continue;
    console.log("Continue Example");
}

// ARRAY
const fruits = ["Apple", "Banana", "Cherry"];
for (const fruit of fruits) {
    console.log(`Fruit: ${fruits}`);
}
