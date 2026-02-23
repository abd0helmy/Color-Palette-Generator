const genBtn = document.getElementById('gen-btn');
const paletteContainer = document.querySelector('.palette-container');

genBtn.addEventListener('click', generatePalette);

paletteContainer.addEventListener('click', function (e) {
  if (e.target.classList.contains('copy-btn')) {
    const hexValue = e.target.previousElementSibling.textContent;
    navigator.clipboard
      .writeText(hexValue)
      .then(() => {
        showCopySuccess(e);
      })
      .catch((err) => console.log(err));
  } else if (e.target.classList.contains('color')) {
    const hexValue = e.target.nextElementSibling.firstElementChild.textContent;
    navigator.clipboard
      .writeText(hexValue)
      .then(() => {
        showCopySuccess(e);
      })
      .catch((err) => console.log(err));
  }
});

function showCopySuccess(e) {
  let btn = null;
  if (e.target.classList.contains('copy-btn')) {
    btn = e.target;
  } else if (e.target.classList.contains('color')) {
    btn = e.target.nextElementSibling.children[1];
  }
  btn.classList.remove('far', 'fa-copy');
  btn.classList.add('far', 'fa-check');

  btn.classList.add('copied');

  setTimeout(() => {
    btn.classList.remove('far', 'fa-check');
    btn.classList.add('far', 'fa-copy');
    btn.classList.remove('copied');
  }, 1500);
}
function generatePalette() {
  const colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(generateRandomColor());
  }

  updatePaletteDisplay(colors);
}

function generateRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll('.color-box');

  colorBoxes.forEach((box, index) => {
    const colorDiv = box.querySelector('.color');
    const hexValue = box.querySelector('.hex-value');
    colorDiv.style.backgroundColor = colors[index];
    hexValue.textContent = colors[index];
  });
}

function functionName(e) {
  const colorHex = e.currentTarget.previousElementSibling.textContent;
  navigator.clipboard.writeText(colorHex);
}
generatePalette();
