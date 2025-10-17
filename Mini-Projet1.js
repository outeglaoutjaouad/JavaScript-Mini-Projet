function somme(nbr1,nbr2){
    return nbr1+nbr2 ;
}

function Soustraction(nbr1,nbr2){
    return nbr1-nbr2 ;
}
 function Multiplication(nbr1,nbr2){
    return nbr1*nbr2 ;
 }

 function Division(nbr1,nbr2){
      if (nbr2 === 0) {
        return "Erreur : Division par zéro.";
     }
  return nbr1 / nbr2;
}

 function Puissance (nbr1,nbr2){
      return Math.pow(nbr1, nbr2); 
 }

 function RacineCarree(nbr){
     if (nbr < 0) {
    return "Erreur : Racine carrée d'un nombre négatif.";
  }
    return Math.sqrt(nbr);
 }

 function Factorielle(nbr){
    if(nbr == 0 || nbr == 1){
        return 1 ;
    }else if(nbr<0){
         return "Erreur : Factorielle d'un nombre négatif.";
    }else{
        return nbr * Factorielle(nbr-1);
    } 
 }
let table = [];
let operation ;
const prompt = require("prompt-sync")();
do{

do{
  console.log("\nMenu :");
  console.log("1. Addition (+)");
  console.log("2. Soustraction (-)");
  console.log("3. Multiplication (*)");
  console.log("4. Division (/)");
  console.log("5. Puissance (^)");
  console.log("6. Racine carrée (sqrt)");
  console.log("7. Factorielle");
  console.log("8. Quitter");
  operation = prompt("Choisissez une operation :");

}while(operation !="1" && operation !="2" && operation !="3" && operation !="4" && operation !="5" && operation !="6" && operation !="7" && operation !="8" );


switch(operation){
     case "1" :
        const nbr1 = parseFloat(prompt("Entrez le premier nombre : "));
        const nbr2 = parseFloat(prompt("Entrez le deuxième nombre : "));
         console.log(somme(nbr1,nbr2));
         table.push(somme(nbr1,nbr2));
         break;

     case "2" :
         const nbr3 = parseFloat(prompt("Entrez le premier nombre : "));
         const nbr4 = parseFloat(prompt("Entrez le deuxième nombre : "));
         console.log(Soustraction(nbr3,nbr4));
         table.push(Soustraction(nbr3,nbr4));
         break;
     case "3" :
        const nbr5 = parseFloat(prompt("Entrez le premier nombre : "));
        const nbr6 = parseFloat(prompt("Entrez le deuxième nombre : "));
         console.log(Multiplication(nbr5,nbr6)) ;
         table.push(Multiplication(nbr5,nbr6));
         break;
     case "4" :
    
            const nbr7 = parseFloat(prompt("Entrez le premier nombre : "));
            const nbr8 = parseFloat(prompt("Entrez le deuxième nombre : "));
            console.log(Division(nbr7,nbr8)) ;
            table.push(Division(nbr7,nbr8));

         break;
     case "5" :
            const nbr9 = parseFloat(prompt("Entrez la base : "));
            const nbr10 = parseFloat(prompt("Entrez l'exposant : "));
            console.log(Puissance(nbr9,nbr10)) ;
            table.push(Puissance(nbr9,nbr10));
         break;
     case "6" :
         const nbr11 = parseFloat(prompt("Entrez le nombre : "));
         console.log(RacineCarree(nbr11));
         table.push(RacineCarree(nbr11));
         break ;
     case "7" :
        const nbr12 = parseInt(prompt("Entrez le nombre : "));
         console.log(Factorielle(nbr12)) ;
         table.push(Factorielle(nbr12));
         break ;
    case "8" :
        console.log("\n result : \n");
        console.log(table);
        console.log("Au revoir !");
        return ;
    default:
        console.log("Choix invalide. Veuillez réessayer.");
        break;
}

}while(true);



