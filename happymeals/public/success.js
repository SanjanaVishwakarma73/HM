function generateOrderId() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return "HM" + randomNum;
}

document.addEventListener("DOMContentLoaded", () => {
  const orderIdElement = document.getElementById("order-id");
  const savedOrderId = localStorage.getItem("orderId");

  if (savedOrderId) {
    orderIdElement.innerText = savedOrderId;
    localStorage.removeItem("orderId");
  } else {
    orderIdElement.innerText = generateOrderId();
  }
});
