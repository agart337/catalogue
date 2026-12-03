// const button = document.querySelector('button');

// button.addEventListener('click', function () {
//     confetti({
//         shapes: ['circle', 'square', 'star'],
//         colors: ['#838fda', '#cdfe96', '#dd99b7', '#ff2c2c', 'yellow']
//     });
// });

const button = document.querySelector('button');

const size = 3;
const letterB = confetti.shapeFromText({ text: 'B', scalar: size, color: '#fff700', fontFamily: 'Arial' });
const letterA = confetti.shapeFromText({ text: 'A', scalar: size, color: '#cdfe96', fontFamily: 'Times New Roman' });
const letterE = confetti.shapeFromText({ text: 'E', scalar: size, color: '#00d5ff', fontFamily: 'Courier' });

button.addEventListener('click', function () {
    confetti({
        shapes: [letterB, letterA, letterE],
        scalar: size,
        ticks: 1000,
        spread: 360,
        particleCount: 500,
    });
});