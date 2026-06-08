console.log("Authentication Loaded");
const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", async(e)=>{

e.preventDefault();

const email =
document.querySelector('input[type="email"]').value;

const password =
document.querySelector('input[type="password"]').value;

const response = await fetch(
"http://localhost:5000/api/auth/login",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email,
password
})
}
);

const data = await response.json();

if(data.success){
alert("Login Successful");
}else{
alert("Invalid Credentials");
}

});

}
const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const name =
document.querySelector(
'input[type="text"]'
).value;

const email =
document.querySelector(
'input[type="email"]'
).value;

const password =
document.querySelector(
'input[type="password"]'
).value;

await fetch(
"http://localhost:5000/api/auth/register",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name,
email,
password
})
}
);

alert("Registration Successful");

});

}