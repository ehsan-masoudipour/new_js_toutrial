let information1 = prompt( 'please enter your name' );
let information2 = prompt( 'please enter your lastname' );
let information3 = Number(prompt( 'please enter your age' ));
function result_informations(){
    let result_y = `Welcome ${information1} ${information2} , your age is ${information3} , js`
    return result_y
}
let result1_1 = result_informations();
console.log(result1_1);