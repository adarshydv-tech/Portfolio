// ===== SELECT =====
const container = document.querySelector(".mascot-container");
const reveal = document.getElementById("revealImg");
const cursor = document.querySelector(".cursor");

let moveTimeout;

// ===== CURSOR FOLLOW (ALWAYS MOVE BUT HIDDEN) =====
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// ===== MASCOT REVEAL + CONDITIONAL GLOW =====
container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // 🔥 REVEAL EFFECT
  const mask = `radial-gradient(circle 200px at ${x}px ${y}px,
    black 0%,
    rgba(0,0,0,0.9) 40%,
    transparent 70%)`;

  reveal.style.webkitMaskImage = mask;
  reveal.style.maskImage = mask;

  // 🔥 GLOW ON ONLY NOW
  cursor.style.opacity = "1";

  clearTimeout(moveTimeout);
  moveTimeout = setTimeout(() => {
    cursor.style.opacity = "0"; // stop moving → OFF
  }, 80);
});

// ===== LEAVE → EVERYTHING OFF =====
container.addEventListener("mouseleave", () => {
  const reset = `radial-gradient(circle 0px at 50% 50%, black 0%, transparent 100%)`;

  reveal.style.webkitMaskImage = reset;
  reveal.style.maskImage = reset;

  cursor.style.opacity = "0"; // force OFF
});

// ===== SCROLL ANIMATION =====
const about = document.querySelector(".about");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.8;
  const top = about.getBoundingClientRect().top;

  if (top < trigger) {
    about.classList.add("show");
  }
});
// ===== TECH STACK ANIMATION =====
document.querySelectorAll(".logo-row").forEach(row => {

  const icons = row.dataset.list.split(",").map(i => i.trim());
  const items = row.querySelectorAll(".logo-item");

  let index = 0;
  let interval;

  function update() {
    index++;

    items.forEach((el, i) => {
      const iconClass = icons[(index + i) % icons.length];

      // direct replace (NO FADE FIRST)
      el.className = "logo-item " + iconClass;

      // then animation
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";

      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateX(0)";
      }, 50);
    });
  }

  interval = setInterval(update, 3000);

  row.addEventListener("mouseenter", () => clearInterval(interval));
  row.addEventListener("mouseleave", () => {
    interval = setInterval(update, 3000);
  });

});

// ===== EMAILJS INIT =====
(function () {
  emailjs.init("0spkY10h_zNJNvUEs");
})();

// ===== CONTACT FORM =====
const form = document.getElementById("contact-form");
const msg = document.getElementById("success-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm("service_5cmov9g", "template_a7qbixd", this)
    .then(() => {

      // SUCCESS MESSAGE
      msg.innerText = "Message Sent Successfully ✅";
      msg.style.opacity = "1";

      // FORM RESET
      form.reset();

      // 10 sec baad message hide
      setTimeout(() => {
        msg.style.opacity = "0";
      }, 10000);

    })
    .catch(() => {

      // ERROR MESSAGE
      msg.innerText = "Something went wrong ❌";
      msg.style.opacity = "1";

      setTimeout(() => {
        msg.style.opacity = "0";
      }, 10000);

    });
});