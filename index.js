// 'use strict';

// const students = [
//   {
//     id: 'c1f3a1d2-91e2-4a5f-8b39-12ba4c0e1120',
//     name: 'Mark Spencer',
//     age: 20,
//     email: 'mark.spencer@university.edu',
//     faculty: 'Computer Science',
//     isActive: true,
//     courses: ['Algorithms', 'Math', 'Databases'],
//     averageGrade: 3.6,
//     hobbies: ['gaming', 'reading'],
//     livesInDorm: false,
//     balance: 320.5,
//   },
//   {
//     id: 'a9e21c72-67b4-49fa-8d11-44d0d9a5e9a2',
//     name: 'Anna Kovalenko',
//     age: 19,
//     email: 'anna.kovalenko@university.edu',
//     faculty: 'History',
//     isActive: true,
//     courses: ['English Literature', 'Psychology'],
//     averageGrade: 4.2,
//     hobbies: ['reading', 'yoga', 'painting'],
//     livesInDorm: true,
//     balance: 150.0,
//   },
//   {
//     id: 'f23be9d7-4b11-4af0-9de8-cbaa01f4cfe1',
//     name: 'Nikita Orlov',
//     age: 22,
//     email: 'nikita.orlov@university.edu',
//     faculty: 'Mechanical Engineering',
//     isActive: false,
//     courses: ['Thermodynamics', 'Mechanics', 'Physics'],
//     averageGrade: 3.1,
//     hobbies: ['cars', 'gym'],
//     livesInDorm: true,
//     balance: 80.75,
//   },
//   {
//     id: 'd43fbc19-15d5-42b0-ad77-2f22e9559731',
//     name: 'Sophia Müller',
//     age: 21,
//     email: 'sophia.muller@university.edu',
//     faculty: 'History',
//     isActive: true,
//     courses: ['Design Basics', '3D Modeling', 'Art History'],
//     averageGrade: 4.0,
//     hobbies: ['sketching', 'photography', 'traveling'],
//     livesInDorm: false,
//     balance: 410.0,
//   },
//   {
//     id: 'e8b7c720-9c32-4e96-bf2d-e24bd2daaa45',
//     name: 'Liam Johnson',
//     age: 22,
//     email: 'liam.johnson@university.edu',
//     faculty: 'Computer Science',
//     isActive: false,
//     courses: ['Marketing', 'Finance', 'Management'],
//     averageGrade: 3.4,
//     hobbies: ['gym', 'chess'],
//     livesInDorm: false,
//     balance: 95.2,
//   },
//   {
//     id: '9e73cc24-31fc-47d8-bb3d-b7dc0b8c5ea9',
//     name: 'Emily Carter',
//     age: 20,
//     email: 'emily.carter@university.edu',
//     faculty: 'Biology',
//     isActive: true,
//     courses: ['Genetics', 'Chemistry', 'Ecology'],
//     averageGrade: 4.5,
//     hobbies: ['hiking', 'photography', 'reading'],
//     livesInDorm: true,
//     balance: 520.0,
//   },
//   {
//     id: 'b71e4f52-7d0a-4b05-9e16-9542e0b73adb',
//     name: 'Taras Melnyk',
//     age: 22,
//     email: 'taras.melnyk@university.edu',
//     faculty: 'Computer Science',
//     isActive: false,
//     courses: ['Modern History', 'Sociology'],
//     averageGrade: 3.2,
//     hobbies: ['books', 'violin', 'reading'],
//     livesInDorm: false,
//     balance: 60.0,
//   },
// ];

// const hobbies = students.flatMap(item => item.hobbies);

// console.log(hobbies);

// const uniqueHobbies = hobbies.filter((item, idx) => {
//   console.log(`Iteration # ${idx + 1}`);
//   console.log(item);
//   console.log(hobbies.indexOf(item));
//   console.log(idx);
//   return hobbies.indexOf(item) === idx;
// });
// console.log(uniqueHobbies);

// const uniqueHobbies1 = students
//   .flatMap(item => item.hobbies)
//   .filter((item, idx, array) => {
//     console.log(`Iteration # ${idx + 1}`);
//     console.log(item);
//     console.log(array.indexOf(item));
//     console.log(idx);
//     return array.indexOf(item) === idx;
//   });

// console.log(uniqueHobbies1);

// function test() {
//   console.log(this);
// }

// // test();

// const user = {
//   name: 'Anton',
//   getName() {
//     // console.log(user.name)
//     console.log(this.name);
//   },
// };

// user.getName();

// user.email = 'test@ukr.net';

// console.log(user);

// user.getTestThis = test;

// console.log(user);

// test(); // this => window or undefined

// user.getTestThis(); // this => user

// const test2 = () => {
//   console.log(this);
// };

// user.getTestThis2 = test2;

// console.log(user);

// test2(); // this => window or undefined

// user.getTestThis2(); // this => window or undefined

// const obj = {
//   testMethod() {
//     function testFunc() {
//       console.log('testFunc', this); // window or undefined
//     }

//     testFunc();

//     console.log('testMethod', this); // obj
//   },
// };

// obj.testMethod();

// const obj = {
//   testMethod() {
//     const testFunc = () => {
//       console.log('testFunc', this); // obj
//     };

//     testFunc();

//     console.log('testMethod', this); // obj
//   },
// };

// obj.testMethod();

// const bmw = {
//   brand: 'BMW',
//   speed: 160,
// };

// const audi = {
//   brand: 'Audi',
//   speed: 140,
// };

// function drive(city, name) {
//   console.log(this);
//   console.log(`Hello, ${name}!`);
//   console.log(`${this.brand} drives with speed ${this.speed} to ${city}`);
// }

// drive('Lviv', 'John');

// drive.call(bmw, 'Lviv', 'John');

// drive.apply(audi, ['Kyiv', 'Olha']);

// const bmvDrive = drive.bind(bmw);

// bmvDrive('Odesa', 'Jack');

// const audiDrive = drive.bind(audi);

// audiDrive("Odesa", "Jack");

// class Student {
//   constructor() {}
// }

// const student = new Student();

// console.log(student);

class Student {
  constructor({ name, age, homeworkResults = [] }) {
    this.name = name;
    this.age = age;
    this.homeworkResults = homeworkResults;
  }

  addHomeworkResult(result) {
    this.homeworkResults.push(result);
  }
}

const student1 = new Student({ name: 'John', age: 15 });
const student2 = new Student({ age: 20, name: 'Jack' });
console.log(student1);
console.log(student2);

student1.addHomeworkResult({ html: 12 });

console.log(student1.homeworkResults);
