const form = document.getElementById("battle-form");
const inputOne = document.getElementById("pokemon-one");
const inputTwo = document.getElementById("pokemon-two");
const message = document.getElementById("message");
const battleLog = document.getElementById("battle-log");
const battleCount = document.getElementById("battle-count");
const clearAll = document.getElementById("clear-all");

// Ask PokeAPI for one Pokemon
// Returns the data if it was found or null if the server said no
async function getPokemon(name) {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + name);

    if (!response.ok) {
        return null;
    }

    return await response.json();
}

function getTotalStats(data) {
    let total = 0;

    for (const stat of data.stats) {
        total = total + stat.base_stat;
    }

    return total;
}

function getTypes(data) {
    const typeNames = [];

    for (const entry of data.types) {
        typeNames.push(entry.type.name);
    }

    return typeNames.join(", ");
}

// Build one Pokemon's side of a battle card (sprite, name, types, total)
function createFighter(data, winnerName) {
    const fighter = document.createElement("div");
    fighter.classList.add("fighter");

    const image = document.createElement("img");
    image.setAttribute("src", data.sprites.front_default);
    image.setAttribute("alt", data.name);

    const info = document.createElement("div");

    const name = document.createElement("p");
    name.textContent = data.name;
    name.style.fontWeight = "bold";

    // The winner's name shall be green 
    if (data.name === winnerName) {
        name.style.color = "green";
    }

    const types = document.createElement("p");
    types.textContent = getTypes(data);

    const total = document.createElement("p");
    total.textContent = "Total stats: " + getTotalStats(data);

    info.appendChild(name);
    info.appendChild(types);
    info.appendChild(total);

    fighter.appendChild(image);
    fighter.appendChild(info);

    return fighter;
}

// Build the whole battle card and add to end of log
function addBattle(dataOne, dataTwo, result, winnerName) {
    const battle = document.createElement("div");
    battle.classList.add("battle");

    const heading = document.createElement("h3");
    heading.textContent = result;

    const fighters = document.createElement("div");
    fighters.classList.add("fighters");
    fighters.appendChild(createFighter(dataOne, winnerName));
    fighters.appendChild(createFighter(dataTwo, winnerName));

    // For the Remove button
    const removeButton = document.createElement("button");
    removeButton.setAttribute("type", "button");
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", function () {
        battle.remove();
        updateCount();
    });

    battle.appendChild(heading);
    battle.appendChild(fighters);
    battle.appendChild(removeButton);

    battleLog.appendChild(battle);
}

// Show how many battles are in the log
function updateCount() {
    const count = battleLog.children.length;

    if (count === 1) {
        battleCount.textContent = "1 battle";
    } else {
        battleCount.textContent = count + " battles";
    }
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nameOne = inputOne.value.trim().toLowerCase();
    const nameTwo = inputTwo.value.trim().toLowerCase();

    if (nameOne === "" || nameTwo === "") {
        message.textContent = "Please enter two Pokemon names.";
        return;
    }

    if (nameOne === nameTwo) {
        message.textContent = "Please enter two different Pokemon.";
        return;
    }

    inputOne.value = "";
    inputTwo.value = "";

    try {
        const dataOne = await getPokemon(nameOne);
        const dataTwo = await getPokemon(nameTwo);

        if (dataOne === null) {
            message.textContent = "No Pokemon named " + nameOne + ".";
            return;
        }

        if (dataTwo === null) {
            message.textContent = "No Pokemon named " + nameTwo + ".";
            return;
        }

        message.textContent = "";
                // Add up the stats for each Pokemon
        const totalOne = getTotalStats(dataOne);
        const totalTwo = getTotalStats(dataTwo);

        // The higher total wins. Equal totals are a tie.
        let result;
        let winner = null;

        if (totalOne > totalTwo) {
            winner = dataOne.name;
            result = winner + " wins!";
        } else if (totalTwo > totalOne) {
            winner = dataTwo.name;
            result = winner + " wins!";
        } else {
            result = "It's a tie!";
        }

        addBattle(dataOne, dataTwo, result, winner);
        updateCount();
    } catch (error) {
        message.textContent = "PokeAPI couldn't be reached.";
    }
});

// For the Clear All button
clearAll.addEventListener("click", function () {
    battleLog.textContent = "";
    message.textContent = "";
    updateCount();
});