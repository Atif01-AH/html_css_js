let form = document.querySelector("#form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    // First name
    let firstnamee = document.getElementById("firstname").value;

    let firstnamepattern = /^[A-Za-z]{4,15}$/;

    if (!firstnamepattern.test(firstnamee)) {
        alert("Enter your valid first name");
        return;
    }


    // Last name
    let lastnamee = document.getElementById("lastname").value;

    let lastnamepattern = /^[A-Za-z]{4,15}$/;

    if (!lastnamepattern.test(lastnamee)) {
        alert("Enter your valid last name");
        return;
    }


    // Email
    let email = document.getElementById("eml").value;

    let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailpattern.test(email)) {
        alert("Enter valid email address");
        return;
    }


    // Password
    let password = document.getElementById("pass").value;

    let passwordpattern = /^.{8,}$/;

    if (!passwordpattern.test(password)) {
        alert("Enter valid password");
        return;
    }


    // Confirm password
    let confirmpassword = document.getElementById("confirmpass").value;

    if (confirmpassword != password) {
        alert("Password does not match");
        return;
    }


    // Create user object
    let user = {
        firstnamee: firstnamee,
        lastnamee: lastnamee,
        email: email,
        password: password,
        confirmpassword: confirmpassword
    };


    // Save user in localStorage
    localStorage.setItem("user", JSON.stringify(user));

    console.log(user);

    alert("Account is successfully created");

    window.location.href = "loginpage.html";
});
function togglePassword() {

    let password = document.getElementById("pass");
    let eye = document.getElementById("eyeclose");

    if (password.type === "password") {

        password.type = "text";
        eye.src = "eye-open.png";

    } else {

        password.type = "password";
        eye.src = "eye-close.png";
    }
}