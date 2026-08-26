let form = document.getElementById("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get stored user from localStorage
    let user = JSON.parse(localStorage.getItem("user"));

    // Check whether user data exists
    if (!user) {
        alert("User data not found");
        return;
    }

    // Current password entered by user
    let currentPassword = document.getElementById("password").value;

    // New password
    let newPassword = document.getElementById("newpass").value;

    // Confirm new password
    let confirmNewPassword = document.getElementById("row2input").value;

    // Check current password
    if (currentPassword !== user.password) {
        alert("Current password is incorrect");
        return;
    }

    // Check new password
    let passwordpattern = /^.{8,}$/;

    if (!passwordpattern.test(newPassword)) {
        alert("New password must contain at least 8 characters");
        return;
    }

    // Check confirm password
    if (confirmNewPassword !== newPassword) {
        alert("Password does not match");
        return;
    }

    // Update password
    user.password = newPassword;

    // Save updated user
    localStorage.setItem("user", JSON.stringify(user));

    alert("Password updated successfully");

    // Clear fields
    document.getElementById("password").value = "";
    document.getElementById("newpass").value = "";
    document.getElementById("row2input").value = "";
});


// Cancel / Clear button
let clearbutton = document.getElementById("row3btn1");

clearbutton.addEventListener("click", () => {

    document.getElementById("password").value = "";
    document.getElementById("newpass").value = "";
    document.getElementById("row2input").value = "";

});