const form = document.getElementById("battle-form");
const inputOne = document.getElementById("pokemon-one");
const inputTwo = document.getElementById("pokemon-two");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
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

    // Valid names. The API lookup comes in Stage 4.
    message.textContent = "";
    inputOne.value = "";
    inputTwo.value = "";
});