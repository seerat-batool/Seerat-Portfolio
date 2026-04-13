/*======== header-home section ========*/

/* --- Toggle Navbar Icon --- */
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  // menuIcon.classList.toggle('fa-xmark');
  navbar.classList.toggle('active');
};

/* --- Typed JS Animation --- */
const typed = new Typed('.multiple-text', {
  strings: ['Frontend Developer', 'Graphic Designer'],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});


/*======== about section ========*/

/* Scroll Animation */

window.addEventListener("scroll", function () {

  let about = document.querySelector(".about-text");
  let position = about.getBoundingClientRect().top;
  let screen = window.innerHeight;

  if (position < screen - 100) {

    about.style.opacity = "1";
    about.style.transform = "translateX(0px)";

  }

});


/*======== services section ========*/

const cards = document.querySelectorAll(".service-card");

function showCards() {

  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

}

window.addEventListener("scroll", showCards);

showCards();

/* Button Interaction */

// function showMore() {

//   alert("More content about the developer can be added here!");

// }

/*======== projects section ========*/

const projects = [
  {
    number: "01",
    title: "Frontend Project",
    desc: "A modern responsive website built using HTML, CSS and JavaScript.",
    tech: "HTML, CSS, JAVASCRIPT",
    img: "Images/Project-2.png"
    
  },
  {
    number: "02",
    title: "Graphic Project",
    desc: "A cohesive brand identity developed using Adobe Illustrator and Photoshop.",
    tech: "ILLUSTRATOR, PHOTOSHOP",
    img: "Images/Project-1.png"
    
  }
];

let current = 0;

const number = document.getElementById("project-number");
const title = document.getElementById("project-title");
const desc = document.getElementById("project-desc");
const tech = document.getElementById("project-tech");
const img = document.getElementById("project-img");

function showProject(index) {
  number.textContent = projects[index].number;
  title.textContent = projects[index].title;
  desc.textContent = projects[index].desc;
  tech.textContent = projects[index].tech;
  img.src = projects[index].img;

  // animation reset
  document.querySelector(".project-info").style.animation = "none";
  document.querySelector(".project-image").style.animation = "none";

  setTimeout(() => {
    document.querySelector(".project-info").style.animation = "fadeLeft 0.6s ease";
    document.querySelector(".project-image").style.animation = "fadeRight 0.6s ease";
  }, 10);
}

document.getElementById("next").onclick = () => {
  current = (current + 1) % projects.length;
  showProject(current);
};

document.getElementById("prev").onclick = () => {
  current = (current - 1 + projects.length) % projects.length;
  showProject(current);
};


/*======== contact section ========*/

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();
});


/* --- Scroll Reveal Animations --- */
ScrollReveal({
  reset: true,
  distance: '80px',
  duration: 2000,
  delay: 200
});

ScrollReveal().reveal('.home-content, .heading, .service-container, .services h1, .services span, .about-text h1, .projects h1, .project-image', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form, .about-text p', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img, .project-info h3, .contact-left h1, .contact-left h3, .info i, .hexagon img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content, .project-info p, .contact-left p', { origin: 'right' });

