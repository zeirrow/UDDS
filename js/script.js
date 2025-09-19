    // Simple fade-in animation for elements
    document.addEventListener('DOMContentLoaded', function () {
      const fadeElems = document.querySelectorAll('.fade-in');

      const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, {
        threshold: 0.15
      });

      fadeElems.forEach(elem => {
        fadeObserver.observe(elem);
      });
    });
