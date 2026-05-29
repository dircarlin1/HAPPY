const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {


const x = Math.random() * (window.innerWidth - 120);
const y = Math.random() * (window.innerHeight - 60);

noBtn.style.position = "absolute";
noBtn.style.left = x + "px";
noBtn.style.top = y + "px";


});

document.getElementById("yes").addEventListener("click", () => {
showPage(2);
});

function showPage(page){


document
    .querySelectorAll(".page")
    .forEach(p => p.classList.remove("active"));

document
    .getElementById("page" + page)
    .classList.add("active");

if(page === 4){
    createHearts();
}

}

const photos = document.querySelectorAll(".gallery img");

const texts = [
"ini kita pake baju couple nonton bioskop🥹",
"kamu lucu banget disini mei❤️",
"ini kamu waktu seneng ada foto yang bagus✨",
"ini adalah foto terbaik kita  💕",
"kenangan yang gak akan pernah aku lupain 🎂"
];

let currentPhoto = 0;

function nextPhoto(){

photos[currentPhoto].classList.remove("active-photo");

currentPhoto++;

if(currentPhoto >= photos.length){
    showPage(3);
    return;
}

photos[currentPhoto].classList.add("active-photo");

document.getElementById("galleryText").innerText =
    texts[currentPhoto];

}

function createHearts(){

for(let i = 0; i < 50; i++){

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);
}


}
