// Write a function to calculate the factorial of a given number
function factorial(n) { // Step 1: Check if the number is negative
    if (n === 0) { // Step 2: Base case for recursion
        return 1; // Base case: factorial of 0 is 1
    }// Step 3: Recursive case
    return n * factorial(n - 1); // Recursive call to calculate factorial of n-1
}// Example usage
// Example usage
console.log(factorial(5)); // Output: 120   
console.log(factorial(0)); // Output: 1 
// --------------------------------
// This is the easier way to do it using a loop which i understood more easily
function factorialloop(n) { // Step 1: Check if the number is negative    
    // Step 1: Check if the number is negative
    // Factorial is not defined for negative numbers
    if (n < 0) {// Check if n is negative
        return "Factorial is not defined for negative numbers"; // Return a message indicating that factorial is not defined for negative numbers
    }// Step 2: Check if the number is 0

    // Step 2: Start with a result value of 1
    // This is because multiplying by 1 does not change the result
    let result = 1;// Initialize result to 1, as the factorial of 0 is 1 and it serves as the multiplicative identity
    //
    // Step 3: Loop from 1 up to n
    for (let i = 1; i <= n; i++) { // This loop will run from 1 to n, and in each iteration, it will multiply the current result by the loop variable i
        // Step 4: Multiply result by the current number
        // It will keep happening until we reach n best and easiest way to understand
        result = result * i; // This is the same as result *= i; which is a shorthand for multiplying result by i and storing it back in result
    }// Step 5: Return the final result

    // Step 5: Return the final result
    return result; // This will be the factorial of n after the loop has completed.
}// Example usage
// Example usage
console.log(factorialloop(5)); // Output: 120
console.log(factorialloop(8)); // Output: 40320
console.log(factorialloop(-3)); // Output: "Factorial is not defined for negative numbers"