const patterns = ["cookie.png", "tree.png", "snowflakes.png"];
const quotes = [
    "С новым годом!",
    "Ещё есть время заворить чай",
    "Готов к длинным очередям в магазине?",
    "Frank Sinatra - Jingle Bells",
    ":D"
]

let playState = false;

function setListeners(){
            document.getElementById('redgreen').addEventListener('click', changeTheme);
            document.getElementById('audio').addEventListener('click', playStop);
            document.getElementById("snow-icon").addEventListener('click', dropMenu);
            document.querySelector(".icon-up").addEventListener('click', noChristmas);

            const random = getRandomInt(0, quotes.length-1);
            document.getElementById("description").textContent = quotes[random];
        }
function giftScript(startDeg, midDeg){
    // const sfx = document.getElementById("jingle");
    const sfx = document.createElement("audio");
    sfx.src = "jingle.mp3";
    const giftTransform = [
        { transform: `rotateZ(${startDeg}deg)` },
        { transform: `rotateZ(${midDeg}deg)`, offset: 0.5 },
        { transform: `rotateZ(${startDeg}deg)` },
    ]
    const giftTiming = {
        duration: 1000,
        iteration: 1,
        fill: 'forwards',
        direction: "alternate",
        easing: "ease-in-out",
    }
    const gift = event.target;
    gift.animate(giftTransform, giftTiming);
    sfx.play();
}
function changeTheme(){
    const red = "rgb(223, 25, 25)";
    const green = "rgb(20, 178, 20)";
    const changeT = document.querySelectorAll('.change-theme');
    for (const element of changeT) {
        if(element.style.backgroundColor !== red){
            element.style.backgroundColor = red;
            document.querySelector("header").style.backgroundImage = `url("header-bg.png")`;
        }
        else{
            element.style.backgroundColor = green;
            document.querySelector("header").style.backgroundImage = `url("green-header.png")`;
        }   
    }
}
function playStop(){
    const audio = document.getElementById("bells")
    const audioButton = document.getElementById("audio");
    if(!playState){
        audio.play();
    }
    else{
        audio.pause();
    }
    playState = !playState;
    audioButton.textContent = `Music play: ${playState ? "OFF" : "ON"}`;
}
function dropMenu(){
    const menu = document.getElementById("drop-menu");
    const menuProperties = [
        {transform: "translateY(-10px)", opacity: "0", },
        {transform: "translateY(0px)", opacity: "1", }
    ]
    const menuTiming = {
        duration: 1000,
        iterations: 1,
        fill: "forwards",
    }
    if (menu.style.display === "none") {
        menu.style.display = "block";
        menu.animate(menuProperties, menuTiming);
    }
    else{
        menu.style.display = "none";
    }
}
function setPattern(index){
    document.body.style.backgroundImage = `url("${patterns[index]}")`;
    dropMenu();
}
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function noChristmas(){
    const presents = document.querySelectorAll(".present");
    if(presents[0].style.display === "none"){
        event.target.src = "no.png"
        for (const element of presents) {
            element.style.display = "inline-block";
        }
    }
    else{
        event.target.src = "gift.png"
        for (const element of presents) {
            element.style.display = "none";
        }
    }
}
