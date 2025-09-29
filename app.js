let num = prompt("Enter the Maximum Number : ");

let guess_num = Math.floor(Math.random()*num)+1;

let guess = prompt("Guess the Number : ");

while (true) {
    if(guess == "quit"){
        console.log("User quit");
        break;
    }
    if(guess == guess_num){
        console.log("Congrats! You Guessed it correctly");        
        break;
    }else if (guess > guess_num) {
        guess = prompt("Your guess is larger")        
    }else{
        guess = prompt("Your guess is Smaller")        
    }
    
}