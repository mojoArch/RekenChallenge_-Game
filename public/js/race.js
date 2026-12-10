const baan = document.getElementById('baan');

const startKnop = document.getElementById('start-race');

const baanLengte = baan.getTotalLength();


const autos = [
    {
        element: document.getElementById('speler'),
        snelheid: 80,
        startAfstand: 0,
        afstand: 0,
        zijwaarts: 20
    },
    {
        element: document.getElementById('tegenstander-1'),
        snelheid: 75,
        startAfstand: 0,
        afstand: 0,
        zijwaarts: -20,
    },
    {
        element: document.getElementById('tegenstander-2'),
        snelheid: 78,
        startAfstand: -60,
        afstand: -60,
        zijwaarts: 20
    },
    {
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
        auto.afstand = Math.min(
            auto.afstand + auto.snelheid * seconden,
            baanLengte
        );

        plaatsAuto(auto);
    });

    const iedereenKlaar = autos.every(function (auto) {
        return auto.afstand >= baanLengte;
    });

    if (iedereenKlaar) {
        startKnop.disabled = false;
        startKnop.textContent = 'Opnieuw racen';
    } else {
        requestAnimationFrame(rijden);

    }
}

autos.forEach(plaatsAuto);

startKnop.addEventListener('click', function () {

    vorigeTijd = null;

    autos.forEach(function (auto) {
        auto.afstand = auto.startAfstand;
        plaatsAuto(auto);
    });

    startKnop.disabled = true;
    startKnop.textContent = 'Race bezig...';

    requestAnimationFrame(rijden);

});


