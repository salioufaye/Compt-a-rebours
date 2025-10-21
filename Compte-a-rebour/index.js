
//les variables

let totalSeconds;
let interval;

//la fonction

function countDone(){
    const minutes =Math.floor(totalSeconds/60);
    const seconds = totalSeconds % 60;

    const sec = seconds < 10 ? "0" + seconds: seconds;
   
    countdownDisplay.textContent = `${minutes} : ${sec}`;

    if (totalSeconds>0) {
       totalSeconds --; 
    }else{
        countdownDisplay.textContent = "C'est terminé";
        clearInterval(interval);
    }
}

//evenement

form.addEventListener("submit",(e)=>{
   e.preventDefault();
    console.log("test");
    
    if (isNaN(choice.value)) {
        alert("saisir un chiffre");
    }else{
        totalSeconds= choice.value * 60;
        choice.value ="";

        clearInterval(interval);
       interval=setInterval(countDone, 1000);
    }
});
