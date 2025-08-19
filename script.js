document.getElementById("newsletterForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from submitting

    let emailInput = document.getElementById("email");
    let message = document.getElementById("message");

    let emailValue = emailInput.value.trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email regex

    if (emailValue === "") {
        message.textContent = "Please enter your email address.";
        message.className = "error";
    } 
    else if (!emailPattern.test(emailValue)) {
        message.textContent = "Please enter a valid email address.";
        message.className = "error";
    } 
    else {
        message.textContent = "Thank you for subscribing!";
        message.className = "success";
        emailInput.value = "";
    }
});
