

let sprache = "de";

const texte = {
de: {
titel: "Body Tracker",
gewicht: "Gewicht (kg)",
groesse: "Größe (cm)",
alter: "Alter",
button: "Berechnen",
hinweis: "Hinweis: Nur Richtwerte, keine medizinische Beratung.",
untergewicht: "Untergewicht",
normalgewicht: "Normalgewicht",
uebergewicht: "Übergewicht",
abnehmen: "Du solltest {x} kg abnehmen",
zunehmen: "Du solltest {x} kg zunehmen",
zielgewicht: "Zielgewicht",
kalorien: "Kalorienbedarf",
fehler: "Bitte alle Felder ausfüllen!",
mann: "Mann",
frau: "Frau",
wenig: "Wenig aktiv",
mittel: "Mittel aktiv",
viel: "Sehr aktiv"
},
en: {
titel: "Body Tracker",
gewicht: "Weight (kg)",
groesse: "Height (cm)",
alter: "Age",
button: "Calculate",
hinweis: "Note: These are only estimates, not medical advice.",
untergewicht: "Underweight",
normalgewicht: "Normal weight",
uebergewicht: "Overweight",
abnehmen: "You should lose {x} kg",
zunehmen: "You should gain {x} kg",
zielgewicht: "Target weight",
kalorien: "Daily calories",
fehler: "Please fill all fields!",
mann: "Male",
frau: "Female",
wenig: "Low activity",
mittel: "Moderate activity",
viel: "High activity"
},
fr: {

titel: "Body Tracker",
gewicht: "Poids (kg)",
groesse: "Taille (cm)",
alter: "Âge",
button: "Calculer",
hinweis: "Remarque : estimations uniquement, pas un avis médical.",
untergewicht: "Insuffisance pondérale",
normalgewicht: "Poids normal",
uebergewicht: "Surpoids",
abnehmen: "Vous devriez perdre {x} kg",
zunehmen: "Vous devriez prendre {x} kg",
zielgewicht: "Poids cible",
kalorien: "Besoin calorique",
fehler: "Veuillez remplir tous les champs !",
mann: "Homme",
frau: "Femme",
wenig: "Peu actif",
mittel: "Modérément actif",
viel: "Très actif"
},
ar: {
titel: "Body Tracker",
gewicht: "الوزن (كغ)",
groesse: "الطول (سم)",
alter: "العمر",
button: "احسب",
hinweis: "ملاحظة: هذه تقديرات فقط وليست نصيحة طبية.",
untergewicht: "نقص في الوزن",
normalgewicht: "وزن طبيعي",
uebergewicht: "زيادة في الوزن",
abnehmen: "يجب أن تخسر {x} كغ",
zunehmen: "يجب أن تكتسب {x} كغ",
zielgewicht: "الوزن المثالي",
kalorien: "السعرات الحرارية",
fehler: "يرجى ملء جميع الحقول!",
mann: "ذكر",
frau: "أنثى",
wenig: "نشاط قليل",
mittel: "نشاط متوسط",
viel: "نشاط مرتفع"
}

};
function spracheWechseln() {
sprache = document.getElementById("sprache").value;


document.querySelector("h1").innerText = texte[sprache].titel;

document.getElementById("gewicht").placeholder = texte[sprache].gewicht;
document.getElementById("groesse").placeholder = texte[sprache].groesse;
document.getElementById("alter").placeholder = texte[sprache].alter;

document.querySelector("button").innerText = texte[sprache].button;


document.querySelector("p[style]").innerText = texte[sprache].hinweis;
document.getElementById("optMann").innerText = texte[sprache].mann;
document.getElementById("optFrau").innerText = texte[sprache].frau;
document.getElementById("optMann").innerText = texte[sprache].mann;
document.getElementById("optFrau").innerText = texte[sprache].frau;

document.getElementById("optWenig").innerText = texte[sprache].wenig;
document.getElementById("optMittel").innerText = texte[sprache].mittel;
document.getElementById("optViel").innerText = texte[sprache].viel;

}

function berechnen() {
    

let gewicht = parseFloat(document.getElementById("gewicht").value);
let groesse = parseFloat(document.getElementById("groesse").value);
let alter = parseInt(document.getElementById("alter").value);
let geschlecht = document.getElementById("geschlecht").value;
let aktivitaet = document.getElementById("aktivitaet").value;

// ❗ Eingabe prüfen
if (!gewicht || !groesse || !alter) {
alert(texte[sprache].fehler);
return;
}

let groesseMeter = groesse / 100;

// BMI
let bmi = gewicht / (groesseMeter * groesseMeter);

// Zielgewicht
let zielgewicht = 22 * (groesseMeter * groesseMeter);

// BMR
let bmr;
if (geschlecht === "mann") {
bmr = 10 * gewicht + 6.25 * groesse - 5 * alter + 5;
} else {
bmr = 10 * gewicht + 6.25 * groesse - 5 * alter - 161;
}

// Aktivität
let faktor = 1.2;
if (aktivitaet === "mittel") faktor = 1.55;
if (aktivitaet === "viel") faktor = 1.9;

let kalorien = bmr * faktor;

// Empfehlung
let differenz = gewicht - zielgewicht;
let empfehlung;

if (differenz > 0) {
empfehlung = texte[sprache].abnehmen.replace("{x}", differenz.toFixed(1));
} else {
empfehlung = texte[sprache].zunehmen.replace("{x}", Math.abs(differenz).toFixed(1));
}


// BMI Text + Farbe
let bmiText = "";
let bmiFarbe = "";

if (bmi < 18.5) {
bmiText = texte[sprache].untergewicht;
bmiFarbe = "orange";
} else if (bmi < 25) {
bmiText = texte[sprache].normalgewicht;
bmiFarbe = "green";
} else {
bmiText = texte[sprache].uebergewicht;
bmiFarbe = "red";
}


// Ausgabe
let bmiEl = document.getElementById("bmi");
bmiEl.innerHTML = "BMI: <b>" + bmi.toFixed(1) + "</b> (" + bmiText + ")";
bmiEl.style.color = bmiFarbe;

document.getElementById("zielgewicht").innerHTML =
texte[sprache].zielgewicht +": <b>" + zielgewicht.toFixed(1) + " kg</b>";

document.getElementById("empfehlung").innerHTML =
"<b>" + empfehlung + "</b>";

document.getElementById("kalorien").innerHTML =
texte[sprache].kalorien +": <b>" + Math.round(kalorien) + " kcal</b>";


// Enter Taste
document.addEventListener("keypress", function(e) {
if (e.key === "Enter") {
berechnen();
}
})
}
function toggleDarkMode(){
    document.body.classList.toggle("dark");

    if (document.bocy.classLit.contains("dark")){
        localStorage.setItem("darkMode", "on");
    }else{
        localStorage.setItem("darkMode", "off");
    }
}

window.addEventListener("loas",function(){
    if (localStorage.getItem("darkMode") === "on"){
        document.body.classList.add("dark");
    }
})

window.addEventListener("load", function(){
setTimeout(() =>{
    const splash = document.getElementById("splash-screen");
    splash.style.opacity = "0";
    splash.style.transition = "0.5s ease";
    setTimeout(() =>{
        splash.style.display = "none";

    },500);

},1500);

});
