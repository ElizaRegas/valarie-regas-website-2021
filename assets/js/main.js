// The page works without this file, apart from sending the contact form.

const nav = document.getElementById("site-nav");
const media = nav.querySelector(".media");
const header = document.querySelector(".site-header");

// Solid header once the page has scrolled.
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Close the mobile menu after choosing a link, or when growing past the mobile layout.
const closeMenu = () => {
  if (nav.matches(":popover-open")) nav.hidePopover();
};
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
    media.open = false;
  }
});
matchMedia("(min-width: 56.3125em)").addEventListener("change", closeMenu);

// Close the Media dropdown with Escape or a click elsewhere.
document.addEventListener("click", (event) => {
  if (!media.contains(event.target)) media.open = false;
});
media.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && media.open) {
    event.preventDefault();
    media.open = false;
    media.querySelector("summary").focus();
  }
});

// Contact form, sent through the EmailJS account the site already used.
// These identifiers are public by design; EmailJS expects them in the browser.
const EMAILJS = {
  service_id: "gmail",
  template_id: "Template1027",
  user_id: "user_Tpz2raJQqzHJ9GS3cShGu",
};

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const button = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;

  const { website, ...fields } = Object.fromEntries(new FormData(form));
  if (website) return;

  button.disabled = true;
  status.className = "form-status";
  status.textContent = "Sending…";

  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...EMAILJS, template_params: fields }),
    });
    if (!response.ok) throw new Error(`EmailJS responded ${response.status}`);
    form.reset();
    status.classList.add("is-success");
    status.textContent = "Thanks! Your message is on its way.";
  } catch (error) {
    console.error(error);
    status.classList.add("is-error");
    status.textContent = "Sorry, that didn’t send. Your message is still here, so please try again.";
  } finally {
    button.disabled = false;
  }
});
