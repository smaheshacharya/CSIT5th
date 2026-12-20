var length = 16;
var data  = 16.00;
var lastname = "Doe";

var obj = {
    firstname: "John",
    lastname: "Doe",
    age: 34,
    interests:["music", "skiing"],
}

if(lastname == obj.lastname){
    console.log("The lastname is the same");
}
else{
    console.log("The lastname is not the same");
}
if(lastname === obj.lastname){
    console.log("The lastname is the same and the type is the same");
}
else{
    console.log("The lastname is not the same or the type is not the same");
}

 console.log(obj.firstname);
 console.log(length);
 console.log(lastname);
 console.log(typeof obj);
 console.log(typeof length);

