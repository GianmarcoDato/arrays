const teachers = [
  'Nathan',
  'Ed',
  'Fabio',
  'Phil',
  'Carlo',
  'Lewis',
  'Luca'
]; // NON MODIFICARE QUESTA VARIABILE

// 1. Utilizzando un indice sull'array teachers, cambia il valore della
// variabile fourthTeacher qui sotto in modo che sia il quarto insegnante elencato nell'array
const fourthTeacher =  teachers.at(3) ;
console.log( fourthTeacher );
console.log(teachers);



// 2. Sostituisci il quinto insegnante nell'array teachers con 'Patrick'
const fifthTeacher = teachers.splice(4,1, "Patrick");
console.log ("L'insegnante sostituito è: ", fifthTeacher);
console.log(teachers);

// 3. Rimuovi l'ultimo insegnante dall'array e salvalo nella variabile lastTeacher qui sotto
const lastTeacher = teachers.pop();
console.log("l'insegnante rimosso è:", lastTeacher);
console.log(teachers);

// 4. Rimuovi il primo insegnante dall'array e salvalo nella variabile firstTeacher qui sotto
const firstTeacher = teachers.shift();
console.log("l'insegnante rimosso è: ",firstTeacher);
console.log(teachers);

// 5. Aggiungi un insegnante di nome 'Vanessa' alla fine dell'array teachers
const newTeacher = teachers.push("Vanessa");
console.log(teachers);
console.log(newTeacher);
// 6. Aggiungi un insegnante di nome 'Sarah' all'inizio dell'array teachers
const newFirstTeacher = teachers.unshift("Sarah");
console.log(newFirstTeacher);
console.log(teachers);

// 7. Trova l'indice dell'insegnante 'Lewis' nell'array teachers
// e salvalo nella variabile lewisIndex
const lewisIndex = teachers.indexOf('Lewis');
console.log(lewisIndex);

// 8. Verifica se l'array teachers è vuoto
// e salva il risultato nella variabile isTeachersEmpty
const isTeachersEmpty = teachers.length;
console.log( "Il numero di elementi presenti è: ",isTeachersEmpty, );
console.log(teachers);
