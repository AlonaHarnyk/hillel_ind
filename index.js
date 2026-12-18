// I

// const clickBtn = document.querySelector('.click');

// // console.log(clickBtn);

// clickBtn.addEventListener('click', () => {
//   console.log('Click!!!');
// });

// II

// const buttons = document.querySelectorAll('.list button');

// console.log(buttons);

// buttons.forEach(button => {
//   button.addEventListener('click', event => {
//     console.log(event);
//     console.log(event.target);
//     console.log(event.target.textContent);
//   });
// });

// III

// const btn = document.querySelector('.one-time');

// const handler = () => {
//   console.log('One time!');
// };

// btn.addEventListener('click', handler);

// btn.removeEventListener('click', handler);

// IV

// keydown
// keyup

// code
// key (depends on selected language)

// window.addEventListener('keydown', event => {
//   // console.log(event);
//   // if (event.code === 'Escape') {
//   //   console.log('Escape');
//   // }

//   // if (event.altKey && event.key === 'Enter') {
//   //   console.log('Combination!');
//   // }
// });

// V

// const form = document.querySelector('form');

// form.addEventListener('submit', event => {
//   event.preventDefault();
//   // console.log(event);
//   // console.log(event.target);
//   // console.log(event.target.elements);

//   // I
//   // const data = {
//   //   name: event.target.elements.name.value,
//   //   email: event.target.elements.email.value,
//   // };

//   // console.log(data);

//   // II
//   // const formData = new FormData(event.target);
//   // console.log(formData);
//   // const name = formData.get('name');
//   // const email = formData.get('email');
//   // const data = { name, email };
//   // console.log(data);
// });

// VI

const search = document.querySelector('.search');

// search.addEventListener('input', e => {
//   console.log(e.target.value);
// });

// search.addEventListener('focus', e => {
//   console.log('Focused!');
// });

// search.addEventListener('blur', e => {
//   console.log('Focused lost!');
// });

// search.addEventListener('change', e => {
//   console.log('Value changed!');
// });
