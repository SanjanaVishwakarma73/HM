// Wait for DOM to fully load
document.addEventListener("DOMContentLoaded", () => {

  // Show animated toast message
  function showToast(message, isError = false) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;

    // Change color if error
    toast.style.background = isError ? "#e53935" : "#4CAF50";

    // Show animation
    toast.classList.add("show");

    // Hide after 3 seconds
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  const form = document.getElementById("contactForm");

  if (!form) return; // safety check

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      showToast("⚠ Please fill all fields!", true);
      return;
    }

    try {
      const res = await fetch("/api/feedback/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
      });

      if (!res.ok) {
        throw new Error("Failed to submit feedback");
      }

      // 🎉 Animated Success Toast (NO ALERT)
      showToast("🎉 Message sent successfully! We will contact you soon.");

      // Reset form
      form.reset();

    } catch (error) {
      console.error("Feedback Error:", error);
      showToast("❌ Something went wrong. Try again!", true);
    }
  });

});
