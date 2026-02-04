const newParagraph = document.createElement("p");
newParagraph.textContent = "This is dynamically created Paragraph.";
console.log(newParagraph);

const container = document.getElementById("container");
container.appendChild(newParagraph);

const rev = document.querySelector("#container p").remove();