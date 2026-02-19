const dPartner1 = { name: "Rahul", location: "koramangala", phone: "9876543210" };
const dPartner2 = { name: "sara", location: "btm", phone: "9988776655" };
const dPartner3 = { name: "kiran", location: "udupi", phone: "9123456789" };

//alert msg  that display on screen
function orderFood(name, foodItem) {
    return `Hi ${name} You have order ${foodItem}.Our deliveryPartner ${this.name} from ${this.location} has started you can contatc him ${this.phone}`;

}

//call, apply ,bind:
document.getElementById("callbtn").onclick = function () {
    let msg = orderFood.call(dPartner3, 'deepika', 'vegpulao');
    alert(msg);
}

document.getElementById("applyBtn").onclick = function () {
    let msg = orderFood.apply(dPartner1, ['Ramya', 'Egg rice']);
    alert(msg);
};

document.getElementById("bindBtn").onclick = function () {
    let orderLater = orderFood.bind(dPartner2, 'kiran', 'curd rice');
    alert(orderLater());
};


// TASK 2: Regex 

//  VALIDATION-BASED REGEX EXERCISE :
//1)Validate PAN Number (format: 5 letters + 4 digits + 1 letter) Example: ABCDE1234F
//  Write a regex to test if the given PAN number is valid or not.
let pan = 'ABCDE1234F';
let reg = /[/^[A-Z]{5}\d{4}[A-Z]$/;
console.log(reg.test(pan));


//2) VALIDATE AADHAR NUMBER (12 digits only) :
// Example: 123412341234 , Use .test() to check if the Aadhaar number contains exactly 12  digits. 
let aadhar = '123412341234';
let reg1 = /^\d{12}$/;
console.log(reg1.test(aadhar));

//3)VALIDATE INDIAN MOBILE NUMBER (starts with 6–9 and has 10 digits) :
// Example: 9876543210
//  Write a regex using .test() to check if it’s a valid mobile number. 
let mobile = '9876543210';
let reg2 = /^[6-9]\d{9}$/;
console.log(reg2.test(mobile));

//4)VALIDATE EMAIL ADDRESS :
// Example: user.name123@gmail.com
// Use .test() to verify if the given email is valid.
let Email = 'user.name123@gmail.com';
let reg3 = /^[a-zA-Z0-9._]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
console.log(reg3.test(Email));

//5)VALIDATE POSTAL (PIN) CODE (6-digit number only) :
// Example: 560001
//  Use .test() to ensure the PIN code format is correct. 
let pin = '560001';
let reg4 = /^\d{6}$/;
console.log(reg4.test(pin));

//6) VALIDATE VEHICLE REGISTRATION NUMBER : 
// Example: KA05MG1234
//  Write a regex to test if the vehicle number follows the proper format (2 letters, 2 digits, 2 letters, 4 digits). 
let vehicle = 'KA05MG1234';
let reg5 = /^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/;
console.log(reg5.test(vehicle));

//7)VALIDATE PASSWORD STRENGTH PASSWORD MUST CONTAIN: 
// ● At least one uppercase, one lowercase, one digit, and one special  character 
// ● Minimum 8 characters
//  Write a regex to test if the password meets these criteria. 
let password = 'Sultana@3344';
let reg6 = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
console.log(reg6.test(password));

// 8)VALIDATE DATE FORMAT : 
// Example: 25-12-2025 or 25/12/2025 
//  Write a regex that matches dates in both formats. 
let date = '25-12-2025';
let reg7 = /^(0[1-9]|[12][0-9]|3[01])[-\/](0[1-9]|1[0-2])[-\/]\d{4}$/
console.log(reg7.test(date));

//9) VALIDATE IFSC CODE : 
// Example: SBIN0001234 
//  Regex should match 4 letters followed by 0 and then 6 digits. 
let code = 'SBIN0001234';
let reg8 = /^[A-Z]{4}0\d{6}$/;
console.log(reg8.test(code));

//10)VALIDATE URL FORMAT : 
// Example: https://www.example.com
//  Use .test() or .match() to check if the string is a valid URL.
let format = 'https://www.example.com';
let reg9 = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-z]{2,}(\.[a-z]{2,})?$/;
console.log(reg9.test(format));





