// menu icon navbar 

const list = document.querySelectorAll('.list');
        function activeLink() {
            list.forEach((item) =>
                item.classList.remove('active'));
            this.classList.add('active');
        }
        list.forEach((item) =>
            item.addEventListener('click', activeLink))

// typed js 
 const typed = new Typed('#element', {
      strings: ['Web Developer.', ' FrontEnd Developer.'],
      typeSpeed: 50,
      backSpeed: 60,
      backDelay: 100,
      loop: true
    });