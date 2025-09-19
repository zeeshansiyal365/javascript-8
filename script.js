let signup = alert("SIGNUP FORM ");
let userName = prompt("Create a username");
let password = prompt("Create a Password");
let login = alert("login");
let loginN = prompt("Enter user name ")
let loginP = prompt("Enter user password ");

 if(loginN === "" && loginP === ""){
    alert(" PLEASE FILL FORM ❌")
}
else if(loginN === userName && loginP === password){
    alert(" Login successful ✅️")
}

else if(loginN !== userName && loginP !== password){
    alert("Both username and password are incorrect! ❌")
}
else if(loginN === userName && loginP !== password){
    alert("Password is incorrect! ❌" )
}
else if(loginN !== userName && loginP === password){
    alert(" Username is incorrect! ❌")
}





