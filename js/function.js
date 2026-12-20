function fib(n){
    if(n <= 1){
        console.log(n);
    }
    else {
        for (var i = 2; i <= n; i++){
            var a = i - 2;
            var b = i - 1;
            var c = a + b;
            console.log(c);
            a = b;
            b = c;

            
        }
        
    }
    
}
fib(10);