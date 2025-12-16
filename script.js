document.addEventListener("DOMContentLoaded", () => {
  
  
  const colorBox = document.getElementById("couleurBox");
  const button = document.getElementById("changerCouleurBtn");

  
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  
  button.addEventListener("click", () => {
    colorBox.style.backgroundColor = getRandomColor();
  });

});
