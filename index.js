// const input = document.querySelector('input');

// input.name = 'query';

// input.value = 'Test';

// const paragraph = document.querySelector('.text');
// paragraph.textContent = 'Hello!';

// console.log(paragraph.textContent);

// paragraph.classList.add('test');
// console.log(paragraph.classList.contains('text'));
// console.log(paragraph.classList.contains('item'));
// paragraph.classList.remove('test');
// paragraph.classList.replace('test', 'test1');
// paragraph.classList.toggle('test');

// const root = document.querySelector('#root');

// root.style.backgroundColor = 'teal';
// root.style.fontSize = '20px';
// root.style.display = 'flex';

// const img = document.querySelector('img');
// console.log(img);

// const img = root.querySelector('img');

// console.log(img);
// console.log(img.alt);

// console.log(img.hasAttribute('src'));
// // console.log(img.getAttribute('alt'));

// img.setAttribute(
//   'src',
//   'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQODf9dzCvlCAyDwoTgEndKmC9vECmZtMKWwGpKoV8Gfg&s=10'
// );
// img.removeAttribute('src');
// console.log(img.attributes);

// const saveBtn = document.querySelector('[data-action="save"]');
// console.log(saveBtn);

// console.log(saveBtn.dataset.action);

// const title = document.createElement('h1');
// console.log(title);
// title.textContent = 'Title';
// title.style.color = 'orange';

// const body = document.body;

// body.append(title);
// body.prepend(title);
// body.before(title);
// body.after(title);

// img.remove();

// const testRoot = document.querySelector('#root');

// console.log(testRoot.innerHTML);

// testRoot.innerHTML = '';

// const testDiv = document.querySelector('.test');

// console.log(testDiv.innerHTML);

// testDiv.innerHTML = '';

// testDiv.innerHTML = '<span>Test title :)</span>';

// testDiv.insertAdjacentHTML('afterbegin', '<p>123</p>');
// testDiv.insertAdjacentHTML('afterend', '<p>123</p>');
// testDiv.insertAdjacentHTML('beforebegin', '<p>123</p>');
// testDiv.insertAdjacentHTML('beforeend', '<p>123</p>');

const list = document.querySelector('.list');

const users = [
  { id: 1, name: 'Ann', age: 16 },
  { id: 2, name: 'Oleh', age: 35 },
  { id: 3, name: 'Serg', age: 28 },
];

const markup = users
  .map(
    ({ id, name, age }) =>
      `<li id=${id}><h3>${name}</h3><p>${age}</p><button>Delete</button></li>`
  )
  .join('');

console.log(markup);

list.insertAdjacentHTML('afterbegin', markup);
