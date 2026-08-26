let form = document.getElementById("form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.getElementById("foremail").value;
    let password = document.getElementById("pass").value;

    let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailpattern.test(email)) {
        alert("Please enter a valid email");
        return;
    }

    let pattern = /^.{8,}$/;

    if (!pattern.test(password)) {
        alert("Password must be at least 8 characters");
        return;
    }

    let savedUser = JSON.parse(localStorage.getItem("user"));

    console.log("Saved User:", savedUser);
    console.log("Entered Email:", email);
    console.log("Entered Password:", password);

    if (
        savedUser && savedUser.email === email &&savedUser.password === password
    ) {

        alert("Login Successful ✅");
        localStorage.setItem("loggedinuser",JSON.stringify(savedUser));
        window.location.href = "dashboard1.html";

    } else {

        alert("Email or Password is Wrong ❌");

    }

});