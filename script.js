const topicinput=document.getElementById("topicinput");
const botscontainer=document.getElementById("botscontainer");
const addbotbtn=document.getElementById("addbot");
const startbtn=document.getElementById("startbtn");
const output=document.getElementById("output");

let bots=[];

addbotbtn.addEventListener("click",()=>{
    const botdiv=document.createElement("div");
    botdiv.innerHTML=`
    <input placeholder="Bot Name">
    <input placeholder="Bot personality">
    `;
    botscontainer.appendChild(botdiv);
});

startbtn.addEventListener("click",()=>{
    bots=[];
    const botdivs=botscontainer.querySelectorAll("div");
    botdivs.forEach(botdiv=>{
        const input=botdiv.querySelectorAll("input");
        const name=input[0].value;
        const personality=input[1].value;
        if(name && personality){
            bots.push({
                name,
                personality,
                score:0
            });
        }
    });
    if(bots.length <2){
        alert("Please add at least two bots to start the game.");
        return;
    }
    runGame();
});

function runGame(){
    output.innerHTML="";
    let round=1;

    while (bots.length >1){
        output.innerHTML+=`<h3>Round ${round}</h3>`;
        bots.forEach(bot=>{
            bot.score=Math.floor(Math.random()*30) +1;
            output.innerHTML+=`<p><strong>${bot.name}</strong> (${bot.personality}) scored ${bot.score}</p>`;
    });
    bots.sort((a,b)=>b.score-a.score);
    const eliminated=bots.pop();
    output.innerHTML+=`<p> Eliminated : ${eliminated.name} </p><hr>`;
    round++;
}
    output.innerHTML+=`<h2>Winner: ${bots[0].name}</h2>`;
}