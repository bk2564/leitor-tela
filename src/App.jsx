document.addEventListener('focusin', (e) => {
  const texto = e.target.getAttribute('aria-label') || e.target.innerText
  || e.target.placeholder;
  if (texto) falar(texto);  
});

function falar(texto) {
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = 'pt-BR';
  speechSynthesis.speak(fala);
}
