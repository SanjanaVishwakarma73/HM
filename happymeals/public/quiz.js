// Correct answers
const answers = {
  q1: "Pizza",
  q2: "Fast Food",
  q3: "Sunday",
  q4: "🍔",
  q5: "Free Meal"
};

// Check if today is Sunday
function isSunday() {
  const today = new Date().getDay();
  return today === 0; // 0 = Sunday
}

// Restrict quiz to Sunday only
window.addEventListener("DOMContentLoaded", () => {
  if (!isSunday()) {
    document.body.innerHTML = `
      <h1 style="text-align:center; margin-top:100px;">
        ⏳ Free Meal Quiz is only available on Sunday!
      </h1>
    `;
  }
});

// Quiz submit logic
document.getElementById("quiz-form").addEventListener("submit", function(e) {
  e.preventDefault();

  // Prevent multiple attempts
  if (localStorage.getItem("quizPlayed")) {
    alert("You already participated in this week's contest!");
    return;
  }

  let score = 0;
  const formData = new FormData(this);

  for (let [key, value] of formData.entries()) {
    if (answers[key] === value) {
      score++;
    }
  }

  const resultDiv = document.getElementById("result");

  if (score >= 3) {
    resultDiv.innerHTML = `
      <h2 style="color:green;">🎉 Congratulations!</h2>
      <p>You scored ${score}/5</p>
      <h3>🥳 You Won a FREE MEAL Coupon!</h3>
    `;
    localStorage.setItem("freeMealWinner", "true");
  } else {
    resultDiv.innerHTML = `
      <h2 style="color:red;">😢 Better Luck Next Time!</h2>
      <p>Your Score: ${score}/5</p>
    `;
  }

  // Mark quiz as played
  localStorage.setItem("quizPlayed", "true");
});
