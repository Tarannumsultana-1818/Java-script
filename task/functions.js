// 1. Write a function add that takes two numbers and returns their sum. 
function add(a, b) {
    return a + b;
} console.log(add(3, 4));

// 2. Write an arrow function that multiplies two numbers.
const mul = (a, b) => a * b;
console.log(mul(5, 6));

// 3. Write a recursive function to calculate the factorial of a number. 
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
console.log(factorial(6));

// 4. Write a function isEven that returns true if a number is even, otherwise false. 
function isEven(num) {
    return num % 2 === 0;
}
console.log(isEven(4));

// 5. What is the difference between function Expression and function Declaration. 
//function declaration:
function add(a, b) {
    return a + b;
}
console.log(add(4, 5));

//functiom expression:
const exp = function (a, b) {
    return a + b;
};
console.log(exp(2, 3));


//BEGINNER LEVEL
console.log('*** BEGINNER LEVEL***');

// 1) DOUBLE NUMBERS(map) :
//Write a function that takes an array of numbers and returns a new array with 
// each number doubled. 
function doubleArray(arr) {
    return arr.map(num => num * 2);
}
console.log(doubleArray([1, 2, 3, 4]));

// 2) SQUARE NUMBERS(map) :
// Given an array [1,2,3,4,5], use map to return [1,4,9,16,25]. 
const arr = [1, 2, 3, 4, 5];
const sqr = arr.map(num => num * num);
console.log(sqr);


// 3)FILTEER EVEN NUMBERS(filter) :
//  Write a function that filters out only even numbers from an array [1,2,3,4,5,6].
function filterEven(arr) {
    return arr.filter(num => num % 2 === 0);
}
const num = [1, 2, 3, 4, 5, 6];
console.log(filterEven(num));

// 4)FILTER STRINGS (filter) :
// Given an array ['apple','banana','cat','dog'], filter only strings that have length > 3.
const arr1 = ['apple', 'banana', 'cat', 'dog'];
const longStrings = arr1.filter(str => str.length > 3);
console.log(longStrings);

// 5) FIND FIRST NUMBER GREATER THAN 10(find): 
// Given [5, 12, 8, 130, 44], find the first number greater than 10.
const arr2 = [5, 12, 8, 130, 44];
const gt10 = arr2.find(num => num > 10);
console.log(gt10);

// INTERMEDIATE LEVEL
console.log('***INTERMEDIATE LEVEL***');

// 6)SUM OF NUMBERS(reduce) :
// Write a function that returns the sum of all numbers in [1,2,3,4,5]. 
function sumarr(sum) {
    return arr.reduce((total, num) => total + num, 0);
}
const num1 = [1, 2, 3, 4, 5];
console.log(sumarr(num1));

//7) MAXIMUM NUMBER (reduce) :
//Find the maximum number in [10, 5, 20, 8, 30] using reduce. 
function max() {
    const numbers = [10, 5, 20, 8, 30];
    return numbers.reduce(((a, b) => a > b ? a : b))
}
console.log(max());

// 8) SORT NUMBERS ASCENDING (sort) :
//  Sort [5,2,9,1,5,6] in ascending order. 
function sort() {
    const num = [5, 2, 9, 1, 5, 6];
    return num.sort(function (a, b) {
        return a - b;
    });
}
console.log(sort());


// 9) SORT STRIMGS ALPHABETICALLY (sort) :
// Sort ['banana','apple','cherry','date'] alphabetically.
function sort1() {
    const fruits = ['banana', 'apple', 'cherry', 'date'];
    return fruits.sort()
}
console.log(sort1());

// 10) CHECK ANY NUMBER > 50 (some) :
// Return true if any number in [10,20,30,60] is greater than 50. 
function check() {
    const numbers = [10, 20, 30, 60];
    return numbers.some(num => num > 50);
}
console.log(check());

// ADVANCED LEVEL
console.log('***ADVANCED LEVEL***');


//11) CHECK ALL NUMBERS > 0 (every) :
//Return true if all numbers in [1,2,3,4,5] are positive.
function numbers() {
    const num1 = [1, 2, 3, 4, 5];
    return num1.every(num => num > 0);
}
console.log(numbers());


//12) CONVERT ARRAY TO STRING (reduce) :
//Use reduce to convert ['H','e','l','l','o'] to "Hello". 
function greet() {
    const str = ['H', 'e', 'l', 'l', 'o'];
    return str.reduce((a, b) => a + b)
}
console.log(greet());

//13) CAPITALIZE NAMES (map) :
//Given ['deepika','john','alice'], return ['Deepika','John','Alice']. 
function names() {
    const nm = ['deepika', 'john', 'alice'];
    return nm.map(name => name.charAt(0).toUpperCase() + name.slice(1));
}
console.log(names());

// 14) FILTER ADULTS (filter) :
// Given [ {name:'John', age:17},{name:'Alice', age:21} ], filter only adults (age >= 18). 
function adults() {
    const ads = [{ name: 'John', age: 17 }, { name: 'Alice', age: 21 }];
    return ads.filter(person => person.age >= 18);
}

console.log(adults());

//15) FIND OBJECT BY NAME (find) :
// Find the first object with name 'Alice' in [ {name:'John'}, {name:'Alice'}, {name:'Bob'} ].
function find() {
    const fn = [{ name: 'John' }, { name: 'Alice' }, { name: 'Bob' }];
    return fn.find(person => person.name === 'Alice')
}
console.log(find());

// REAL-TIME / PROJECT-LIKE EXERCISES :
console.log("***REAL TIME***");

//16) CART TOTAL (reduce) :
// Given [{name:'Book', price:100}, {name:'Pen', price:20}],calculate total price. 
function total() {
    const tot = [{ name: 'Book', price: 100 }, { name: 'Pen', price: 20 }];
    return tot.reduce((sum, item) => sum + item.price, 0);
}
console.log(total());

//17) SORT PRODUCTS BY PRICE (sort) :
//Sort products [ {name:'Laptop', price:500}, {name:'Mouse',price:20} ] by price ascending. 
function products() {
    const prod = [{ name: 'Laptop', price: 500 }, { name: 'Mouse', price: 20 }]
    return prod.sort((a, b) => a.price - b.price);
}
console.log(products());

//18) CHECK STOCK AVAILABILITY (some) :
//Given [ {name:'Laptop', stock:0}, {name:'Mouse', stock:5}], check if any product is in stock. 
function stock() {
    const pro = [{ name: 'Laptop', stock: 0 }, { name: 'Mouse', stock: 5 }];
    return pro.some(item => item.stock > 0);
}
console.log(stock());

//19) CHECK All PRODUCTS > 0 PRICE (every) :
//Check if all products have a price greater than 0. 
function price() {
    const val = [{ name: 'Laptop', price: 60000 }, { name: 'Mouse', price: 5000 }];
    return val.every(item => item.price > 0);
}
console.log(price());

//20) GET NAMES OF PRODUCTS (map + filter) 
//Get names of all products that cost more than 50.
function cost() {
    const products = [{ name: 'chocolate', cost: 80 },
    { name: 'juice', cost: 30 },
    { name: 'biscuit', cost: 75 }];
    return products
        .filter(product => product.cost > 50)
        .map(product => product.name);
}
console.log(cost());
