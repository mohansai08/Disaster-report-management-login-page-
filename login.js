document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }

    // Later we'll connect this to the backend & JWT
    console.log("Login attempt:", { email, password });

    // Temporary redirect (simulate login)
    window.location.href = "landing.html";
});
// login.js - robust redirect handler for both login and signup pages
document.addEventListener("DOMContentLoaded", function () {
  console.log("login.js loaded");

  // Find all forms on the page
  const forms = Array.from(document.getElementsByTagName("form"));
  if (!forms.length) {
    console.log("No forms found on this page.");
    return;
  }

  forms.forEach(form => {
    // Collect input types / names to determine form type
    const inputs = Array.from(form.querySelectorAll("input"));
    const inputNames = inputs.map(i => (i.name || i.type || "").toLowerCase());

    const hasEmail = inputs.some(i => i.type === "email" || (i.name && i.name.toLowerCase().includes("email")));
    const passwordCount = inputs.filter(i => i.type === "password" || (i.name && i.name.toLowerCase().includes("password"))).length;
    const hasFullName = inputs.some(i => (i.name && i.name.toLowerCase().includes("name")) || i.placeholder?.toLowerCase().includes("name"));

    // Heuristics:
    // - Login form: has 1 password input & an email input (typical)
    // - Signup form: has >=2 password inputs (password + confirm) or has full name
    const looksLikeSignup = passwordCount >= 2 || hasFullName;
    const looksLikeLogin = !looksLikeSignup && hasEmail && passwordCount === 1;

    if (looksLikeLogin || looksLikeSignup) {
      form.addEventListener("submit", function (e) {
        e.preventDefault(); // prevent actual POST
        console.log(`${looksLikeSignup ? "Signup" : "Login"} form intercepted - redirecting to landing.html`);
        // Optional: small delay to simulate processing then redirect
        window.location.href = "landing.html";
      });
      console.log("Attached submit handler to form (login/signup heuristics matched).");
    } else {
      // If neither heuristic matches, we still attach a safe handler only on pages where we know we want to redirect:
      // If current pathname includes "login" or "signup" attach handler as fallback
      const path = (window.location.pathname || "").toLowerCase();
      if (path.includes("login") || path.includes("signup")) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          console.log("Fallback handler: redirecting to landing.html");
          window.location.href = "landing.html";
        });
        console.log("Fallback handler attached (path-based).");
      } else {
        console.log("Form did not match login/signup heuristics and path is not login/signup. No handler attached.");
      }
    }
  });
});
