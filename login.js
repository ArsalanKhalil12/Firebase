  function login(){
    let email=document.getElementById('email').value
    let password=document.getElementById('password').value

    if(email=="" || password==""){
     Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "fill the iputs!",

});
    }
    else{
        firebase.auth().signInWithEmailAndPassword(email, password)
  .then((userCredential) => {
    // Signed in
    var user = userCredential.user;
    alert("UserValid")
    window.location.href="./dashboard.html"

    // ...
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    alert(errorCode + errorMessage)
  });
    }
  }