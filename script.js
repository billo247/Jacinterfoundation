document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".slides");
  const images = document.querySelectorAll(".slides img");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 0;
  const total = images.length;
  const intervalTime = 2500; // 4 seconds
  let autoSlide;

  function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  function nextSlide() {
    index = (index + 1) % total;
    showSlide();
  }

  function prevSlide() {
    index = (index - 1 + total) % total;
    showSlide();
  }

  // Auto slide
  function startAutoSlide() {
    autoSlide = setInterval(nextSlide, intervalTime);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  next.addEventListener("click", () => {
    nextSlide();
    resetAutoSlide();
  });

  prev.addEventListener("click", () => {
    prevSlide();
    resetAutoSlide();
  });

  // Start on page load
  startAutoSlide();
});
//scroll to about
document.getElementById("scrollBottom").addEventListener("click", function (e) {
  e.preventDefault();
    document.getElementById("About").scrollIntoView({
    behavior: "smooth",
    block: "start" // or "end", "center
  });
});
