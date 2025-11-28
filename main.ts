// Program to calculate correct change in Canadian coins

// Input: total change in cents
const totalCents: number = 163; // You can change this value

// Calculate coins using integer division and modulus
const toonies: number = Math.floor(totalCents / 200);
let remaining: number = totalCents % 200;

const loonies: number = Math.floor(remaining / 100);
remaining = remaining % 100;

const quarters: number = Math.floor(remaining / 25);
remaining = remaining % 25;

const dimes: number = Math.floor(remaining / 10);
remaining = remaining % 10;

const nickels: number = Math.floor(remaining / 5);
remaining = remaining % 5;

// Remaining cents are pennies
const pennies: number = remaining;

// Display result
console.log(`Your change is: ${toonies} toonies, ${loonies} dollar, ${quarters} quarters, ${dimes} dimes, ${nickels} nickels and ${pennies} cents.`);