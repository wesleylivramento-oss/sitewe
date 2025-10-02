function calcularIMC() {
    var nome = document.getElementById("nome").value;
    var sexo = document.getElementById("sexo").value;
    var peso = parseFloat(document.getElementById("peso").value);
    var altura = parseFloat(document.getElementById("altura").value);

    if(nome === "" || sexo === "" || isNaN(peso) || isNaN(altura)) {
        document.getElementById("resultado").innerHTML = "Preencha todos os campos!";
        document.getElementById("status").innerHTML = "";
        return;
    }

    var imc = peso / (altura * altura);
    imc = parseFloat(imc.toFixed(2));

    var status = "";
    var pesoNormalMin, pesoNormalMax;

    if(sexo === "F") {
        pesoNormalMin = 19.1 * (altura*altura);
        pesoNormalMax = 25.8 * (altura*altura);
        if(imc < 19.1) status = "Abaixo do peso. Precisa ganhar " + (pesoNormalMin - peso).toFixed(1) + " kg";
        else if(imc <= 25.8) status = "Peso normal. Parabéns!";
        else if(imc <= 27.3) status = "Marginalmente acima do peso. Precisa perder " + (peso - pesoNormalMax).toFixed(1) + " kg";
        else if(imc <= 32.3) status = "Acima do peso ideal. Precisa perder " + (peso - pesoNormalMax).toFixed(1) + " kg";
        else status = "Obeso. Precisa perder " + (peso - pesoNormalMax).toFixed(1) + " kg";
    } else if(sexo === "M") {
        pesoNormalMin = 20.7 * (altura*altura);
        pesoNormalMax = 26.4 * (altura*altura);
        if(imc < 20.7) status = "Abaixo do peso. Precisa ganhar " + (pesoNormalMin - peso).toFixed(1) + " kg";
        else if(imc <= 26.4) status = "Peso normal. Parabéns!";
        else if(imc <= 27.8) status = "Marginalmente acima do peso. Precisa perder " + (peso - pesoNormalMax).toFixed(1) + " kg";
        else if(imc <= 31.1) status = "Acima do peso ideal. Precisa perder " + (peso - pesoNormalMax).toFixed(1) + " kg";
        else status = "Obeso. Precisa perder " + (peso - pesoNormalMax).toFixed(1) + " kg";
    }

    document.getElementById("resultado").innerHTML = nome + ", seu IMC é: " + imc;
    document.getElementById("status").innerHTML = status;
}
