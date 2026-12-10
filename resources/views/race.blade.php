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

        <section class="racebaan">
            <h2>De racebaan</h2>
        </section>

        <section class="rekenvraag">
            <h2>Los de som op</h2>
            <p>7 + 7 = ?</p>
        </section>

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

        <button type="button"> Antwoord controleren</button>

    </main>
</body>
</html>