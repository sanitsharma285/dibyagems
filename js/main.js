// Safe slider + gallery script for DibyaGems
document.addEventListener('DOMContentLoaded', function () {
  // --- Slider (only if present) ---
  const slider = document.querySelector('.slider');
  const slides = document.querySelector('.slides');

  if (slider && slides) {
    const slideElems = slides.querySelectorAll('.slide');
    if (slideElems.length > 0) {
      let idx = 0;

      // Update transform safely
      const go = (i) => {
        if (!slides) return;
        const count = slideElems.length;
        idx = ((i % count) + count) % count; // wrap safely
        // ensure slides.style exists
        if (slides.style) slides.style.transform = `translateX(-${idx * 100}%)`;
        updateDots();
      };

      // Prev / Next controls (may be absent)
      const prevBtns = document.querySelectorAll('.ctrl-prev') || [];
      const nextBtns = document.querySelectorAll('.ctrl-next') || [];

      prevBtns.forEach((b) => b && b.addEventListener && b.addEventListener('click', () => go(idx - 1)));
      nextBtns.forEach((b) => b && b.addEventListener && b.addEventListener('click', () => go(idx + 1)));

      // Dots
      const dots = Array.from(document.querySelectorAll('.dot') || []);
      function updateDots() {
        if (!dots || dots.length === 0) return;
        dots.forEach((d, i) => {
          if (d && d.classList) {
            if (i === idx) d.classList.add('active');
            else d.classList.remove('active');
          }
        });
      }
      dots.forEach((d, i) => d && d.addEventListener && d.addEventListener('click', () => go(i)));

      // Autoplay with pause on hover (guard slider)
      let autoplay = setInterval(() => go(idx + 1), 5000);
      try {
        slider.addEventListener('mouseenter', () => clearInterval(autoplay));
        slider.addEventListener('mouseleave', () => {
          clearInterval(autoplay);
          autoplay = setInterval(() => go(idx + 1), 5000);
        });
      } catch (e) {
        // If addEventListener fails for any reason, ignore autoplay controls
      }

      // Initialize dots (in case they were created)
      updateDots();
    }
  }

  // --- Gallery modal (works on any page) ---
  const modal = document.querySelector('.modal');
  const modalImg = modal ? modal.querySelector('img') : null;

  // Attach click listeners to gallery and product images (if any)
  const thumbs = document.querySelectorAll('.gallery img, .product img');
  if (thumbs && thumbs.length > 0 && modal && modalImg) {
    thumbs.forEach((img) => {
      if (!img) return;
      img.addEventListener &&
        img.addEventListener('click', () => {
          modalImg.src = img.src;
          // open modal safely
          modal.classList.add && modal.classList.add('open');
        });
    });

    // Close modal on click outside image
    modal.addEventListener &&
      modal.addEventListener('click', (ev) => {
        // if clicked the modal overlay (anywhere), close
        if (modal.classList) modal.classList.remove('open');
      });
  }
});
