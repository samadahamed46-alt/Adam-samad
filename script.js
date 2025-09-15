// Contact form message simulation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.querySelector(".form-message").textContent = "✅ Your message has been sent successfully!";
    this.reset();
  });