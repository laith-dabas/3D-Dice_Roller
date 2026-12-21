let turns = 0;

async function rollDice() {

    const numOfDice = Number(document.getElementById("numOfDice").value);
    const cube = document.getElementById("cube");
    const result = document.getElementById("diceResult");
    const button = document.getElementById("rollBtn");

    if (!Number.isInteger(numOfDice) || numOfDice < 1) return;

    const values = [];

    const rotations = {
        1: [0, 0],
        2: [-90, 0],
        3: [0, -90],
        4: [0, 90],
        5: [90, 0],
        6: [0, 180]
    };

    button.disabled = true;
    result.textContent = "";

    for (let i = 0; i < numOfDice; i++) {

        const value = Math.floor(Math.random() * 6) + 1;

        const [x, y] = rotations[value];

        turns += 720;

        cube.style.transform =
            `rotateX(${turns + x}deg) rotateY(${turns + y}deg)`;

        await new Promise(resolve => setTimeout(resolve, 1100));

        values.push(value);

        result.textContent = `Dice: ${values.join(", ")}`;
    }

    button.disabled = false;
}