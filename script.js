let toggleDiv = document.getElementById("toggleDiv");
let heading = document.querySelectorAll("h1");
let circle = document.getElementById("circle");
let body=document.querySelector("body");
toggleDiv.addEventListener("click", () => {
  if (toggleDiv.style.justifyContent === "end") {
    toggleDiv.style.backgroundColor = "white";
    circle.style.backgroundColor = "black";
    body.style.backgroundColor = "black";
    heading.forEach((heading) => {
      heading.style.color = "white";
    });
    toggleDiv.style.justifyContent = "start";
  } else {
    toggleDiv.style.backgroundColor = "black";
    body.style.backgroundColor = "white";
    heading.forEach((heading) => {
      heading.style.color = "black";
      
    });
    circle.style.backgroundColor = "white";
    toggleDiv.style.justifyContent = "end";
  }
});
