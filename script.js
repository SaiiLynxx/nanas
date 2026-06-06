const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const noTexts = [
    "Tidak Mau Ah",
    "Yakin Nih?",
    "Beneran?",
    "Pikir Lagi 😭",
    "Jangan Dong 🥺",
    "Klik Yang Iya Aja ❤️"
];

let textIndex = 0;
let yesScale = 1;
let noScale = 1;

function moveNoButton(e){

    if(e){
        e.preventDefault();
    }

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    if(textIndex < noTexts.length - 1){
        textIndex++;
        noBtn.textContent = noTexts[textIndex];
    }

    if(noScale > 0.4){
        noScale -= 0.1;
        noBtn.style.transform = `scale(${noScale})`;
    }

    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", () => {

document.body.innerHTML = `
<div style="
    min-height:100vh;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    text-align:center;
    padding:20px;
">

<img src="KOMCENG.jpeg"
style="
width:220px;
max-width:80vw;
border-radius:15px;
margin-bottom:20px;
">

<h1 style="
color:#ff1493;
font-family:Arial;
">
YESSS YESSS YESSS ❤️ <br>
I'M YOURS NOWWNASKDMWADAKSJDKAWKDADMASIDASA :3
</h1>

</div>
`;

});