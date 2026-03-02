var temperature = Number (prompt("digite a sua temperatura"))
if (temperature <= 15){
    alert("Frio")
}
if (temperature >= 15 && temperature <= 25){
    alert("Agradável")
}
if (temperature >= 26 && temperature <= 35){
    alert("Quente")
}
if (temperature >= 35 && temperature <= 60){
    alert("Muito quente")
}
else{
    alert("Temperatura inválida")
}