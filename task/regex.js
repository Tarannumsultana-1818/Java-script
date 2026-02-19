//1) Write a program to check whether the word “welcome” exists in the given string using the 
// .test() method. 
// let str = "Welcome everyone to the JS class";
let str = "Welcome everyone to the JS class";
let reg=/welcome/gi;

console.log(reg.test(str));


// 2)Use the .search() method to find the index position of the first occurrence of “Python” 
// in the string. 
// let str = "I am learning Python and JavaScript"; 
let str1 = "I am learning Python and JavaScript";
let reg1=/python/gi;
console.log(str1.search(reg1))

//3)Use the .match() method to find all occurrences of the word “day” (case-insensitive) in 
// the string. 
// let str = "Have a Good Day! Every day is a new day.";
let str2 = "Have a Good Day! Every day is a new day."; 
let reg2=/day/gi;
console.log(str2.match(reg2));

//4) Write a regex to test if the string contains any digits using .test(). 
// let str = "Order number is 12345"; 
 let str3 = "Order number is 12345";
let reg3= /\d/; 
console.log(reg3.test(str3)); 


// 5)Use .match() to extract all numbers present in the string. 
// let str = "Room 501, Floor 3, Block 2"; 
let str4 = "Room 501, Floor 3, Block 2"; 
let reg4 = /\d+/g; 
console.log(str4.match(reg4)); 


// 6)Use .search() to find the position where the first capital letter word appears in a 
// sentence. 
// let str = "today is Monday and Tomorrow is holiday"; 
let str5 = "today is Monday and Tomorrow is holiday"; 
let reg5 = /\b[A-Z][a-z]*\b/; 
console.log(str5.search(reg5)); 


// 7)Test if a string contains the word “email” (case-insensitive) using .test(). 
// let str = "Please send me your Email address"; 
let str6 = "Please send me your Email address";
let reg6=/email/i;
console.log(reg6.test(str6));
 
// 8)Use .match() to find all words that start with “s” or “S”. 
// let str = "Sun shines softly on small stones"; 
 let str7 = "Sun shines softly on small stones"; 
 let reg7=/\b[Ss]\w*/g; 
 console.log(str7.match(reg7));
 

// 9)Use .search() to find the first position of any special character (like @, #, $, %, etc.) in 
// a string. 
// let str = "Your password@123 is strong"; 
let str8 = "Your password@123 is strong"; 
let reg8= /[@#$%&*!]/; 
console.log(str8.search(reg8));

// 10)Write a regex to test if the string contains “JavaScript” or “JS” (case-insensitive). 
// let str = "Learning js is fun with JavaScript examples";
let str9 = "Learning js is fun with JavaScript examples";
let reg9 = /JavaScript|JS/i;
console.log(reg9.test(str9));
