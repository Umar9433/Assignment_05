// Get old users from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Collect 6 pieces of information using prompt()
let fullName = prompt("Enter your full name:");
let age = prompt("Enter your age:");
let city = prompt("Enter your city:");
let profession = prompt("Enter your profession:");
let email = prompt("Enter your email:");
let phoneNumber = prompt("Enter your phone number:");

// Create an object
let user = {
    fullName: fullName,
    age: age,
    city: city,
    profession: profession,
    email: email,
    phoneNumber: phoneNumber
};

// Store the object inside an array
users.push(user);

// Save the array in localStorage
localStorage.setItem("users", JSON.stringify(users));

// Get the div from HTML
let userData = document.getElementById("userData");

// Get saved data from localStorage
let savedUsers = JSON.parse(localStorage.getItem("users"));

// Display data using forEach()
savedUsers.forEach(function(user) {
    userData.innerHTML += `
        <h2>${user.fullName}</h2>
        <p>Age: ${user.age}</p>
        <p>City: ${user.city}</p>
        <p>Profession: ${user.profession}</p>
        <p>Email: ${user.email}</p>
        <p>Phone Number: ${user.phoneNumber}</p>
        <hr>
    `;
});