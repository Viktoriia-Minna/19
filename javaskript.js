document.addEventListener('DOMContentLoaded', () => {
  const colorRadios = document.querySelectorAll('input[name="color"]');
  const nameInput = document.getElementById('name-input');
  const nameOutput = document.getElementById('name-output');
  const validationInput = document.getElementById('validation-input');
  const fontSizeControl = document.getElementById('font-size-control');
  const textSpan = document.getElementById('text');

  function updateBodyBackground(event) {
    document.body.style.backgroundColor = event.target.value;
  }

  colorRadios.forEach(radio => {
    radio.addEventListener('change', updateBodyBackground);
  });

  const checkedColor = document.querySelector('input[name="color"]:checked');
  if (checkedColor) {
    document.body.style.backgroundColor = checkedColor.value;
  }

  nameInput.addEventListener('input', () => {
    nameOutput.textContent = nameInput.value.trim() || 'незнайомець';
  });

  validationInput.addEventListener('blur', () => {
    const requiredLength = Number(validationInput.dataset.length);
    const currentLength = validationInput.value.length;

    validationInput.classList.toggle('valid', currentLength === requiredLength);
    validationInput.classList.toggle('invalid', currentLength !== requiredLength);
  });

  function updateFontSize() {
    textSpan.style.fontSize = `${fontSizeControl.value}px`;
  }

  fontSizeControl.addEventListener('input', updateFontSize);
  updateFontSize();
});
