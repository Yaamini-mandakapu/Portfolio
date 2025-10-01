 // Typing animation
const typedText = document.querySelector('.typing');
const phrases = ["Java Full Stack Developer", "Web Developer", "Problem Solver"];
let i = 0, j = 0, currentPhrase = [], isDeleting = false;

function typingEffect() {
  typedText.innerHTML = currentPhrase.join('');

  if (i < phrases.length) {
    if (!isDeleting && j <= phrases[i].length) {
      currentPhrase.push(phrases[i][j]);
      j++;
      typedText.innerHTML = currentPhrase.join('');
    }

    if (isDeleting && j <= phrases[i].length) {
      currentPhrase.pop(phrases[i][j]);
      j--;
      typedText.innerHTML = currentPhrase.join('');
    }

    if (j == phrases[i].length) {
      isDeleting = true;
      setTimeout(typingEffect, 1500);
    }

    if (isDeleting && j === 0) {
      currentPhrase = [];
      isDeleting = false;
      i++;
      if (i === phrases.length) i = 0;
    }
  }
  setTimeout(typingEffect, isDeleting ? 50 : 100);
}

typingEffect();

// Reveal on scroll
window.addEventListener("scroll", reveal);
function reveal() {
  let reveals = document.querySelectorAll(".section, .skill-card, .project-card");
  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let revealTop = reveals[i].getBoundingClientRect().top;
    let revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add("reveal", "active");
    }
  }
}
