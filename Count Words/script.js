// Write a function that counts the number of words in a sentence.
function countWords(sentence) {// Function definition that takes a sentence as an argument
    // Split the sentence by spaces and filter out any empty strings
    const words = sentence.trim().split(/\s+/).filter(word => word.length > 0); // Use regex to split by any amount of whitespace and filter out empty strings
    return words.length; // Return the number of words
}// Example usage
console.log(countWords("Hello, how are you today?")); // Output: 6
// Example usage
// Another way to count words using regex
function countWordsRegex(sentence) {// Function definition that takes a sentence as an argument
    const words = sentence.match(/\b\w+\b/g); // Match words using regex, which considers word boundaries
    return words ? words.length : 0; // Return 0 if no words are found
}// Example usage
// Example usage
console.log(countWordsRegex("Hello, how are you today?")); // Output: 6
console.log(countWordsRegex("Hello, how are you today?")); // Output: 6