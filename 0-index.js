 // const num1 = 40;
        // num1 = 50;
        // console(num1);

        var name = "john";
        function greet(){
            var name = "Alice"
        }
        greet()
        console.log(name)

// what is function scope?
// ans: A variable declared inside a function can be used only inside that function, not outside.
// 5- function demo(){
//     if(true){
//         let x = 10;
//     }
//     console.log(x);
// }
// demo()-
6- function test(){
    if(true){
        var a = 15;
        let b = 10;
        const c = 20
    }
}
