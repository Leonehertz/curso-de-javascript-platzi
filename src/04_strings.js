//lenght

const texto = 'Hola Mundo';
console.log(texto.length);

//Slice(inicio, fin)

const texto1 = "Javascript es Genial";
console.log(texto1.slice(0, 10)); // "Javascript"
console.log(texto1.slice(11)); // "es Genial"
console.log(texto1.slice(-7)); // "Genial"

//Substring (inicio, fin)
const texto2 ="Hola mundo";
console.log(texto2.substring(0, 4));


//Split(separador)
const texto3 = 'linea1, linea2, linea3';
const lineas = texto3.split(',')
console.log(lineas);

//trim() , trimStart(), trimEnd()

const texto4 = '  Hola Mundo   ';
console.log(texto4.trim()); // "Hola Mundo"
console.log(texto4.trimStart()); // "Hola Mundo   "
console.log(texto4.trimEnd()); // "  Hola Mundo"


//toLowerCase() , toUpperCase()

const texto5 = 'Javascript'
console.log(texto5.toLowerCase()); // "javascript"
console.log(texto5.toUpperCase()); // "JAVASCRIPT"

//includes(subcadena)

const contenido = 'Aprende Javascript esde cero';
console.log(contenido.includes('Javascript')); // true
console.log(contenido.includes('python')); // false

// startsWith() - endsWith()

const archivo ='documento.md';
console.log(archivo.startsWith('doc')); // true
console.log(archivo.endsWith('.md')); // true

//replace () y replaceAll()'

const texto6 = 'HolaMundo, Hola Javascript';
console.log(texto6.replace('Hola', 'Hi')),
console.log(texto6.replaceAll('Hola', 'Hi'));
console.log(texto6);


// strings 

const nombre = 'JavaScript';
const version = 'ES6';

//console.log(nombre, version);

const mensaje = 'Bienvenido a' + nombre + 'version:' + version;
//console.log(mensaje);

// Template literls

const mensaje2 = `bienvenido y Bienvenido a el curso de ${nombre}, en su version ${version}`;
console.log(mensaje2);

// Expresiones

const precio= 100;
const cantidad = 3;
const total =`Total: ${precio * cantidad}`;
console.log(typeof total);

//miltilinea

const nota = `
# Mi Nota
este esl el contenido

- Nota 1
- Nota 2
- Nota 3
`;