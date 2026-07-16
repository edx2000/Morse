const alphaToMorse = {
    a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.",
    g: "--.", h: "....", i: "..", j: ".---", k: "-.-", l: ".-..",
    m: "--", n: "-.", o: "---", p: ".--.", q: "--.-", r: ".-.",
    s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-",
    y: "-.--", z: "--..", " ": " ", ".":"/"
};
function getMorseOf(text) {
    let result = [];
    for (let i = 0; i < text.length; i++) {
        let letter = text[i].toLowerCase();
        result.push(alphaToMorse[letter] || '?');
    }
    return result.join('/');
}
const message = {
    paragraph: document.getElementById("displayer"),
    display: function(text) {
        this.paragraph.innerText = text;
        console.log(text);
    }
};

function translate() {
    const inputText = document.getElementById("input").value;
    console.log("Texte d'entrée : ", inputText);
    const translatedText = getMorseOf(inputText);
    console.log("Texte traduit : ", translatedText);
    message.display(translatedText);
}
function copy(){
    navigator.clipboard.write(message.paragraph.value)
}
input.oninput=translate;