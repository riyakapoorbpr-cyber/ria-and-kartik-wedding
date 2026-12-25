const wishButton = document.getElementById("wishButton");
const wishToast = document.getElementById("wishToast");

wishButton.addEventListener("click", () => {
  wishToast.classList.add("show");
  wishButton.innerHTML = 'Love sent <span aria-hidden="true">♥</span>';

  window.setTimeout(() => {
    wishToast.classList.remove("show");
  }, 2600);
});
