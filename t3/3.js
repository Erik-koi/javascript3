'use strict';

document.addEventListener('DOMContentLoaded', () => {

    const names = ['John', 'Paul', 'Jones'];
    const target = document.getElementById('target');

    let html = '';

    for (let i = 0; i < names.length; i++) {
        html += `<li>${names[i]}</li>`;
    }

    target.innerHTML = html;

    console.log('tehtävä 3 done!');
});