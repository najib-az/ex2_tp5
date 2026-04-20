let nombreSecret = Math.floor(Math.random() * 10) + 1;
let tentatives = 0;
let proposition;

while (proposition !== nombreSecret) {

    proposition = number(prompt("Devinez le nombre entre 1 et 10 :"));
    tentatives++;

    if (proposition < nombreSecret) {
        console.log("Trop petit !");
    } else if (proposition > nombreSecret) {
        console.log("Trop grand !");
    } else {
        console.log(`Bravo ! Vous avez trouvé le nombre `);
        console.log("score (nombre de tentatives) : " + tentatives);
    }
}