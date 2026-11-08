const form = document.getElementById("battle-form");
const inputOne = document.getElementById("pokemon-one");
const inputTwo = document.getElementById("pokemon-two");
const message = document.getElementById("message");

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

        // (to check, delete later)
        console.log(result, "|", dataOne.name, totalOne, getTypes(dataOne), "|", dataTwo.name, totalTwo, getTypes(dataTwo));
    } catch (error) {
        message.textContent = "PokeAPI couldn't be reached.";
    }
});