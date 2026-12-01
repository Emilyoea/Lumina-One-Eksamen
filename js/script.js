const navbar = document.querySelector('nav');
const hero = document.querySelector('.hero'); // Ret '.hero' til klassen på dit hero-billede/sektion

window.addEventListener('scroll', () => {
  const heroHeight = hero ? hero.offsetHeight - 80 : 500;

  if (window.scrollY > heroHeight) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});