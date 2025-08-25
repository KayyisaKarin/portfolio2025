// menu icon navbar 

let menuIcon = document.querySelector ('#menu-icon');
let navbar = document.querySelector ('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active')
}

// typed js 
 const typed = new Typed('#element', {
      strings: ['Web Developer.', ' FrontEnd Developer.'],
      typeSpeed: 50,
      backSpeed: 60,
      backDelay: 100,
      loop: true
    });