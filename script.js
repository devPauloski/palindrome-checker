const userInput = document.querySelector(".user-input");
const checkButton = document.querySelector(".check-btn");
const displayText = document.querySelector(".display-text");
let inputText;

userInput.addEventListener("keyup", function() {
  this.value = this.value.replace(/[^a-z0-9\s]/gi, "");
});

checkButton.addEventListener("click", function () {
  const filterText = userInput.value.replace(/\s+/g, "").toLowerCase();
  const reversedText = filterText.split("").reverse().join("");
  inputText = userInput.value.trim();

  if (filterText) {
    if (filterText === reversedText) {
      displayText.innerHTML = `Yes, <span class="user-text">${inputText}</span> is palindrome`;
    } else {
      displayText.innerHTML = `No, <span class="user-text">${inputText}</span> is not palindrome`;
    }
  } else {
    displayText.innerHTML = "";
  }
});
