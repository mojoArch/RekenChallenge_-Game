const baan = document.getElementById('baan');
const speler = document.getElementById('speler');
const startKnop = document.getElementById('start-race');

const baanLengte = baan.getTotalLength();

let afstand = 0;
let vorigeTijd = null;

const snelheid = 80;

function plaatsAuto() {
    const punt = baan.getPointAtLength(afstand);
    const volgendPunt = baan.getPointAtLength(
        (afstand + 1) % baanLengte
    );
    const hoek = Math.atan2(
        volgendPunt.y - punt.y,
        volgendPunt.x - punt.x
    ) * 180 / Math.PI;
    
    speler.setAttribute(
        'transform',
        `translate(${punt.x} ${punt.y}) rotate(${hoek})`
    );
}

function rijden(tijd) {
    if (vorigeTijd === null) {
        vorigeTijd = tijd;
    }
    const seconden = Math.min((tijd - vorigeTijd) / 1000, 0.1 );
    vorigeTijd = tijd;

    afstand = Math.min(
        afstand + snelheid * seconden, 
        baanLengte
    );
    plaatsAuto();

    if(afstand < baanLengte) {
        requestAnimationFrame(rijden);
    } else {
        startKnop.disabled = false;
        startKnop.textContent = 'Opniew :0';
    }
}

speler.setAttribute(
    'transform',
    'translate(400 490) rotate(180)'
);
startKnop.addEventListener('click', function () {
    afstand = 0;
    vorigeTijd = null;
    startKnop.disabled = true;
    startKnop.textContent = 'Ladies en Gentlemen, een momentje aub';
     
plaatsAuto();
requestAnimationFrame(rijden);
});







