// This is not a real service, so the form isn't sent anywhere.
// Stopping the default submit also keeps the password out of the page address.
const form = document.querySelector("#signup-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "Thanks for signing up! (This is a demo, so nothing was sent.)";
});
