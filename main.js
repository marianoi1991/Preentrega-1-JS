const hoy = new Date()
const diaActual = hoy.getDate()        
const mesActual = hoy.getMonth() + 1    
const anioActual = hoy.getFullYear() 
const diasAño = 365

const enero = 31
const febrero = 28
const marzo = 31
const abril = 30
const mayo = 31
const junio = 30
const julio = 31
const agosto = 31
const septiembre = 30
const octubre = 31
const noviembre = 30
const diciembre = 31

let diasDelAnio = 0

if (mesActual == 1){
    diasDelAnio = diasDelAnio + diaActual
}else if (mesActual == 2){
    diasDelAnio = enero + diaActual
}else if (mesActual == 3){
    diasDelAnio = enero + febrero + diaActual
}else if (mesActual == 4){
    diasDelAnio = enero + febrero + marzo + diaActual
}else if (mesActual == 5){
    diasDelAnio = enero + febrero + marzo + abril + diaActual
}else if (mesActual == 6){
    diasDelAnio = enero + febrero + marzo + abril + mayo + diaActual
}else if (mesActual == 7){
    diasDelAnio = enero + febrero + marzo + abril + mayo + junio + diaActual
}else if (mesActual == 8){
    diasDelAnio = enero + febrero + marzo + abril + mayo + junio + julio + diaActual
}else if (mesActual == 9){
    diasDelAnio = enero + febrero + marzo + abril + mayo + junio + julio + agosto + diaActual
}else if (mesActual == 10){
    diasDelAnio = enero + febrero + marzo + abril + mayo + junio + julio + agosto + septiembre + diaActual
}else if (mesActual == 11){
    diasDelAnio = enero + febrero + marzo + abril + mayo + junio + julio + agosto + septiembre + octubre + diaActual
}else if (mesActual == 12){
    diasDelAnio = enero + febrero + marzo + abril + mayo + junio + julio + agosto + septiembre + octubre + noviembre + diaActual
}

alert("Calculá cuanto falta para tu cumpleaños")

let nombre= prompt("Ingresa tu nombre")
let diaCumple = parseInt(prompt("Ingrese su dia de nacimiento en numeros: "))
let mesCumple = parseInt(prompt("Ingrese su mes de nacimiento en numeros: "))
let diaCumpleaños = 0
let diasFaltantes = 0

if (mesCumple == 1){
    diaCumpleaños = diaCumpleaños + diaCumple
}else if (mesCumple == 2){
    diaCumpleaños = enero + diaCumple
}else if (mesCumple == 3){
    diaCumpleaños = enero + febrero + diaCumple
}else if (mesCumple == 4){
    diaCumpleaños = enero + febrero + marzo + diaCumple
}else if (mesCumple == 5){
    diaCumpleaños = enero + febrero + marzo + abril + diaCumple
}else if (mesCumple == 6){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + diaCumple
}else if (mesCumple == 7){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + junio + diaCumple
}else if (mesCumple == 8){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + junio + julio + diaCumple
}else if (mesCumple == 9){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + junio + julio + agosto + diaCumple
}else if (mesCumple == 10){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + junio + julio + agosto + septiembre + diaCumple
}else if (mesCumple == 11){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + junio + julio + agosto + septiembre + octubre + diaCumple
}else if (mesCumple == 12){
    diaCumpleaños = enero + febrero + marzo + abril + mayo + junio + julio + agosto + septiembre + octubre + noviembre + diaCumple
}

if (mesActual > mesCumple){
    diasFaltantes = (diasAño - diasDelAnio) + diaCumpleaños
}else if (mesActual < mesCumple){
    diasFaltantes = diaCumpleaños - diasDelAnio
}else if (mesActual == mesCumple){
    if (diaActual > diaCumple){
        diasFaltantes = (diasAño - diasDelAnio) + diaCumpleaños
    }else if (diaActual < diaCumple){
        diasFaltantes = diaCumpleaños - diasDelAnio
    }else if (diaActual == diaCumple){
        diasFaltantes = 0
    }
}

if (diasFaltantes == 0){
    alert ("Feliz cumpleaños " + nombre + ". Hoy es tu cumpleaños")
}else {
    alert ("Hola " + nombre + " faltan " + diasFaltantes + " dias para tu cumpleaños.")
}



