const baan = document.getElementById('baan');
const startKnop = document.getElementById('start-race');
const baanLengte = baan.getTotalLength()
const RaceStatus = document.getElementById('race-status');
const somTekst = document.getElementById('som');
const antwoordVeld = document.getElementById('antwoord');
const controleerKnop = document.getElementById('controleer');
const feedback = document.getElementById('feedback');

let juistAntwoord = 14;
let raceActief = false;
let boostTot = 0;


const autos = [
    {
        element: document.getElementById('speler'),
        naam: ('jij'),
        snelheid: 65,
        startAfstand: 0,
        afstand: 0,
        zijwaarts: 20
    },
    {
        naam: ('tegenstander 1'),
        element: document.getElementById('tegenstander-1'),
        snelheid: 75,
        startAfstand: 0,
        afstand: 0,
        zijwaarts: -20,
    },
    {
        naam: ('tegenstander 2'),
        element: document.getElementById('tegenstander-2'),
        snelheid: 78,
        startAfstand: -60,
        afstand: -60,
        zijwaarts: 20
    },
    {
        naam: ('tegenstander 3'),
        element: document.getElementById('tegenstander-3'),
        snelheid: 73,
        startAfstand: -60,
        afstand: -60,
        zijwaarts: -20
    }

];

let vorigeTijd = null;
function plaatsAuto(auto) {
    const positie = (
        (auto.afstand % baanLengte) + baanLengte
    ) % baanLengte;

    const punt = baan.getPointAtLength(positie);
    const volgendPunt = baan.getPointAtLength(
        (positie + 1) % baanLengte
    );

    const hoek = Math.atan2(
        volgendPunt.y - punt.y,
        volgendPunt.x - punt.x
    );

    const x = punt.x - Math.sin(hoek) * auto.zijwaarts;
    const y = punt.y + Math.cos(hoek) * auto.zijwaarts;

    const graden = hoek * 180 / Math.PI;

    auto.element.setAttribute(
        'transform',
        `translate(${x} ${y}) rotate(${graden})`
    );
}



function rijden(tijd) {
    if (vorigeTijd === null) {
        vorigeTijd = tijd;
    }

    const seconden = Math.min(
        (tijd - vorigeTijd) / 1000,
        0.1
    );

    vorigeTijd = tijd;

    autos.forEach(function (auto) {
        let huidigeSnelheid = auto.snelheid;

        if (auto === autos[0] && tijd < boostTot) {
            huidigeSnelheid *= 1.8;
        }
        
    auto.afstand = Math.min(
        auto.afstand + huidigeSnelheid * seconden,
        baanLengte
    );

    plaatsAuto(auto);
    });

    const winnaar = autos.find(function (auto) {
        return auto.afstand >= baanLengte;
    });
    if (winnaar) {
        raceActief = false;
        RaceStatus.textContent = winnaar.naam + '  heeft gewonnen!';
        startKnop.disabled = false;
        startKnop.textContent = 'Opnieuw';
    } else {
        requestAnimationFrame(rijden);
    }
    
}

autos.forEach(plaatsAuto);

startKnop.addEventListener('click', function () {

    vorigeTijd = null;
    raceActief = true;
    boostTot = 0;
    feedback.textContent = '';
    RaceStatus.textContent = 'De race is begonnen!';
    nieuweSom();
    antwoordVeld.focus();


    autos.forEach(function (auto) {
        auto.afstand = auto.startAfstand;
        plaatsAuto(auto);
    });

    startKnop.disabled = true;
    startKnop.textContent = 'Ladies en gentlemen, een momentje...';

    requestAnimationFrame(rijden);

});

function nieuweSom() {
    const getal1 = Math.floor(Math.random() * 15) + 1;
    const getal2 = Math.floor(Math.random() * 15) + 1;

    juistAntwoord = getal1 + getal2;
    somTekst.textContent =  `${getal1} + ${getal2} = ?`;
    antwoordVeld.value = '';
}
function controleerAntwoord() {
    if (!raceActief) {
        feedback.textContent = 'start de race';
        return;
    }
    if (!/^[0-9]+$/.test(antwoordVeld.value)) {
        feedback.textContent = 'Vul een antwoord met alleen cijfers in.';
        return;
    }

    if (Number(antwoordVeld.value) === juistAntwoord) {
        boostTot = Math.max(performance.now(), boostTot) + 2000;
        feedback.textContent = 'Goed! Twee seconden extra boost!';
    } else {
        feedback.textContent = `Helaas! Het antwoord was ${juistAntwoord}.`;
    }

    nieuweSom();
    antwoordVeld.focus();
}

controleerKnop.addEventListener('click', controleerAntwoord);

antwoordVeld.addEventListener('keydown', function (event){
    if (event.key == 'Enter'){
        event.preventDefault();
        controleerAntwoord();
    }
});

antwoordVeld.addEventListener('input', function () {
    antwoordVeld.value = antwoordVeld.value.replace(/[^0-9]/g, '');
});