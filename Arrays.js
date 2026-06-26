// ARRAY DE OBJETOS

let pacotes = [

{
codigo:101,
destino:"São Paulo",
pesoKg:15
},

{
codigo:102,
destino:"Curitiba",
pesoKg:5
},

{
codigo:103,
destino:"Rio de Janeiro",
pesoKg:20
},

{
codigo:104,
destino:"Salvador",
pesoKg:8
},

{
codigo:105,
destino:"Londrina",
pesoKg:12
}

];



// LISTAR PACOTES

function listarPacotes(){

console.log("LISTA DE PACOTES:");

pacotes.forEach(p=>{

console.log(
`Código: ${p.codigo} | Destino: ${p.destino} | Peso: ${p.pesoKg}Kg`
);

});

}



// INSERTION SORT
// ordena do mais leve para o mais pesado

function ordenarPacotes(){

for(let i=1;i<pacotes.length;i++){

let atual=pacotes[i];

let j=i-1;


while(j>=0 && pacotes[j].pesoKg > atual.pesoKg){

pacotes[j+1]=pacotes[j];

j--;

}


pacotes[j+1]=atual;

}


}



// BUSCA BINÁRIA

function buscarPacote(codigo){

let inicio=0;

let fim=pacotes.length-1;


while(inicio<=fim){

let meio=Math.floor((inicio+fim)/2);


if(pacotes[meio].codigo===codigo){

return pacotes[meio];

}


if(pacotes[meio].codigo < codigo){

inicio=meio+1;

}

else{

fim=meio-1;

}


}


return null;

}



// EXECUÇÃO


listarPacotes();


console.log("\nPACOTES ORDENADOS:");

ordenarPacotes();

listarPacotes();



console.log("\nBUSCA DO PACOTE 103:");

let resultado = buscarPacote(103);


if(resultado){

console.log(resultado);

}

else{

console.log("Pacote não encontrado");

}