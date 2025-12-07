// Product Details Page Script

function changeImage(src) {
  document.getElementById("mainImage").src = src;
}

const liveColorPicker = document.getElementById("liveColorPicker");
const mainImage = document.getElementById("mainImage");

liveColorPicker.addEventListener("input", () => {
  const pickedColor = liveColorPicker.value;
  mainImage.style.filter = `drop-shadow(0 0 25px ${pickedColor})`;
});

console.log("Product Details Page Loaded");
