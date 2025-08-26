document.title = "Le Juste Prix";

let input       = document.querySelector("input");
let formulaire  = document.querySelector("#formulaire");
let coupsAffichage = document.querySelector(".coups");
let resultDiv = document.querySelector(".result");
let btn        = document.querySelector("#btn");
console.log(btn);

let coups       = 0;
let nombreChoisi;


let nombreAleatoire = Math.floor(Math.random() * 101);

function verifier(nombre) {
let divTentative = document.createElement("div");

    if (nombre < nombreAleatoire) {

        divTentative.className = "plus-petit"
        divTentative.textContent = "C'est plus !";
        resultDiv.prepend(divTentative);
        
    }else if (nombre > nombreAleatoire) {
        divTentative.className = "plus-grand"
        divTentative.textContent = "C'est moins !";
        resultDiv.prepend(divTentative);
    }else{
        divTentative.className = "equal"
        divTentative.textContent = `Félicitations ! Vous avez trouvé le juste prix qui était ${nombreAleatoire} en ${coups} coups.`;
        resultDiv.prepend(divTentative);
        input.disabled = true;
        reloadBtn();
    }
}


formulaire.addEventListener('submit', (e)=>{
    e.preventDefault();
    if (isNaN(input.value) || input.value.trim() === "") {
        input.style.border = "1px solid red";        
    } else {
        coups++;
        nombreChoisi = input.value;
        input.value = "";
        verifier(nombreChoisi);
        coupsAffichage.textContent = `Nombre de coups : ${coups}`;
        coupsAffichage.style.color = "white";
    }
});

function reloadBtn() {
    btn.textContent = "cliquez ici pour rejouer ?";
    btn.addEventListener('click', ()=>{
        location.reload();
    });
}