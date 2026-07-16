const alphaToMorse = {
    a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.",
    g: "--.", h: "....", i: "..", j: ".---", k: "-.-", l: ".-..",
    m: "--", n: "-.", o: "---", p: ".--.", q: "--.-", r: ".-.",
    s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-",
    y: "-.--", z: "--..", " ": " ", ".": "/"
};

const morseToAlpha = {
    ".-": "a", "-...": "b", "-.-.": "c", "-..": "d", ".": "e", "..-.": "f",
    "--.": "g", "....": "h", "..": "i", ".---": "j", "-.-": "k", ".-..": "l",
    "--": "m", "-.": "n", "---": "o", ".--.": "p", "--.-": "q", ".-.": "r",
    "...": "s", "-": "t", "..-": "u", "...-": "v", ".--": "w", "-..-": "x",
    "-.--": "y", "--..": "z", " ": " ", "/": "."
};

const morse = [
    ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..",
    "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."
];

const letters = "abcdefghijklmnopqrstuvwxyz";

const message = {
    paragraph: document.getElementById("displayer"),
    display: function (text) {
        this.paragraph.innerText = text;
        console.log(text);
    }
};

function getRandomPick(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function check() {
    answer = input.value;
    input.value = "";
    if (answer.toLowerCase() == reponse) {
        message.display("Oui, c'est la bonne reponse!");
    } else {
        message.display(`Non, ce n'est pas la bonne reponse, la reponse etait ${reponse.toUpperCase()}`);
    }
}

function getMorseOf(text) {
    let result = [];
    for (let i = 0; i < text.length; i++) {
        let letter = text[i].toLowerCase();
        result.push(alphaToMorse[letter] || '?');
    }
    return result.join('/');
}

function getAlphaOf(text) {
    return morseToAlpha[text] || '?';
}

let reponse;
let answer;
let question;

const input = document.getElementById("input");

function newQuestion() {
    let pick = Math.random();
    if (pick < 0.5) {
        question = getRandomPick(letters);
        message.display(`Comment ecrit-on ${question.toUpperCase()} en morse?`);
        reponse = getMorseOf(question);
    } else {
        question = getRandomPick(morse);
        message.display(`Que veut dire ${question} ?`);
        reponse = getAlphaOf(question);
    }
    input.value = null;

}

newQuestion();

input.addEventListener("keydown", function (event) {
    if (event.key === 'Enter') {
        check();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === 'ArrowRight') {
        newQuestion();
    }
});
