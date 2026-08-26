let loginuser = JSON.parse(localStorage.getItem("loggedinuser"));
if(loginuser){
    let initials = loginuser.firstnamee.charAt(0).toUpperCase() + loginuser.lastnamee.charAt(0).toUpperCase();
    document.getElementById("du").textContent=initials;
    document.getElementById("p1").textContent= loginuser.firstnamee + " " + loginuser.lastnamee;
    document.getElementById("p2").textContent = loginuser.email;
}