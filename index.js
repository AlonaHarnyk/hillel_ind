const students = [
  {
    id: 'c1f3a1d2-91e2-4a5f-8b39-12ba4c0e1120',
    name: 'Mark Spencer',
    age: 20,
    email: 'mark.spencer@university.edu',
    faculty: 'Computer Science',
    isActive: true,
    courses: ['Algorithms', 'Math', 'Databases'],
    averageGrade: 3.6,
    hobbies: ['gaming', 'reading'],
    livesInDorm: false,
    balance: 320.5,
  },
  {
    id: 'a9e21c72-67b4-49fa-8d11-44d0d9a5e9a2',
    name: 'Anna Kovalenko',
    age: 19,
    email: 'anna.kovalenko@university.edu',
    faculty: 'History',
    isActive: true,
    courses: ['English Literature', 'Psychology'],
    averageGrade: 4.2,
    hobbies: ['reading', 'yoga', 'painting'],
    livesInDorm: true,
    balance: 150.0,
  },
  {
    id: 'f23be9d7-4b11-4af0-9de8-cbaa01f4cfe1',
    name: 'Nikita Orlov',
    age: 22,
    email: 'nikita.orlov@university.edu',
    faculty: 'Mechanical Engineering',
    isActive: false,
    courses: ['Thermodynamics', 'Mechanics', 'Physics'],
    averageGrade: 3.1,
    hobbies: ['cars', 'gym'],
    livesInDorm: true,
    balance: 80.75,
  },
  {
    id: 'd43fbc19-15d5-42b0-ad77-2f22e9559731',
    name: 'Sophia Müller',
    age: 21,
    email: 'sophia.muller@university.edu',
    faculty: 'History',
    isActive: true,
    courses: ['Design Basics', '3D Modeling', 'Art History'],
    averageGrade: 4.0,
    hobbies: ['sketching', 'photography', 'traveling'],
    livesInDorm: false,
    balance: 410.0,
  },
  {
    id: 'e8b7c720-9c32-4e96-bf2d-e24bd2daaa45',
    name: 'Liam Johnson',
    age: 22,
    email: 'liam.johnson@university.edu',
    faculty: 'Computer Science',
    isActive: false,
    courses: ['Marketing', 'Finance', 'Management'],
    averageGrade: 3.4,
    hobbies: ['gym', 'chess'],
    livesInDorm: false,
    balance: 95.2,
  },
  {
    id: '9e73cc24-31fc-47d8-bb3d-b7dc0b8c5ea9',
    name: 'Emily Carter',
    age: 20,
    email: 'emily.carter@university.edu',
    faculty: 'Biology',
    isActive: true,
    courses: ['Genetics', 'Chemistry', 'Ecology'],
    averageGrade: 4.5,
    hobbies: ['hiking', 'photography', 'reading'],
    livesInDorm: true,
    balance: 520.0,
  },
  {
    id: 'b71e4f52-7d0a-4b05-9e16-9542e0b73adb',
    name: 'Taras Melnyk',
    age: 22,
    email: 'taras.melnyk@university.edu',
    faculty: 'Computer Science',
    isActive: false,
    courses: ['Modern History', 'Sociology'],
    averageGrade: 3.2,
    hobbies: ['books', 'violin', 'reading'],
    livesInDorm: false,
    balance: 60.0,
  },
];

// const activeStudents = students.reduce((acc, item) => {
//   if (item.isActive) {
//     acc.push(item.name);
//   }
//   return acc;
// }, []);

// console.log(activeStudents);

// const grouppedStudents = students.reduce(
//   (acc, item) => {
//     if (item.livesInDorm) {
//       acc.dorm.push(item.name);
//     } else {
//       acc.notDorm.push(item.name);
//     }
//     return acc;
//   },
//   {
//     dorm: [],
//     notDorm: [],
//   }
// );

// console.log(grouppedStudents);

const grouppedByFaculty = students.reduce((acc, item) => {
  console.log(acc[item.faculty]);

  if (!acc[item.faculty]) {
    acc[item.faculty] = [];
  }

  acc[item.faculty].push(item);

  return acc;
}, {});

console.log(grouppedByFaculty);
