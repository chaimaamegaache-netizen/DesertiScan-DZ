// Navigation mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Quiz interactif : une seule réponse par question.
const questions = [
 {q:"Quel élément caractérise particulièrement le climat steppique ?",a:["Des pluies abondantes toute l'année","Des précipitations faibles et irrégulières","Une humidité constante"],correct:1,why:"Les milieux steppiques connaissent généralement des précipitations limitées et très variables."},
 {q:"Quelle plante est connue sous le nom d'alfa ?",a:["Stipa tenacissima","Olea europaea","Quercus suber"],correct:0,why:"Stipa tenacissima est une graminée vivace appelée alfa."},
 {q:"La désertification correspond à…",a:["Une simple journée sans pluie","La dégradation des terres dans les zones sèches","La formation naturelle de toutes les dunes"],correct:1,why:"La désertification est une dégradation des terres liée à plusieurs facteurs climatiques et humains."},
 {q:"Quel effet peut avoir un pâturage excessif ?",a:["Une diminution du couvert végétal","Une augmentation automatique de la fertilité","La disparition de la sécheresse"],correct:0,why:"Une pression pastorale trop forte peut empêcher la végétation de se régénérer."},
 {q:"Quel indicateur peut être utilisé pour suivre l'état d'un parcours ?",a:["La couleur des bâtiments","Le couvert végétal et la diversité floristique","Le nombre de routes"],correct:1,why:"Le couvert végétal et la composition floristique font partie des indicateurs utiles au suivi écologique."}
];
let currentQuestion = 0, score = 0, answered = false;
const qText=document.getElementById("questionText"), answers=document.getElementById("answers"),
 feedback=document.getElementById("feedback"), nextBtn=document.getElementById("nextQuestion");
function renderQuestion(){
 const item=questions[currentQuestion]; answered=false;
 document.getElementById("quizProgress").textContent=`QUESTION ${currentQuestion+1} / ${questions.length}`;
 document.getElementById("quizScoreLabel").textContent=`${score} POINT${score>1?"S":""}`;
 document.getElementById("quizProgressBar").style.width=`${(currentQuestion+1)/questions.length*100}%`;
 qText.textContent=item.q; feedback.textContent=""; answers.innerHTML=""; nextBtn.disabled=true;
 item.a.forEach((answer,index)=>{
  const button=document.createElement("button"); button.className="answer-option"; button.textContent=`${String.fromCharCode(65+index)}. ${answer}`;
  button.addEventListener("click",()=>chooseAnswer(index)); answers.appendChild(button);
 });
 nextBtn.textContent=currentQuestion===questions.length-1?"Voir mon résultat →":"Question suivante →";
}
function chooseAnswer(index){
 if(answered)return; answered=true;
 const item=questions[currentQuestion], buttons=[...answers.children];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");if(i===index&&i!==item.correct)b.classList.add("wrong");});
 if(index===item.correct){score++;feedback.textContent="Bonne réponse ! "+item.why;feedback.style.color="#47764b";}
 else{feedback.textContent="Pas tout à fait. "+item.why;feedback.style.color="#a45e49";}
 document.getElementById("quizScoreLabel").textContent=`${score} POINT${score>1?"S":""}`;
 nextBtn.disabled=false;
}
nextBtn.addEventListener("click",()=>{
 if(!answered)return;
 if(currentQuestion<questions.length-1){currentQuestion++;renderQuestion();}
 else{
  qText.textContent=`Votre résultat : ${score} / ${questions.length}`;
  answers.innerHTML="";feedback.textContent=score>=4?"Excellent ! Vous avez bien compris les notions essentielles.":score>=3?"Bon travail ! Relisez les explications pour consolider vos connaissances.":"Continuez à explorer les sections du site, puis recommencez le quiz.";
  nextBtn.disabled=true;nextBtn.textContent="Quiz terminé";
 }
});
document.getElementById("restartQuiz").addEventListener("click",()=>{currentQuestion=0;score=0;renderQuestion();});
renderQuestion();

// Simulation pédagogique simplifiée. Les coefficients sont illustratifs, non calibrés.
const controls={
 drought:document.getElementById("drought"),
 grazing:document.getElementById("grazing"),
 vegetation:document.getElementById("vegetation")
};
function updateSimulation(){
 const d=Number(controls.drought.value), g=Number(controls.grazing.value), v=Number(controls.vegetation.value);
 document.getElementById("droughtValue").textContent=d+" %";
 document.getElementById("grazingValue").textContent=g+" %";
 document.getElementById("vegetationValue").textContent=v+" %";
 // Indice illustratif pondéré : sécheresse et pâturage augmentent la vulnérabilité,
 // tandis qu'un couvert végétal initial élevé la réduit.
 const vulnerability=Math.round(Math.max(0,Math.min(100,d*.38+g*.37+(100-v)*.25)));
 const estimatedCover=Math.round(Math.max(0,Math.min(100,v-(d*.22)-(g*.28))));
 document.getElementById("vulnerability").textContent=vulnerability;
 document.getElementById("meterFill").style.width=vulnerability+"%";
 document.getElementById("coverEstimate").textContent=estimatedCover+" %";
 let title,description;
 if(vulnerability<30){title="Vulnérabilité faible dans le modèle";description="Les paramètres choisis représentent une pression relativement limitée. Un suivi de terrain reste nécessaire.";}
 else if(vulnerability<60){title="Vulnérabilité modérée dans le modèle";description="La combinaison des facteurs peut fragiliser le parcours. Une gestion adaptée peut limiter les pressions.";}
 else{title="Vulnérabilité élevée dans le modèle";description="Les facteurs sélectionnés indiquent une forte pression théorique. La protection du sol et la régénération végétale deviennent prioritaires.";}
 document.getElementById("riskTitle").textContent=title;
 document.getElementById("riskText").textContent=description;
}
Object.values(controls).forEach(input=>input.addEventListener("input",updateSimulation));
document.getElementById("resetSimulation").addEventListener("click",()=>{
 controls.drought.value=40;controls.grazing.value=35;controls.vegetation.value=65;updateSimulation();
});
updateSimulation();
