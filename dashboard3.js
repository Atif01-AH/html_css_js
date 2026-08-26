let form = document.getElementById("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let password1 = document.getElementById("password").value;
    let passwordpattern = /^.{8,}$/;
    if(!passwordpattern.test(password1)){
        alert("Enter valid password")
        return;
    }
    let password2 = document.getElementById("newpass").value;
    let passwordpattern1 = /^.{8,}$/;
    if(!passwordpattern1.test(password2)){
        alert("Enter valid password")
        return;
    }
    let confirmnewpassword = document.getElementById("row2input").value;
    if(confirmnewpassword!=password2){
        alert("password does not match");
        return;
    };
    let user2 = {
        password:password1,
        newpass:password2,
        confirmpass:confirmnewpassword
    };
    localStorage.setItem("user2",JSON.stringify(user2));
    document.getElementById("successmsg").textContent="Password updated successfully!";
})
let clearbutton = document.getElementById("row3btn1");
clearbutton.addEventListener("click",()=>{
    document.getElementById("successmsg").textContent="";
    form.reset();
})