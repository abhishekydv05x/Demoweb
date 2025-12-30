
  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  // load saved theme
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.textContent = "🌙";
    }
  });



  // Contact pop
  const contactLink = document.getElementById("contact-link");
  const modal = document.getElementById("contact-modal");

  // open popup
  contactLink.addEventListener("click", function (e) {
    e.preventDefault();
    modal.classList.remove("hidden");
  });

  // close popup when clicking outside
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });
  // close pop-up when clicking X
