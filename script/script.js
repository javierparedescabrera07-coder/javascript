document.writeln("Hola Mundo desde un archivo externo");
/*Variable es un espacio de memoria donde se almacena un dato, que puede cambiar durante la ejecucion del programa
y se la puede elimiar cuando ya no se la necesite

Tipos de variables:
variables primitivas: almacena datos simples
variables tipo objeto: cadena de texto, booleanos, arreglos y objetos
especales: null y undefined
declaraciones de variables:
var: declaracion de variable con alcance global o local a una funcion, pero no a un bloque
let: declaracion de variable con alcance de bloque
constante: declaracion de variable con alcance de bloque pero su valor no puede cambiar

Sintaxis una variable no puede iniciar con un numero, no puede contener espacios, no puede ser una palabra reservada, se recomienda usa camelCase*/

var edad=30;
var nombre="Juan";
var estatura=1.75;
var esSoltero=true;
var hijos=null;
var direccion= undefined;
var paises=["Argentina","Brasil","Colombia"];
document.writeln("<br>");
document.writeln("<h1>Manejo de Java script</h1>");
document.writeln("<br>");
document.writeln("Mi nombre es: "+edad);
function mostrarNombre(){
    document.writeln("<br>");
    document.writeln("Mi nombre es: "+nombre);
let nombre="Juan";
}
/*manera de llamar a una funcion*/
mostrarNombre();

