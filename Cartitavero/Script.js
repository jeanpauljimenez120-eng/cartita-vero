function entrar() {
    let clave = document.getElementById("clave"). value;
    if(clave == "1925")
        {
            document.getElementById("login").style.display = "none";
            document.getElementById("carta").style.display = "block";
            escribircarta();

    } else{
        alert("contraseña incorrecta :(")
    }
    
}

function reproducirmusica(){
    document.getElementById("musica").play();
}

const texto = `Si adivinaste la contraseña...
 es porque me conoces mucho y mereces esta carta de cumpleaños que es solamente para ti,
 
 Es algo que hice para ti mientras te pensaba cada hora y cada dia del mes.🩶🩶`;

 let posicion = 0
 
 function escribircarta(){
    if(posicion< texto.length){
        document.getElementById("mensaje").innerHTML +=
        texto.charAt (posicion);
        posicion++;
        setTimeout(escribircarta,40);
    }
 }

 function continuar(){
    document.getElementById("carta").style.display = "none"
    document.getElementById("cartafinal").style.display = "block"
    escribircartafinal();
 }


 const cartafinal = [
    "Mi niña hoy quiero desearte un feliz cumpleaños y decirte todo lo que siento por ti se que no es una carta convencional, pero es un pedacito de nostros que quedara eternamente en la inmensidad del internet.",
   
    "Gracias por darme tanto y estar para mi cuando mas lo necesito, eres la niña mas hermosa que conozco y me has ayudado demasiado en todo, eres mi mayor apoyo y gracias por ser la niña de mis sueños",

    "No me arrepentire jamas de habernos conocido, fuiste lo mejor que me ha pasado y quiero que sepas que siempre seras tu y solo tu en toda mi vida, gracias por acompañarme estos 16 meses de noviazgo y se que seran muchos masssss",

    "Feliz cumpleaños y que seas muy muy feliz ahora y siempre, nunca dudes de ti y tus capacidades, lo mereces todo y recuerda cuando no confies en ti siempre estare para recordartelo, cuando creas que no puedes mas siempre estare para apoyarte",

    "Espero pasar mas cumples a tu lado te amo." 
 ]

 let parrafo = 0;
 let letra = 0;

 function escribircartafinal(){
    if(parrafo>=cartafinal.length){
        document.getElementById("botonfinal").style.display = "block";
         iniciarcontador();
        return;
    }
    
       let texto = cartafinal[parrafo];
    
    if (letra ==0){
        document.getElementById("textoCarta").innerHTML += "<p id='p" + parrafo + "'></p>";
    }
        document.getElementById("p" + parrafo).innerHTML += texto.charAt(letra);
        letra++;
        
        if(letra< texto.length){
            setTimeout(escribircartafinal, 40);

        } else {
            // despues del segundo parrafo aparece la primera foto
            if(parrafo == 1){
            //document.getElementById("foto").style.display = "block";
            parrafo++;
            letra = 0;
            setTimeout(()=> {
                escribircartafinal();
            },2000);
            return;

            }

            parrafo++;
            letra=0;
            setTimeout(escribircartafinal,1200);
        }
 }

 function mostrarfinal(){
        document.getElementById("botonfinal").style.display = "none";

        lanzarcorazones();

        iniciarcontador();
       
    }
    
 const fechainicio = new Date("2025-02-16t14:00:00");

 function iniciarcontador() {

    function actualizar(){

    const ahora = new Date();

    let años = ahora.getFullYear() - fechainicio.getUTCFullYear();
    let meses = ahora.getMonth() - fechainicio.getMonth();
    let dias = ahora.getDate() - fechainicio.getDate();

    if(dias<0) {
        meses--;
        const ultimomes = new Date(ahora.getFullYear(),
    ahora.getMonth(),0); 
    
    dias+=ultimomes.getDate();
    }

    if(meses<0) {
        años--;
        meses+=12;
    }

    let diferencia = ahora - fechainicio;

    let horas= Math.floor((diferencia / (1000 * 60 * 60))%24);
    let minutos = Math.floor((diferencia / (1000 * 60))%60);
    let segundos = Math.floor((diferencia / 1000)%60);

    const cont = document.getElementById("contador");
   cont.style.display= "block";
    cont.innerHTML = `
    <h2> ⏳ Tiempo que llevamos juntos ❤️</h2>

    <h3>${años} año${años != 1 ? "s" : ""} ${meses} mes${meses != 1 ? "es" : ""}</h3>

        <h3>${dias} día${dias != 1 ? "s" : ""}</h3>

        <p>${String(horas).padStart(2,'0')} :
        ${String(minutos).padStart(2,'0')} :
        ${String(segundos).padStart(2,'0')}</p>
        `;

    }
    actualizar();
    setInterval(actualizar,1000);
 }

function lanzarcorazones(){
    for(let i = 0; i<500; i++){

        setTimeout(() => {
        const corazon = document.createElement("div");

        corazon.innerHTML = "💗";
        corazon.className = "corazon";

        corazon.style.left = Math.random() *100 + "vw"
        corazon.style.animationDuration = (Math.random()* 2 + 3) + "s";
        corazon.style.fontSize = (Math.random()* 20 + 20) + "px";

        document.body.appendChild(corazon);
        setTimeout(() => {
            corazon.remove();
        },5000);
    }, Math.random() * 3000);
}
} 
