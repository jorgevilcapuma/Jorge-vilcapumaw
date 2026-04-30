document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".carousel-slide");
  const nextBtn = document.querySelector(".carousel-btn-nav.next");
  const prevBtn = document.querySelector(".carousel-btn-nav.prev");
  const dots = document.querySelectorAll(".dot");
  const progressBar = document.querySelector(".progress-bar");

  let currentSlide = 0;
  let interval;
  let progressInterval;
  const slideDuration = 5000;
  const totalSlides = slides.length;

  function showSlide(idx) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === idx);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === idx);
      dot.setAttribute("aria-selected", i === idx ? "true" : "false");
    });

    currentSlide = idx;
    resetProgress();
  }

  function nextSlide() {
    const next = (currentSlide + 1) % totalSlides;
    showSlide(next);
  }

  function prevSlide() {
    const prev = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(prev);
  }

  function startProgress() {
    let width = 0;
    const increment = 100 / (slideDuration / 50);

    progressInterval = setInterval(() => {
      width += increment;
      if (progressBar) progressBar.style.width = width + "%";
      if (width >= 100) clearInterval(progressInterval);
    }, 50);
  }

  function resetProgress() {
    clearInterval(progressInterval);
    if (progressBar) progressBar.style.width = "0%";
    startProgress();
  }

  function startAuto() {
    interval = setInterval(nextSlide, slideDuration);
    startProgress();
  }

  function resetAuto() {
    clearInterval(interval);
    startAuto();
  }

  nextBtn?.addEventListener("click", () => {
    nextSlide();
    resetAuto();
  });

  prevBtn?.addEventListener("click", () => {
    prevSlide();
    resetAuto();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      showSlide(idx);
      resetAuto();
    });
  });

  document.addEventListener("keydown", (e) => {
    const hero = document.querySelector(".hero-carousel");
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (!isVisible) return;

    if (e.key === "ArrowRight") {
      nextSlide();
      resetAuto();
    }
    if (e.key === "ArrowLeft") {
      prevSlide();
      resetAuto();
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;
  const hero = document.querySelector(".hero-carousel");

  hero?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  hero?.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const threshold = 50;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetAuto();
    }
  }

  showSlide(currentSlide);
  startAuto();
});

