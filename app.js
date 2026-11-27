// Type
// number, boolean, string
// let num1: number = '1'; // isme typescript bata rha hai ki ye ek number hai 
// let num1 = 1;
// function calculate(num1: number, num2: number): number {
//     return num1 + num2;
// }
// console.log(calculate(num1, 4));
function getTotal(numbers) {
    return numbers.reduce((acc, item) => {
        return acc + item;
    }, 0);
}
console.log(getTotal([1, 2, 3, 4, 5]));
const user = {
    FirstName: 'Ashish',
    LastName: 'Tiwari',
    role: 'Programmer',
};
console.log(user);
console.log(user.FirstName);
const user1 = {
    FirstName: 'Ashish',
    age: 22,
    role: 'Programmer',
};
console.log(user1);
function login(userData) {
    return `Hello ${userData.FirstName} you are ${userData.age} years old and your role is ${userData.role}`;
}
console.log(login(user1));
const transaction1 = {
    payerAccountNumber: 123456789,
    payeeAccountNumber: 987654321,
};
const transaction2 = {
    payerAccountNumber: 987654321,
    payeeAccountNumber: 123456789,
};
const bankAccount = {
    accountNumber: 123456789,
    accountHolderName: 'John Doe',
    balance: 1000,
    transactions: [transaction1, transaction2],
    isActive: true
};
console.log(bankAccount);
//extends key word se duplicate type ko hata sakte hai aur code ko clean aur readable bana sakte hai.
const book = {
    name: 'Atomic habits',
    price: 19.99,
    fileSize: 1024,
    format: 'PDF',
    duration: 120,
};
//Narrowing
function printId(id) {
    if (typeof id === 'string') {
        console.log(id.toUpperCase());
    }
    else {
        console.log(id);
    }
}
printId(1);
function getFirstThree(x) {
    return x.slice(0, 3);
}
console.log(getFirstThree('Hello World'));
console.log(getFirstThree([1, 2, 3, 4, 5]));
export {};
