document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     SHOW MAIN CONTENT AFTER CLICK "OPEN"
  ===================================================== */
  const openingCover = document.getElementById("opening-cover");
  const mainContent = document.getElementById("main-content");
  const openBtn = document.getElementById("open-btn");

  // Pastikan main content tersembunyi dulu
  if (mainContent) mainContent.style.display = "none";

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      openingCover.style.opacity = "0";
      openingCover.style.transition = "0.7s";

      setTimeout(() => {
        openingCover.style.display = "none";
        mainContent.style.display = "block";
      }, 650);
    });
  }

  /* =====================================================
     COUNTDOWN
  ===================================================== */
  const eventDate = new Date("2025-12-27T10:00:00").getTime();

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "0";
      minutesEl.textContent = "0";
      secondsEl.textContent = "0";
      clearInterval(countdownTimer);
      return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = d;
    hoursEl.textContent = h;
    minutesEl.textContent = m;
    secondsEl.textContent = s;
  }

  const countdownTimer = setInterval(updateCountdown, 1000);
  updateCountdown();


  /* =====================================================
     FADE-IN EFFECT PER SECTION
  ===================================================== */
  const sections = document.querySelectorAll("section");

  const observerOptions = { threshold: 0.2 };

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  sections.forEach(sec => sectionObserver.observe(sec));

});
