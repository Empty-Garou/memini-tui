// ==========================
// MEMINI TUI
// Script by ChatGPT
// ==========================

// ---------- Загрузка ----------

window.addEventListener("load", () => {

    const loader = document.querySelector(".loading-screen");

    if (loader) {

        setTimeout(() => {

            loader.style.display = "none";

        }, 2300);

    }

});

// ---------- Музыка (продолжается между страницами) ----------

const music = document.getElementById("bgMusic");

const MUSIC_KEY = "memini_music_playing";
const TIME_KEY = "memini_music_time";

function setToggleButtonsState(isPlaying){

    document.querySelectorAll(".music-toggle").forEach(btn=>{

        btn.classList.toggle("is-playing", isPlaying);

        if(btn.dataset.big === "true"){

            btn.innerHTML = isPlaying ? "🎵 Музыка играет" : "🎵 Включить музыку";

        } else {

            btn.innerHTML = isPlaying ? "🎶" : "🎵";

        }

    });

}

function toggleMusic(){

    if(!music) return;

    if(music.paused){

        music.play().then(()=>{

            localStorage.setItem(MUSIC_KEY,"1");

            setToggleButtonsState(true);

        }).catch(()=>{});

    } else {

        music.pause();

        localStorage.setItem(MUSIC_KEY,"0");

        setToggleButtonsState(false);

    }

}

if(music){

    // восстанавливаем позицию, если она была сохранена
    const savedTime = parseFloat(localStorage.getItem(TIME_KEY));

    if(!isNaN(savedTime)){

        music.currentTime = savedTime;

    }

    // если на предыдущей странице музыка играла — продолжаем автоматически
    if(localStorage.getItem(MUSIC_KEY) === "1"){

        music.play().then(()=>{

            setToggleButtonsState(true);

        }).catch(()=>{

            // браузер заблокировал автоплей — покажем кнопку как выключенную,
            // следующий клик пользователя снова запустит музыку
            setToggleButtonsState(false);

        });

    } else {

        setToggleButtonsState(false);

    }

    // сохраняем текущую позицию, пока играет музыка
    music.addEventListener("timeupdate", () => {

        localStorage.setItem(TIME_KEY, music.currentTime);

    });

    document.querySelectorAll(".music-toggle").forEach(btn=>{

        btn.addEventListener("click", toggleMusic);

    });

}

// ---------- Переход ----------

const startButton = document.getElementById("startButton");

if (startButton) {

    startButton.onclick = () => {

        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "journey.html";

        },1000);

    };

}

// ---------- Письмо ----------

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");

if(openLetter && letter){

    openLetter.onclick=()=>{

        openLetter.style.display="none";

        letter.style.display="block";

        typeLetter();

    }

}

// ---------- Печать текста ----------

function typeLetter(){

    const paragraphs=document.querySelectorAll(".letter p");

    paragraphs.forEach(p=>{

        const text=p.innerHTML;

        p.innerHTML="";

        let i=0;

        const timer=setInterval(()=>{

            p.innerHTML+=text.charAt(i);

            i++;

            if(i>=text.length){

                clearInterval(timer);

            }

        },22);

    });

}

// ---------- Сердечки ----------

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.className="floating-heart";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(15+Math.random()*25)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}

setInterval(createHeart,900);

// ---------- Падающие лепестки ----------

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=(14+Math.random()*12)+"px";

    petal.style.animationDuration=(8+Math.random()*6)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },14000);

}

setInterval(createPetal,800);

// ---------- Плавное появление ----------

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("fade-up");

        }

    });

});

document.querySelectorAll(".glass,.letter,.gallery,.support-card").forEach(item=>{

    observer.observe(item);

});

// ---------- Галерея ----------

const images=document.querySelectorAll(".gallery img");

images.forEach(image=>{

    image.onclick=()=>{

        const bg=document.createElement("div");

        bg.style.position="fixed";

        bg.style.inset="0";

        bg.style.background="rgba(0,0,0,.9)";

        bg.style.display="flex";

        bg.style.justifyContent="center";

        bg.style.alignItems="center";

        bg.style.zIndex="9999";

        const img=document.createElement("img");

        img.src=image.src;

        img.style.maxWidth="90%";

        img.style.maxHeight="90%";

        img.style.borderRadius="20px";

        bg.appendChild(img);

        document.body.appendChild(bg);

        bg.onclick=()=>bg.remove();

    }

});

// ---------- Параллакс ----------

document.addEventListener("mousemove",(e)=>{

    const moon=document.querySelector(".moon");

    if(!moon)return;

    let x=(e.clientX/window.innerWidth-.5)*20;

    let y=(e.clientY/window.innerHeight-.5)*20;

    moon.style.transform=`translate(${x}px,${y}px)`;

});

// ---------- Конец ----------

console.log("Memini tui ❤️");