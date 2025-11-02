let email = document.querySelector(".emailInput")
let password = document.querySelector(".passwordInput")
let hiddenText = document.querySelector(".hiddenText")
let signUpButton = document.querySelector(".signUpButton")
function updateButton(){
   if(email.value.trim() === "" || password.value.trim() === ""){
      signUpButton.style.backgroundColor = "rgb(196, 173, 129)"
   }
   else{
      signUpButton.style.backgroundColor ="rgb(184, 126, 15)"
   }
}

email.addEventListener("input", updateButton)
password.addEventListener("input", updateButton)

updateButton()
signUpButton.addEventListener("click",()=>{
   if(email.value.trim() === "" || password.value.trim() === ""){
      hiddenText.style.display = "block"
   }
   else{
      email.value = ""
      password.value=""
      window.location.href = "./html/personal-info.html"
   }
})