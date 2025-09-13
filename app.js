// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = []

function agregarAmigo(){ 

    let nombreAmigo = document.getElementById("amigo").value;

    if (nombreAmigo.trim() === ""){
        alert("Por favor, inserte un nombre.")
        return;
    }

    amigos.push(nombreAmigo);

    mostrarAmigos(); 
    
    document.getElementById("amigo").value = "";
}

function mostrarAmigos(){
   
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    
    amigos.forEach(function(amigo){
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li)
    });
}

function sortearAmigo(){
    if(amigos.length === 0){
        alert("Agregre un amigo antes de sortear");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);

    let amigoSorteado = amigos[indice]

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    let lista = document.getElementById("listaAmigos")
    lista.innerHTML = "";
    let li = document.createElement("li");
    li.textContent = "El amigo secreto sorteado es: " + amigoSorteado;
    resultado.appendChild(li);

}