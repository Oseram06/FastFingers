const phrases = [
  "Hola mundo",
  "JavaScript es divertido",
  "Practica la mecanografía",
  "Programar es genial",
  "Escribe rápido y sin errores"
];

const phraseElement = document.getElementById('phrase');
const inputBox = document.getElementById('inputBox');
const result = document.getElementById('result');

let currentPhrase = '';
let startTime = null;

function startGame() {
  // Elegir frase aleatoria
  currentPhrase = phrases[Math.floor(Math.random() * phrases.length)];
  phraseElement.textContent = currentPhrase;
  inputBox.value = '';
  result.textContent = '';
  startTime = null;
  inputBox.disabled = false;
  inputBox.focus();
}

inputBox.addEventListener('input', () => {
  if (!startTime) {
    startTime = new Date();
  }

  if (inputBox.value === currentPhrase) {
    const endTime = new Date();
    const timeTaken = (endTime - startTime) / 1000;

    // Contar errores
    let errors = 0;
    for (let i = 0; i < currentPhrase.length; i++) {
      if (inputBox.value[i] !== currentPhrase[i]) errors++;
    }

    result.textContent = `¡Terminado! Tiempo: ${timeTaken.toFixed(2)} segundos. Errores: ${errors}`;
    inputBox.disabled = true;
  }
});

window.onload = startGame;
