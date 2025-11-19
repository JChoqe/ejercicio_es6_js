/*
6.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de los alumnos usando la función .reduce().
*/
const exams = [
    { name: 'Yuyu Cabeza Crack', score: 5 },
    { name: 'Maria Aranda Jimenez', score: 1 },
    { name: 'Cristóbal Martínez Lorenzo', score: 6 },
    { name: 'Mercedez Regrera Brito', score: 7 },
    { name: 'Pamela Anderson', score: 3 },
    { name: 'Enrique Perez Lijó', score: 6 },
    { name: 'Pedro Benitez Pacheco', score: 8 },
    { name: 'Ayumi Hamasaki', score: 4 },
    { name: 'Robert Kiyosaki', score: 2 },
    { name: 'Keanu Reeves', score: 10 }
]
const suma = exams.reduce((acc, { score }) => acc + score, 0);
console.log(suma);

/*
6.2 Dado el mismo array, haz una suma de todos las notas de los examenes de los alumnos que esten aprobados usando la función .reduce().
*/
const sumApproved = exams.reduce((acc, { score }) =>
    score >= 5 ? acc + score : acc
    , 0);
console.log(sumApproved);

/*
6.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce().
*/
const media = exams.reduce((acc, { score }, i) => {
    if (exams.length - 1 === i) return (acc + score) / exams.length;
    return acc + score;
}, 0);
console.log(media);