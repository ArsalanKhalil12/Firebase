function  submit(){
     let name=document.getElementById('name').value
    let email=document.getElementById('email').value
    let gender=document.getElementById('gender').value
    let number=document.getElementById('number').value
    let Age=document.getElementById('Age').value
    if(name=="" || email=="" || gender=="" || number=="" || Age==""){
        alert("Please Fail All Inputes")
    }
     else{
        let getfuldata=db.collection("userfulldata").doc()
        let obj={
            username: name,
            useremail:email,
            gender:gender,
            number:number,
            age:Age
        }
        getfuldata.set(obj);
        alert("User Register Succesfully")
    }
}