<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Race</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>
    <main class="race">
        <h1>De rekenrace</h1>
        <button type="button" id="start-race">Start</button>
        <p id="race-status" aria-live="polite">
            READY?!
        </p>

        <div  class="race-indeling">
            <section class="racebaan">
              <h2>De racebaan</h2>
              <svg
              viewBox="0 0 900 630"
              class="circuit"
              role="img"
              aria-label="Racebaan"
              >
              <defs>
                <path
                id="baan"
                d="
                M 400 510
                L 230  510
                C 60 510, 65 350, 140 300
                C 210 250, 100 160, 185 115
                C 280 60 , 275 100, 410 190
                C 445 280, 510 280, 550 190
                C 590 100, 685 65, 755 140
                C 835 225, 685 280, 755 365
                C 840 475, 730 530, 620 510
                C 540 495, 470 510, 400 510
                Z
                "
                />
                <g id="auto-vorm">
             <rect x="-14" y="-16" width="10" height="6" rx="2" fill="#222" />
             <rect x="7" y="-16" width="10" height="6" rx="2" fill="#222" />
             <rect x="-14" y="10" width="10" height="6" rx="2" fill="#222" />
             <rect x="7" y="10" width="10" height="6" rx="2" fill="#222" />

   
             <rect x="-22" y="-12" width="44" height="24" rx="7" fill="currentColor" />

   
             <rect x="-3" y="-9" width="13" height="18" rx="3" fill="#29394c" />
             </g>

              </defs>
              <use href="#baan" class="baanrand" />
              <use  href="#baan" class="asfalt" />
             <use  href="#baan"class="middenlijn" />
             <use
                id="speler"
                href="#auto-vorm"
                color="#00b8d4"
                transform="translate(400 480) rotate(180)"
                        />

             <use
                id="tegenstander-1"
                href="#auto-vorm"
                color="#ee69b4"
                transform="translate(400 530) rotate(180)"
                        />

             <use
                 id="tegenstander-2"
                 href="#auto-vorm"
                 color="#f5c955"
                 transform="translate(460 490) rotate(180)"
                        />

            <use
                 id="tegenstander-3"
                 href="#auto-vorm"
                  color="#a38bf2"
                 transform="translate(460 530) rotate(180)"
                  />

             
            </svg>
            </section>

            <section class="rekenvraag">
                <h2>Los te som op</h2>
            <p id="som">7 + 7 = ?</p>
                           <label for="antwoord">
            Jouw antwoord
        </label>
        <input type="text" 
        id="antwoord" 
        name="antwoord" 
        inputmode="numeric" 
        pattern="[0-9]+" 
        autocomplete="off"
        >
            <button type="button" id="controleer"> Antwoord controleren</button>

            <p id="feedback" aria-live="polite"></p>

            </section>

        </div>
        
    </main>
    <script src="{{ asset('js/race.js') }}"></script>
</body>
</html>