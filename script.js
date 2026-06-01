const letras = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

const roscoContainer = document.getElementById('rosco');
const totalLetras = letras.length;


const centroRosco = 500;
const radio = 380;      
const mitadLetra = 35;   

let indiceActual = 0; 
let juegoIniciado = false; 
let juegoTerminado = false; 

const sonidoAcierto = new Audio('https://www.myinstants.com/media/sounds/acierto-pasapalabra.mp3');
sonidoAcierto.volume = 0.6;

let player;

window.onYouTubeIframeAPIReady = function() {
    const ytDiv = document.createElement('div');
    ytDiv.id = 'yt-player';
    ytDiv.style.display = 'none'; 
    document.body.appendChild(ytDiv);

    player = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: 'azUGBqXNhoQ', 
        playerVars: {
            'playsinline': 1,
            'controls': 0,
            'disablekb': 1
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    player.setVolume(25);
}

letras.forEach((letra, i) => {
    const div = document.createElement('div');
    div.classList.add('letra');
    div.innerText = letra;
    div.id = `letra-${i}`;

    const angulo = (i * 2 * Math.PI / totalLetras) - (Math.PI / 2);
    
    const x = centroRosco + radio * Math.cos(angulo) - mitadLetra; 
    const y = centroRosco + radio * Math.sin(angulo) - mitadLetra; 

    div.style.left = `${x}px`;
    div.style.top = `${y}px`;

    roscoContainer.appendChild(div);
});

actualizarLetraActiva();

document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault(); 

        if (juegoTerminado) return;

        if (!juegoIniciado) {
            if (player && typeof player.playVideo === 'function') {
                player.playVideo();
            }
            juegoIniciado = true;
        }

        sonidoAcierto.currentTime = 0; 
        sonidoAcierto.play().catch(e => console.log("Cargando sonido acierto..."));

        const letraActual = document.getElementById(`letra-${indiceActual}`);
        letraActual.classList.add('acertada');
        letraActual.classList.remove('activa');

        indiceActual = (indiceActual + 1) % totalLetras;

        actualizarLetraActiva();
    }
});

function actualizarLetraActiva() {
    const proximaLetra = document.getElementById(`letra-${indiceActual}`);
    
    if (!proximaLetra.classList.contains('acertada')) {
        proximaLetra.classList.add('activa');
    } else {
        juegoTerminado = true;
        
        if (player && typeof player.pauseVideo === 'function') {
            player.pauseVideo();
        }
        
        document.querySelector('.instrucciones').innerHTML = "<strong>¡Rosco Completado! 🎉</strong>";
    }
}

const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);