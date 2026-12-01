
const pollButtons = document.querySelectorAll(".poll-option");
const pollMessage = document.getElementById("poll-message");

let hasVoted = false;

pollButtons.forEach(button => {
    button.addEventListener("click", () => {

        if (hasVoted) {
            pollMessage.textContent =
                "You have already voted in this browser session!";
            return;
        }

        hasVoted = true;

        pollButtons.forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        pollMessage.textContent =
            "Thanks for voting! Your choice: " +
            button.textContent.trim();
    });
});
