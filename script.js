
while (true) {
 
    let numberToGuess = Number(prompt("Enter the number to guess"));
    let attempts = Number(prompt("How many attempts do you want?"));

    let guessed = false;

    for (let i = 1; i <= attempts; i++) {
        let userGuess = Number(prompt(`Attempt ${i}: Enter your guess`));

        if (userGuess === numberToGuess) {
            alert("Congratulations! You win!");
            guessed = true;
            break;
        } 
        else if (userGuess > numberToGuess) {
            alert("Too High (Guess bada hai number se)");
        } 
        else {
            alert("Too Low (Guess chota hai number se)");
        }
    }

    if (!guessed) {
        alert(" You Lost Attempts khatam ho gaye");
    }

    let playAgain = confirm("Wanna play again?");

    if (!playAgain) {
        alert("Game ends");
        break;
    }
}
