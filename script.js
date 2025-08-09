function evaluarNotas() {
    let nota;
    let suma = 0;
    let contador = 0;

    let mayores7 = 0;
    let entre4y7 = 0;
    let menores4 = 0;

    while (true) {
        nota = parseFloat(prompt("Ingrese la nota del alumno (o 0 para terminar):"));

        if (nota === 0) break;

        if (isNaN(nota) || nota < 0 || nota > 10) {
            alert("Por favor, ingrese una nota válida entre 0 y 10.");
            continue;
        }

        suma += nota;
        contador++;

        if (nota > 7) {
            mayores7++;
        } else if (nota >= 4 && nota < 7) {
            entre4y7++;
        } else if (nota < 4) {
            menores4++;
        }
    }

    let promedio = contador > 0 ? suma / contador : 0;
    let mensaje = "";

    if (promedio > 7 && promedio <= 10) {
        mensaje = "PROMOCIONADO";
    } else if (promedio >= 4 && promedio < 7) {
        mensaje = "REGULAR";
    } else if (promedio > 0 && promedio < 4) {
        mensaje = "REPROBADO";
    } else {
        mensaje = "ERROR EN PROMEDIO";
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `
        <h4>Resultados</h4>
        <p><strong>Promedio:</strong> ${promedio.toFixed(2)}</p>
        <p><strong>Estado:</strong> ${mensaje}</p>
        <p>Notas mayores a 7: ${mayores7}</p>
        <p>Notas entre 4 y 7: ${entre4y7}</p>
        <p>Notas menores a 4: ${menores4}</p>
    `;
}
