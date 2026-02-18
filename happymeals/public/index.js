document.addEventListener("DOMContentLoaded", function () {
  const day = new Date().getDay(); // 0 = Sunday

  const bannerBtn = document.getElementById("banner-btn");
  const bannerSubtitle = document.getElementById("banner-subtitle");
  const bannerLink = document.getElementById("banner-link");
  const quizLinkNav = document.getElementById("quiz-link");
  const topBanner = document.getElementById("quiz-banner");

  // Banner should always be visible (no display hide)

  if (day === 0) {
    // 🎉 Sunday - Contest Active
    bannerSubtitle.innerText = "Live Now 🎉";
    bannerBtn.innerText = "Play & Win 🍔";
    bannerBtn.style.background = "#4CAF50";
    bannerBtn.style.color = "white";

    // Show navbar quiz link
    if (quizLinkNav) {
      quizLinkNav.style.display = "inline-block";
    }

    // Show top banner also on Sunday
    if (topBanner) {
      topBanner.style.display = "block";
    }

    // Enable quiz link
    bannerLink.href = "/quiz";

  } else {
    // ⏳ Monday–Saturday (Banner visible but quiz locked)
    bannerSubtitle.innerText = "Every Sunday";
    bannerBtn.innerText = "Starts Sunday ⏳";

    // Disable quiz access before Sunday
    bannerLink.addEventListener("click", function (e) {
      e.preventDefault();
      alert("🎁 Free Meal Contest is available only on Sunday!");
    });
  }
});
