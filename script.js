document.addEventListener("DOMContentLoaded", () => {
  console.log('DOM loaded');
  
  const sliders = document.querySelectorAll('.slider-container');
  sliders.forEach(slider => {
    slider.currentSlideIndex = 0;
    showSlide(slider.id, 0);
  });

  // Check if particles container exists
  const particlesContainer = document.getElementById('particles-js');
  console.log('Particles container:', particlesContainer);

  // Initialize particles.js with error handling
  if (typeof particlesJS !== 'undefined') {
    console.log('Particles.js library loaded');
    particlesJS('particles-js', {
      particles: {
        number: {
          value: 100,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: {
          value: '#33B0B5'
        },
        shape: {
          type: 'circle'
        },
        opacity: {
          value: 1,
          random: false
        },
        size: {
          value: 6,
          random: true
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: '#0080ff',
          opacity: 1,
          width: 2
        },
        move: {
          enable: true,
          speed: 2,
          direction: 'none',
          random: false,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: {
            enable: true,
            mode: 'grab'
          },
          onclick: {
            enable: true,
            mode: 'push'
          },
          resize: true
        },
        modes: {
          grab: {
          "distance": 140, "line_linked": { "opacity": 1 }
          },
          push: {
            particles_nb: 4
          }
        }
      },
      retina_detect: true
    });
    console.log('Particles initialized');
  } else {
    console.error('Particles.js library not loaded');
  }
});

function moveSlide(sliderId, n) {
  const slider = document.getElementById(sliderId);
  const newIndex = slider.currentSlideIndex + n;
  showSlide(sliderId, newIndex);
}

function showSlide(sliderId, n) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;
  
  const slides = slider.querySelectorAll('.slide');
  let slideIndex = n;

  if (n >= slides.length) {
    slideIndex = 0;
  }
  if (n < 0) {
    slideIndex = slides.length - 1;
  }

  slides.forEach(slide => {
    slide.style.display = "none";
  });

  if (slides[slideIndex]) {
    slides[slideIndex].style.display = "block";
  }
  
  slider.currentSlideIndex = slideIndex;
} 
