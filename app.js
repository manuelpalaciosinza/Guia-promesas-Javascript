// Ejercicio 1

const promesa = new Promise((resolve, reject) => {
    const ok = true;

    setTimeout(() => {
        if(ok) { 
            resolve("Proceso completado")
        } else {
            reject("Proceso NO completado")
        }
    }, 2000)
    
});

promesa
    .then((resultado) => {
        console.log("Salió bien:", resultado)
    })
    .catch((error) => {
        console.error("Error:", error)
    });


// // Ejercicio 2

function esPar(numero) {
    
    return new Promise ((resolve, reject) => {
        if(numero % 2 === 0) {
            resolve("El número es par")
        } else {
            reject("El número es impar")
        }
    })
}

esPar(4)
    .then((exito) => {
        console.log("Resultado:", exito)
    })
    .catch((fracaso) => {
        console.log("Resultado:", fracaso)
    })

// Ejercicio 3

let devolverNumero = new Promise (resolve => {
    resolve(5)
})

devolverNumero.then((resultado) => {
    return resultado += 5
})
.then((resultado) => {
    return resultado * 2
})
.then((resultado) => {
    console.log(resultado)
})

//Ejercicio 4

let cargarDatos = () => {

    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve("Datos cargados")
        }, 3000)
    })

}

console.log("Cargando...")
cargarDatos().then((exito) => {
    console.log("Exito:", exito)
})

//Ejercicio 5

 async function puntoCinco(){
    let resultado = await promesa;
    console.log(resultado + ". Fin");

 }
puntoCinco();


//Ejercicio 6

async function verificarNumero() {
    try {
        let resultado = await esPar(4);
        console.log("Acierto:", resultado)
    } catch (error) {
        console.log("Error:", error);
    }

}

verificarNumero()

//Ejercicio 7

let funcion1 = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Funcion1")
        }, 2000)
    })
}

let funcion2 = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Funcion2")
        }, 4000)
    })
}

let funcion3 = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Funcion3")
        }, 6000)
    })
}

let funcionVerificadora = async () => {
    console.log(await funcion1());
    console.log(await funcion2());
    console.log(await funcion3());
}

funcionVerificadora()

// Ejercicio 8

let funcionPromesas = async () =>{
    const promesaMaestra = Promise.all([funcion1(),funcion2(),funcion3()]);
    console.log(await promesaMaestra);
}
funcionPromesas();