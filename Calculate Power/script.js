// Write a function to calculate the power of a number.
function calculatePower(base, exponent) { // This function calculates the power of a number using Math.pow
    return Math.pow(base, exponent); // Using Math.pow to calculate power
}
console.log(calculatePower(2, 3)); // Output: 8

// Another way to do it using exponentiation operator.
function calculatePower2(base, exponent) { // Using exponentiation operator to calculate power
    return base ** exponent;   // Using exponentiation operator to calculate power
}
//  Test cases for the calculatePower2 function
console.log(calculatePower2(3, 4)); // Output: 81
console.log(calculatePower2(2, 3)); // Output: 8
