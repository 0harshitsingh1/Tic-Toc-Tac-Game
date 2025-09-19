const bodyEl = document.querySelector("body");

bodyEl.addEventListener("mousemove", (event) => {

  //It takes the mouse’s position (xPos, yPos).
  const xPos = event.offsetX;
  const yPos = event.offsetY;
  
  //Creates a new <span> at that spot.
  const spanEl = document.createElement("span");
  spanEl.style.left = xPos + "px";
  spanEl.style.top = yPos + "px";

  //Gives it a random size.
  const size = Math.random() * 100;
  spanEl.style.width = size + "px";
  spanEl.style.height = size + "px";
  bodyEl.appendChild(spanEl);

  //After 3 seconds, that shape disappears.
  setTimeout(() => {
    spanEl.remove();
  }, 3000);
});