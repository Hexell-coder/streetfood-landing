// Welcome alert
alert("Hello there. Welcome to my East African Recipes!");

// Like button functionality
document.querySelectorAll(".like-btn").forEach(button => {
  button.addEventListener("click", () => {
    let count = button.querySelector(".count");
    count.textContent = parseInt(count.textContent) + 1;

    // Show alert for each recipe button
    alert("You liked this recipe!");
  });
});
