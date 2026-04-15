'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const target = document.getElementById('target');

    const li1 = document.createElement('li');
    const li2 = document.createElement('li');
    const li3 = document.createElement('li');

    li1.textContent = 'First item';
    li2.textContent = 'Second item';
    li3.textContent = 'Third item';

    li2.classList.add('my-item');

    target.appendChild(li1);
    target.appendChild(li2);
    target.appendChild(li3);

    console.log('tehtävä 2 done!');
});