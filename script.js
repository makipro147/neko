
const nombrePersona = "ACA METES EL NOMBRE MONGOL"; 
const textoFrase = "Tus momentos de luz siempre florecen";
document.getElementById('titulo').textContent = `Para ${nombrePersona}`;
document.getElementById('frase').textContent = textoFrase;
// Control de música, PARA EL BOTON
const btnMusica = document.getElementById('btnMusica');
const musica = document.getElementById('musica');
let reproduciendo = false;


btnMusica.addEventListener('click', () => {
    if (reproduciendo) {
        musica.pause();
        btnMusica.classList.remove('reproduciendo');
        btnMusica.querySelector('.texto').textContent = 'Reproducir Música';
        btnMusica.querySelector('.icono').textContent = '🎵';
    } else {
        musica.play().catch(e => {
            console.log('Error al reproducir:', e);
            alert('Asegúrate de tener un archivo "cancion.mp3" en la carpeta raíz');
        });
        btnMusica.classList.add('reproduciendo');
        btnMusica.querySelector('.texto').textContent = 'Pausar Música';
        btnMusica.querySelector('.icono').textContent = '⏸️';
    }
    reproduciendo = !reproduciendo;
});

function crearFlor() {
    const jardin = document.getElementById('jardin');
    const flor = document.createElement('div');
    flor.className = 'flor';

    const colores = ['rosa', 'roja', 'azul', 'amarilla', 'morada'];
    flor.classList.add(colores[Math.floor(Math.random() * colores.length)]);

    flor.style.left = Math.random() * window.innerWidth + 'px';
    flor.style.animationDelay = Math.random() * 2 + 's';


    const tallo = document.createElement('div');
    tallo.className = 'tallo';

    const hoja1 = document.createElement('div');
    hoja1.className = 'hoja';
    hoja1.style.bottom = '30px';
    hoja1.style.left = '-10px';
    hoja1.style.transform = 'rotate(-45deg)';
    const hoja2 = document.createElement('div');
    hoja2.className = 'hoja';
    hoja2.style.bottom = '60px';
    hoja2.style.right = '-10px';
    hoja2.style.transform = 'rotate(135deg)';

    for (let i = 0; i < 6; i++) {
        const petalo = document.createElement('div');
        petalo.className = 'petalo';
        petalo.style.transform = `rotate(${i * 60}deg)`;
        petalo.style.top = '-15px';
        petalo.style.left = '50%';
        petalo.style.marginLeft = '-15px';
        flor.appendChild(petalo);
    }

    const centro = document.createElement('div');
    centro.className = 'centro';
    flor.appendChild(centro);

    flor.appendChild(tallo);
    flor.appendChild(hoja1);
    flor.appendChild(hoja2);
    jardin.appendChild(flor);
    return flor; 
}


for (let i = 0; i < 15; i++) {
    setTimeout(() => {
        const flor = crearFlor();
        if (i < 5) { 
            flor.style.animation = 'none';
            flor.style.bottom = '0';
        }
    }, i * 200);
}


setInterval(() => {
    if (document.querySelectorAll('.flor').length < 25) crearFlor();
}, 3000);