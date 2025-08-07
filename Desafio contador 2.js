//Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.


let numero = prompt ("Digite um numero para contagem regressiva");
if (numero<0){
alert ("Por favor, digite um numero maior ou igual a zero")}
else 
while (numero >=0) {
    console.log (numero);
    numero--;

}
console.log ("Contagem regressiva finalizada");