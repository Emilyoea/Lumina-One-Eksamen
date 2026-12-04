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




const heroBillede = document.querySelector(".hero-image img");

const knap1 = document.querySelector(".knap-1");
const knap2 = document.querySelector(".knap-2");
const knap3 = document.querySelector(".knap-3");
const knap4 = document.querySelector(".knap-4");

knap1.addEventListener("click", function() {
    heroBillede.src = "images/Hero/lumina_beige_3_studio.png";
});

knap2.addEventListener("click", function() {
    heroBillede.src = "images/Hero/lumina_lyseroed_studio_v3.png";
});

knap3.addEventListener("click", function() {
    heroBillede.src = "images/Hero/lumina_groen_studio.png";
});

knap4.addEventListener("click", function() {
    heroBillede.src = "images/Hero/lumina_lavendel_studio.png";
});





