let email = document.querySelector(".emailInput")
let password = document.querySelector(".passwordInput")
let hiddenText = document.querySelector(".hiddenText")
let signUpButton = document.querySelector(".signUpButton")
let day = document.querySelector(".dayInput")
let month = document.querySelector(".monthInput")
let year = document.querySelector(".yearInput")

function dateChecker(){
   let d = +day.value.trim()
   let m = +month.value.trim()
   let y = +year.value.trim()

   if(d>31 || d<1 || m>12 || m<1 || y<1900 || y>2020){
      alert("Birthdate is incorrect")
      return false
   }

   switch(m){
      case 2:
         if(y % 4 !== 0 && d > 28) return alert("Birthdate is incorrect")
         if(y % 4 === 0 && d > 29) return alert("Birthdate is incorrect")
         break
      case 4: case 6: case 9: case 11:
         if(d > 30) return alert("Birthdate is incorrect")
         break
      default:
         if(d > 31) return alert("Birthdate is incorrect")
   }
   return true
}

function emailandpasswordChecker(){
      if(password.value.trim().length < 8){
         alert("The password must be 8 or more chars long.")
         return false
      }
      else if(!email.value.trim().includes("@")){
         alert("The email must contain the '@' symbol.")
         return false
      }
      return true
}

function updateButton(){
   let e = email.value.trim()
   let p = password.value.trim()
   let d = day.value.trim()
   let m = month.value.trim()
   let y = year.value.trim()

   if(e === "" || p === "" || d === "" || m === "" || y === ""){
      signUpButton.style.backgroundColor = "rgb(196, 173, 129)"
   } 
   else {
      signUpButton.style.backgroundColor ="rgb(184, 126, 15)"
   }
}

email.addEventListener("input", updateButton)
password.addEventListener("input", updateButton)
day.addEventListener("input", updateButton)
month.addEventListener("input", updateButton)
year.addEventListener("input", updateButton)

updateButton()

signUpButton.addEventListener("click", ()=>{
   let e = email.value.trim()
   let p = password.value.trim()
   let d = day.value.trim()
   let m = month.value.trim()
   let y = year.value.trim()

   if(e === "" || p === "" || d === "" || m === "" || y === ""){
      hiddenText.style.display = "block"
   } 

   if(!dateChecker()) return

   if(!emailandpasswordChecker()) return

   else {
      email.value = "";
      password.value = "";
      day.value = "";
      month.value = "";
      year.value = "";
      alert("Registration completed")
   }
})
