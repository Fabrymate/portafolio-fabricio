
window.addEventListener('scroll',()=>{

    const nav = document.querySelector('nav');

    if(window.scrollY > 50){

        nav.style.background = 'rgba(15,23,42,0.95)';

    }else{

        nav.style.background = 'rgba(15,23,42,0.7)';

    }

});

// BOTON CONTACTO

document.getElementById("btnContact").addEventListener("click",function(e){

    e.preventDefault();

    alert("Gracias por visitar mi portafolio 🚀");

});

// TITULO ANIMADO

const texto = " | Desarrollador Web";
let i = 0;

function escribir(){

    if(i < texto.length){

        document.title += texto.charAt(i);

        i++;

        setTimeout(escribir,100);

    }

}

escribir();