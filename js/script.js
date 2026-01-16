document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const country = document.getElementById("country").value.trim();
  const visa = document.getElementById("visa").value.trim();
  // Email pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Phone pattern (10 digits)
  const phonePattern = /^[0-9]{10}$/;

  // Validation
  if (name === "") {
    alert("Please enter your full name.");
    return;
  }
  if (subject === "") {
    alert("Please enter the subject.");
    return;
  }
  if (country === "") {
    alert("Please enter your country.");
    return;
  }
  if (visa === "") {
    alert("Please enter the visa type.");
    return;
  }

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!phonePattern.test(phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  if (message === "") {
    alert("Please enter your message.");
    return;
  }

  // Success
  alert("Thank you! Your message has been submitted successfully.");

  // Reset form
  document.getElementById("contactForm").reset();
});