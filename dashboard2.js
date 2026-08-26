let form = document.getElementById("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let fullnamee = document.getElementById("fullname").value;
    let fullnamepattern = /^[a-zA-Z]+([\s][a-zA-Z]+)*$/
    if(!fullnamepattern.test(fullnamee)){
        alert("Enter valid name");
        return;
    }
    let dateofbirth = document.getElementById("dob").value;
    if(dateofbirth===""){
        alert("Enter your date of birth");
         return;
    }
    
    let emaill = document.getElementById("email").value;
    let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailpattern.test(emaill)){
        alert("Enter valid email address");
        return;
    }
    let phoneno = document.getElementById("phonenumber").value;
    let phonenopattern = /^\d{10}$/;
    if(!phonenopattern.test(phoneno)){
        alert("Enter 10 digit phone number");
        return;
    }
    let streetadd = document.getElementById("textarea").value;
    let streetpattern = /^[a-zA-Z0-9\s,.'-]{3,}$/;
    if(!streetpattern.test(streetadd)){
        alert("Enter your correct address");
        return;
    }
    let pincodee = document.getElementById("pincode").value;
    let pincodepattern = /^[1-9][0-9]{5}$/;
    if(!pincodepattern.test(pincodee)){
        alert("Enter 6 digit pincode");
        return;
        
    }
    let cityy = document.getElementById("city").value;
    let citypattern = /^[a-zA-Z]+(?:[\s-][a-zA-Z]+)*$/;
    if(!citypattern.test(cityy)){
        alert("Enter your city");
        return;
        
    }
    let countryname = document.getElementById("country").value;
    let countrypattern = /^[A-Z][a-zA-Z\s,.'-]{1,59}$/;
    if(!countrypattern.test(countryname)){
        alert("Enter your country name");
        return;
    }
    let githubb = document.getElementById("github").value;
    let githubpattern = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?)\/?$/i;
    if(!githubpattern.test(githubb)){
        alert("Enter your valid github profile");
        return;
        
    }
    let user1 = {
        fullname : fullnamee,
        dateofbirthh : dateofbirth,
        email : emaill,
        phonenumber : phoneno,
        streetaddress : streetadd,
        pincode : pincodee,
        city : cityy,
        country : countryname,
        githubbb : githubb
    }
    localStorage.setItem("user", JSON.stringify(user1));
    console.log(user1);
    document.getElementById("msgsuccess").textContent="Profile settings changed successfully!";

})
let cancelbutton = document.getElementById("btn1");
cancelbutton.addEventListener("click",()=>{
    document.getElementById("msgsuccess").textContent="";
    form.reset();
        
})
const nameInput = document.getElementById('city');
nameInput.addEventListener('input', () => {
  let val = nameInput.value;
  if (val) {
    nameInput.value = val.charAt(0).toUpperCase() + val.slice(1);
  }
});
const fullnameInput = document.getElementById('fullname');
fullnameInput.addEventListener('input', () => {
  let val = fullnameInput.value;
  if (val) {
    fullnameInput.value = val.charAt(0).toUpperCase() + val.slice(1);
  }
});
const countryInput = document.getElementById('country');
countryInput.addEventListener('input', () => {
  let val = countryInput.value;
  if (val) {
    countryInput.value = val.charAt(0).toUpperCase() + val.slice(1);
  }
});
