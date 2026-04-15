const picArray = [
  { title: "Pic 1", medium: "img/pic1.jpg", caption: "Caption 1", description: "Description 1" },
  { title: "Pic 2", medium: "img/pic2.jpg", caption: "Caption 2", description: "Description 2" },
  { title: "Pic 3", medium: "img/pic3.jpg", caption: "Caption 3", description: "Description 3" },
  { title: "Pic 4", medium: "img/pic4.jpg", caption: "Caption 4", description: "Description 4" },
  { title: "Pic 5", medium: "img/pic5.jpg", caption: "Caption 5", description: "Description 5" },
  { title: "Pic 6", medium: "img/pic6.jpg", caption: "Caption 6", description: "Description 6" },
  { title: "Pic 7", medium: "img/pic7.jpg", caption: "Caption 7", description: "Description 7" },
  { title: "Pic 8", medium: "img/pic8.jpg", caption: "Caption 8", description: "Description 8" },
  { title: "Pic 9", medium: "img/pic9.jpg", caption: "Caption 9", description: "Description 9" }
];

const section = document.querySelector('#pictures');

picArray.forEach(pic => {
  const article = document.createElement('article');
  article.className = 'card';

  const h2 = document.createElement('h2');
  h2.textContent = pic.title;

  const figure = document.createElement('figure');

  const img = document.createElement('img');
  img.src = pic.medium;
  img.alt = pic.title;

  const figcaption = document.createElement('figcaption');
  figcaption.textContent = pic.caption;

  const p = document.createElement('p');
  p.textContent = pic.description;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  article.appendChild(h2);
  article.appendChild(figure);
  article.appendChild(p);

  section.appendChild(article);
});