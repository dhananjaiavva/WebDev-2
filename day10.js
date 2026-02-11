/*function handleClick(){
    const btn=document.getElementById("button");
    btn.textContent = "DON'T";
    btn.style.color = "aqua";
}*/

function handleClick() {
    const section = document.createElement("section").textContent = "Badminton"
    const image = document.createElement("img");

    image.setAttribute('src', "https://static0.srcdn.com/wordpress/wp-content/uploads/2024/05/blue-box-shonen-jump-anime-taiki-inomata-playing-badminton.jpg?q=49&fit=contain&w=750&h=422&dpr=2");
    image.setAttribute('alt', "Blue Box");
    document.getElementById("span").append(image)
    document.getElementById("span").append(section)
    
    image.style.width = "200px"
}