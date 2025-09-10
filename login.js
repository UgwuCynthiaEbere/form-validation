const form = document.getElementById("form");
const firstnameInput = document.getElementById("firstname");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop page reload

  const firstname = firstnameInput.value.trim();
  const password = passwordInput.value.trim();

  // ✅ Get stored signup values (don’t comment these out)
  const storedName = localStorage.getItem("firstname");
  const storedPass = localStorage.getItem("password");

  // Check if fields are empty
  if (!firstname || !password) {
    alert("⚠️ Please enter both fields.");
    return;
  }

  // Validate login
  if (firstname === storedName && password === storedPass) {
    alert("✅ Login successful!");
    window.location.href =
      "https://www.pexels.com/photo/serene-beach-day-in-naples-florida-33686265/"; // go to your main site
  } else {
    alert("❌ Invalid First Name or Password.");
  }
});
