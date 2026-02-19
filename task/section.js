//section:operators
// EASY LEVEL

// 1. Write a program to add two numbers 7 and 5 and print the result.
let num1 = 7;
let num2 = 5;
console.log(num1 + num2);

// 2. If x = 10, use the += operator to increase it by 5. Print the new value. 
let x = 10;
x += 5;
console.log(x);

//3. Check whether 12 is greater than 8 using a comparison operator. 
let n = 12;
let y = 8;
console.log(n > y);

//4. If num = 15, find the remainder when divided by 4. 
let num = 15;
console.log(num % 4);

//5. Use the increment operator (++) on a variable count = 3 and print the result
let count = 3;
count++;
console.log(count);

// MEDIUM LEVEL

// 6. Take a = 20, b = 5. Perform and print results of: a + b, a - b, a * b, a / b, a % b
let a = 20;
let b = 5;
console.log(a + b, a - b, a * b, a / b, a % b);

//7. Write a program to check if two numbers are equal both by == and ===. Example: a = 5, b = '5'. 
let a1 = 5;
let b1 = '5';
console.log(a1 == b1, a1 === b1);

//8. A person can vote if age >= 18. Check with: age = 16 and age = 20. 
let age1 = 16;
let age2 = 20;

console.log(age1 >= 18 ? "Person with age 16 can vote" : "Person with age 16 cannot vote");
console.log(age2 >= 18 ? "Person with age 20 can vote" : "Person with age 20 cannot vote");

// 9. Suppose x = 8, y = 12. Write expressions and print results for: (x > 5 && y > 10), (x > 10 || y > 
//10), !(x > 5). 
let x2 = 8;
let y2 = 12;
console.log(x2 > 5 && y2 > 10);
console.log(x2 > 10 || y2 > 5);
console.log(!(x2 > 5));

// 10. Write a program using a ternary operator to check if a number is even or odd. 

let num3 = 7;
let result1 = (num3 % 2 === 0) ? "Even" : "Odd";
console.log("The number is " + result1);

// INTERMEDIATE LEVEL
//11. Take salary = 20000. Use assignment operators to: Add 5000 bonus, Deduct 2000 tax, Multiply 
//salary by 2 (double it). 
let salary = 20000;
salary += 5000;
salary -= 2000;
salary *= 2;
console.log(salary);

//12. Write a program to compare two numbers and print: 'First is greater' if first > second, 'Second is 
//greater' if second > first, 'Both are equal' otherwise.
let num4 = 10;
let num5 = 10;
if (num4 > num5) {
    console.log('First is greater');
} else if (num5 > num4) {
    console.log('Second is greater');
} else {
    console.log('Both are equal');
}

// 13. For marks = 75, use a ternary operator to print: 'Pass' if marks >= 40, 'Fail' otherwise. 
let marks = 75;
console.log(marks >= 40 ? 'Pass' : 'Fail');

// 14. Take base = 2, power = 5. Use the exponentiation operator (**) to calculate result. 
let base = 2;
let power = 5;
console.log(base ** power);

// 15. Write a small program where: If temperature > 30 and isRaining = false  print 'Go for a walk', 
//Else  print 'Stay inside'. 
let isRaining = false;
let temperature = 32;
console.log((temperature > 30 && !isRaining) ? "Go for a walk" : "Stay inside");

//section:functions
// EASY LEVEL

//1. Write a function greet() that prints 'Hello, welcome to JavaScript!'. 
function greet() {
    console.log('Hello, welcome to JavaScript!');
}
greet();

// 2. Write a function add(a, b) that returns the sum of two numbers.
function add(a = 10, b = 12) {
    console.log(a + b);
}
add();

// 3. Create a function square(num) that returns the square of a number. 
function square(num = 5) {
    return num * num;
}
console.log(square());

// 4. Write a function isEven(num) that checks if a number is even and returns true or false
function isEven(num = 3) {
    console.log(num % 2 === 0 ? 'The number is even' : 'The number is odd');
}
isEven();

//5. Write a function sayMyName(name) that prints 'Hello, [name]!'
function sayMyName(name = 'Tarannum Sultana') {
    console.log(`Hello, ${name}!`);
}
sayMyName();

// MEDIUM LEVEL

//6. Write a function findMax(a, b, c) that returns the largest of three numbers. 
function findMax(a, b, c) {
    return Math.max(a, b, c);
}
console.log("Max:", findMax(3, 4, 10));

//7. Write a function factorial(n) that calculates the factorial of a number.
function factorial(n = 3) {
    if (n < 0) return 'Not defined for negative numbers';
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log("Factorial:", factorial());

// 8. Create a function reverseString(str) that returns the reversed string
function reverseString(str = 'hello') {
    return str.split('').reverse().join('');
}
console.log("Reversed:", reverseString());

// 9. Write a function countVowels(str) that counts the number of vowels in a string
function countVowels(str = 'ayesha') {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;
    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
console.log("Vowel Count:", countVowels());

//10. Create a function sumArray(arr) that returns the sum of all elements in an array. 
function sumArray(arr) {
    return arr.reduce((acc, val) => acc + val, 0);
}
console.log("Array Sum:", sumArray([1, 2, 3, 4]));

// INTERMEDIATE LEVEL

//11. Write a function palindromeCheck(str) that checks if a string is a palindrome
function palindromeCheck(str = "madam") {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}
console.log("Is Palindrome:", palindromeCheck());

// 12. Create a function fibonacciSeries(n) that prints the first n Fibonacci numbers. 
function fibonacciSeries(n = 10) {
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        console.log(a);
        [a, b] = [b, a + b];
    }
}
fibonacciSeries();

// 13. Write a function findSecondLargest(arr) that finds the second largest number in an array. 
function findSecondLargest(arr = [1, 2, 3, 18]) {
    let sorted = [...new Set(arr)].sort((a, b) => b - a);
    return sorted[1] !== undefined ? sorted[1] : "No second largest";
}
console.log("Second Largest:", findSecondLargest());

// 14. Create a function calculateArea(shape, value1, value2) that calculates area of circle, rectangle, 
//or triangle based on shape input.
function calculateArea(shape, value1, value2) {
    shape = shape.toLowerCase();
    switch (shape) {
        case 'circle':
            return Math.PI * value1 * value1;
        case 'rectangle':
            return value1 * value2;
        case 'triangle':
            return 0.5 * value1 * value2;
        default:
            return 'Invalid shape';
    }
}
console.log("Area of Circle:", calculateArea("circle", 5));
console.log("Area of Rectangle:", calculateArea("rectangle", 4, 6));
console.log("Area of Triangle:", calculateArea("triangle", 4, 5));

//15. Write a function wordCount(sentence) that counts how many words are in a given sentence. 
function wordCount(sentence) {
    const words = sentence.trim().split(/\s+/);
    if (sentence.trim() === "") {
        return 0;
    }

    return words.length;
}
console.log(wordCount("Hello world!"));

//Function Types Practice 
//16. Functions with Default Parameters: Create a function multiply(a, b = 2) that multiplies a with b. 
function multiply(a, b = 2) {
    const result = a * b;
    console.log(result);
} multiply(3);

//17. Function with Return: Write a function isPositive(num) that returns true if the number is positive, 
//otherwise false. 
function ispositive(num) {
    return num > 0;
}
console.log(ispositive(-2));

//18. Arrow Function: Write an arrow function double(num) that returns double of a number
function double(num) {
    return num * 2;
}
console.log(double(6));

//19. Recursive Function: Write a recursive function sumOfNatural(n) that returns the sum of first n 
//natural numbers.
function sumOfNatural(n) {
    if (n <= 0) {
        return 0;
    } else {
        return n + sumOfNatural(n - 1);
    }
}
console.log(sumOfNatural(6));

//20. Higher Order Function (without map/filter/reduce): Write a function highOrder(fn, value) that 
//takes a function and a value, then calls the function with that value.
function highorder(fn, value) {
    return fn(value);
}

function double(x) {
    return x * 2;
}
console.log(highorder(double, 5))