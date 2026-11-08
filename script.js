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
        console.log(dataOne, dataTwo);
    } catch (error) {
        message.textContent = "PokeAPI couldn't be reached.";
    }
});