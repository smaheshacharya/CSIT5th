function showGreeting() {
var day = new Date().getDay();

var greeting;
if(day == 0){
    
}
    else if(day == 1){
    greeting = 'Happy Monday!';
}
else{
    greeting = 'Have a great day!';
}

// document.write(greeting);
document.getElementById("greeting").innerHTML = greeting;
}
