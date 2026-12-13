// Write a function that counts the number of vowels in a given string. 
function countVowels(str) { //  Function definition that takes a string as an argument
    const vowels = 'aeiouAEIOU'; // String containing all vowels (both lowercase and uppercase)
    let count = 0; // Initialize count to 0
    for (let i = 0; i < str.length; i++) {// Loop through each character in the string
        if (vowels.includes(str[i])) { // Check if the character is a vowel
            count++; // Increment count if char is a vowel
        } // End of if statement
    } // End of for loop
    return count; // Return the total count of vowels
}// Example usage
console.log(countVowels("Hello World")); // Output: 3
// Example usage

// Easier method using for off loop.

function countVowels(str) { // Function definition that takes a string as an argument
  const vowels = "aeiouAEIOU"; // String containing all vowels (both lowercase and uppercase)
  let count = 0; // Initialize count to 0

  for (const char of str) {  // for...of loop
    if (vowels.includes(char)) { // Check if the character is a vowel
      count++; // Increment count if char is a vowel
    }
  }// End of for...of loop

  return count; // Return the total count of vowels
}// Example usage
// Example usage
console.log(countVowels("Hello World")); // Output: 3
console.log(countVowels("Hello")); // Output: 2