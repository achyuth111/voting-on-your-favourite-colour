// Initialize vote counts
let votes = {
  Red: 0,
  Blue: 0,
  Green: 0,
  Yellow: 0
};

// Add event listeners to all buttons
document.querySelectorAll(".color-btn").forEach(button => {
  button.addEventListener("click", () => {
    const color = button.getAttribute("data-color");
    votes[color]++;
    updateVotes();
  });
});

// Update displayed vote counts
function updateVotes() {
  document.getElementById("red-count").textContent = votes.Red;
  document.getElementById("blue-count").textContent = votes.Blue;
  document.getElementById("green-count").textContent = votes.Green;
  document.getElementById("yellow-count").textContent = votes.Yellow;
}
