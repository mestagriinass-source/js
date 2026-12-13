let p1 = {
    nom: "Souris",
    prix: 150
};

let p2 = p1;

p2.prix = 200;

console.log(p1.prix);
console.log(p2.prix);

let p3 = {...p1};

p3.prix = 300;

console.log(p1);
console.log(p2);
console.log(p3);

console.log(p1 === p2);
console.log(p1 === p3);