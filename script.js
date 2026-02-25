// Obtener la imagen y los botones
const image = document.getElementById('image');

const xSmallBtn = document.getElementById('xSmallBtn');
const smallBtn = document.getElementById('smallBtn');
const mediumBtn = document.getElementById('mediumBtn');
const largeBtn = document.getElementById('largeBtn');
const xLargeBtn = document.getElementById('xLargeBtn');

// Función para cambiar tamaño (para no repetir código)
function setSize(w, h) {
  image.style.width = w;
  image.style.height = h;
}

// Eventos
xSmallBtn.addEventListener('click', () => setSize('100px', '100px'));
smallBtn.addEventListener('click', () => setSize('150px', '150px'));
mediumBtn.addEventListener('click', () => setSize('300px', '300px'));
largeBtn.addEventListener('click', () => setSize('450px', '450px'));
xLargeBtn.addEventListener('click', () => setSize('600px', '600px'));