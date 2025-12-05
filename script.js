
    // THEME SWITCHER
    const body = document.body;
    const dots = document.querySelectorAll(".theme-dot");

    function setTheme(theme) {
      body.setAttribute("data-theme", theme);
      dots.forEach(dot => {
        dot.classList.toggle("active", dot.dataset.theme === theme);
      });
    }

    dots.forEach(dot => {
      dot.addEventListener("click", () => {
        setTheme(dot.dataset.theme);
      });
    });

    // SMOOTH SCROLL
    document.querySelectorAll("[data-scroll]").forEach(el => {
      el.addEventListener("click", () => {
        const targetSel = el.getAttribute("data-scroll");
        const target = document.querySelector(targetSel);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // FADE-IN ON SCROLL
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    document.querySelectorAll(".fade-in").forEach(sec => {
      observer.observe(sec);
    });

    // CONTACT FORM -> MAILTO
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      if (!name || !email || !message) {
        alert("Please fill all fields before sending.");
        return;
      }
      const to = "ramkumarsrinivasan5@gmail.com"; // change to your real email
      const subject = encodeURIComponent("Portfolio contact from " + name);
      const bodyText =
        "Name: " + name + "\\nEmail: " + email + "\\n\\nMessage:\\n" + message;
      window.location.href =
        "mailto:" + to + "?subject=" + subject + "&body=" + encodeURIComponent(bodyText);
    });
