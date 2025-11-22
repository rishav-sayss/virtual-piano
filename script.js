let btn = document.querySelectorAll(".btn");
let blackkey = document.querySelectorAll(".blackey")
let hidenames = document.querySelector(".hide-names")
let button = document.querySelector("button")
let span = document.querySelectorAll("span")
let audios = [
    new Audio("Audio/29.mp3"),
    new Audio("Audio/36.mp3"),
    new Audio("Audio/41.mp3"),
    new Audio("Audio/48.mp3"),
    new Audio("Audio/53.mp3"),
    new Audio("Audio/60.mp3"),
    new Audio("Audio/64.mp3"),
    new Audio("Audio/65.mp3"),
    new Audio("Audio/69.mp3"),
    new Audio("Audio/72.mp3"),
    new Audio("Audio/77.mp3"),
    new Audio("Audio/79.mp3"),
    new Audio("Audio/84.mp3"),
    new Audio("Audio/96.mp3"),
    new Audio("Audio/48.mp3"),
    new Audio("Audio/53.mp3"),
    new Audio("Audio/60.mp3"),
    new Audio("Audio/64.mp3"),
    new Audio("Audio/69.mp3")
];

btn.forEach((val, index) => {
    val.addEventListener("click", () => {
        audios[index].currentTime = 0;
        audios[index].play()
    })
    val.classList.add("active")
    setTimeout(() => {
        val.classList.remove("active")
    }, 200)
})
let innersound = [
    new Audio("Audio/28.mp3"),
    new Audio("Audio/30.mp3"),
    new Audio("Audio/31.mp3"),
    new Audio("Audio/32.mp3"),
    new Audio("Audio/33.mp3"),
    new Audio("Audio/34.mp3"),
    new Audio("Audio/35.mp3"),
    new Audio("Audio/42.mp3"),
    new Audio("Audio/43.mp3"),
    new Audio("Audio/44.mp3"),
]
blackkey.forEach((val, index) => {
    val.addEventListener("click", (e) => {
        e.stopPropagation();  // <-- yeh bubble ko rok dega
        innersound[index].currentTime = 0;
        innersound[index].play()
        val.classList.add("active")
        setTimeout(() => {
            val.classList.remove("active")
        }, 200)
    })
})

let isHidden = false; // toogle ese krte he

hidenames.addEventListener("click", () => {
    if(!isHidden){
        span.forEach((val) => val.innerHTML = "");
        isHidden = true;
    }else{
        span.forEach((val) => val.innerHTML = val.dataset.text);
        isHidden = false;
    }
   button.innerHTML = isHidden === true ? "show names" :"hidenames"
});


