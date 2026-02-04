const newParagraph = document.createElement("p");
newParagraph.textContent = "This is dynamically created Paragraph.";
console.log(newParagraph);

const container = document.getElementById("container");
container.appendChild(newParagraph);

const rev = document.querySelector("#container p").remove();

const image = document.createElement("img");
image.setAttribute("src","https://assets.cntraveller.in/photos/60b9f49adb1b6a2d639cedaa/16:9/w_1024%2Cc_limit/Japan-Cherry-Blossoms%25252C-123rf.jpg");
image.setAttribute("alt" , "CHERRY BLOSSOM");
const gallery = document.getElementById("pic");
pic.appendChild(image);