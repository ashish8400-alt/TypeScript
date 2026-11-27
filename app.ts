// Type

// type mtlb hota hai ki object ka shape kya hoga 

export {};

// number, boolean, string

// let num1: number = '1'; // isme typescript bata rha hai ki ye ek number hai 

// let num1 = 1;

// function calculate(num1: number, num2: number): number {
//     return num1 + num2;
// }

// console.log(calculate(num1, 4));


function getTotal(numbers: number[]): number {
  return numbers.reduce((acc, item) => {
    return acc + item;
  }, 0);
}
console.log(getTotal([1, 2, 3, 4, 5]));



const user: {
  FirstName: string,
  LastName: string,
  role: string,
} = {
  FirstName: 'Ashish',
  LastName: 'Tiwari',
  role: 'Programmer',
};
console.log(user);
console.log(user.FirstName);

//type 
type User = {
  FirstName: string,
  age: number,
  role: string,
  address?: string, // optional property mtlb tum isko use kar sakte ho ya nahi bhi kar sakte ho
};


const user1 :User = {
  FirstName: 'Ashish',
  age: 22,
  role: 'Programmer',
};
console.log(user1);



function login (userData: User): string {
  return `Hello ${userData.FirstName} you are ${userData.age} years old and your role is ${userData.role}`;
}
console.log(login(user1));


// type ID = number | string;

// const userId: ID = 123;




//Interface

// Interface bhi kisi object ka shape define karta hai lekin type ke comparison me interface ka use jyada hota hai



//Interface
interface Transaction {
  payerAccountNumber: number,
  payeeAccountNumber: number,
  
}

interface BankAccount {
  accountNumber: number,
  accountHolderName: string,
  balance: number,
  transactions: Transaction[],
  isActive: boolean,
}

const transaction1: Transaction = {
  payerAccountNumber: 123456789,
  payeeAccountNumber: 987654321,
};

const transaction2: Transaction = {
  payerAccountNumber: 987654321,
  payeeAccountNumber: 123456789,
};

const bankAccount: BankAccount = {
  accountNumber: 123456789,
  accountHolderName: 'John Doe',
  balance: 1000,
  transactions: [transaction1, transaction2],
  isActive: true
};


console.log(bankAccount);


// Stop on 1:03:00 hours


//Extend


// interface Book {
//   name : String;
//   price : number;
// }

// interface EBook {
//   name : String;
//   price : number;
//   fileSize : number;
//   format : string;
// }


// interface AudioBook {
//   name : string;
//   price : number;
//   fileSize : number;
//   format : string;
//   duration : number;
// }


// aap dekh sakte hai ki yaha Book, EBook aur AudioBook me kuch common properties match kar rahi hai jaise ki name aur price. To hum isko extend kar sakte hai.

// iskw liye extends key word ka use karenge 
interface Book {
  name : String;
  price : number;
}

interface EBook extends Book {
  // name : String;
  // price : number;
  fileSize : number;
  format : string;
}


interface AudioBook extends EBook{
  // name : string;
  // price : number;
  // fileSize : number;
  // format : string;
  duration : number;
}

//extends key word se duplicate type ko hata sakte hai aur code ko clean aur readable bana sakte hai.

const book: AudioBook = {
  name: 'Atomic habits',
  price: 19.99,
  fileSize: 1024,
  format: 'PDF',
  duration: 120,
};


// console.log(book);

// Merge
// interface Book {
//   name : String;
//   price : number;
// }

// interface Book {
//   size : number;
// }

// const book1: Book = {
//   name: 'Atomic habits',
//   price: 20.99,
//   size: 1024,
// }

// type me duplicate allow nhi hota hai 

// type BookType = {
//   name : String;
//   price : number;
// }

// type BookType = {
//   size : number;
// }

// type SanitizedString = string;
// type EvenNumber = number;

// type SanitizedString extends String {
  
// }


//Unions 
type ID = number | string;


//Narrowing

function printId(id: ID){
  if(typeof id === 'string'){
  console.log(id.toUpperCase());
  }else{
    console.log(id);
  }
}

printId(1);


function getFirstThree(x: string | number[]){
  return x.slice(0, 3);
}

console.log(getFirstThree('Hello World'));
console.log(getFirstThree([1, 2, 3, 4, 5]));


//Generics

//time --> 1:30:00


function logString(arg: string){
  console.log(arg);
  return arg;
}


function logNumber(arg: number){
  console.log(arg);
  return arg;
}


function logArray(arg: any[]){
console.log(arg);
return arg;

}


function logAnything(arg: any){  //any mtlb type ka koi restriction nhi hai, aap kuch bhi pass kar sakte ho
console.log(arg);
return arg;

}


logString('Hello World');
logNumber(42);
logArray([1, 2, 3, 4, 5]);
logAnything({ name: 'Ashish', age: 22 });


//aap dekh rhe honge bar bar repetation ho rha hai 


// to yaha par ham 'generics' ka use karenge

function logAnythingGeneric<T>(arg: T): T{
   console.log(arg);
   return arg;
}

logAnythingGeneric([4,3]);
logAnythingGeneric('hello');

//isme dekhenge aap repetation nhi ho rha hai

// Time -> 1:40:00

