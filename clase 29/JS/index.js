


let nombre = prompt(`Tu nombre`)
let edad = prompt (`tu edad`)

function nombrada(n, e) {
    let mensaje
    if (nombre ==`Pedro`) {
        mensaje = `Eres el profesor.`
    } else if (nombre == `aitor`) {
        mensaje = `eres un campeon.`
    } else {
        mensaje = `pero usted quie es.`
    }
    console.log(`tu nombre es ${n}, y tienes ${e} años. ${mensaje}`)
    }

    nombrada(nombre, edad)


    let saludar = () => {console.log(`Hola,` + nombre)}

    saludar(`Pedro`)

    