
const SIZE=10, WIN=5;
let board=Array.from({length:SIZE},()=>Array(SIZE).fill(""));
let gameOver=false;

const boardEl=document.getElementById("board");
const statusEl=document.getElementById("status");

function draw(){
 boardEl.innerHTML="";
 for(let r=0;r<SIZE;r++){
  for(let c=0;c<SIZE;c++){
   const cell=document.createElement("div");
   cell.className="cell "+board[r][c];
   cell.onclick=()=>playerMove(r,c);
   boardEl.appendChild(cell);
  }
 }
}

function playerMove(r,c){
 if(gameOver||board[r][c]) return;
 board[r][c]="red";
 draw();

 if(checkWin(r,c,"red")){
   statusEl.textContent="Pobijedio si!";
   gameOver=true;
   return;
 }

 setTimeout(aiMove,250);
}

function aiMove(){
 if(gameOver) return;

 let best=null;
 let bestScore=-99999;

 for(let r=0;r<SIZE;r++){
  for(let c=0;c<SIZE;c++){
   if(board[r][c]!="") continue;

   let score=0;

   board[r][c]="yellow";
   if(checkWin(r,c,"yellow")) score+=10000;
   score+=evaluate(r,c,"yellow")*15;
   board[r][c]="";

   board[r][c]="red";
   if(checkWin(r,c,"red")) score+=9000;
   score+=evaluate(r,c,"red")*20;
   board[r][c]="";

   if(score>bestScore){
      bestScore=score;
      best=[r,c];
   }
  }
 }

 if(!best) return;

 const [r,c]=best;
 board[r][c]="yellow";
 draw();

 if(checkWin(r,c,"yellow")){
   statusEl.textContent="AI je pobijedio 🤖";
   gameOver=true;
   return;
 }

 statusEl.textContent="Ti si na potezu 🔴";
}

function evaluate(r,c,color){
 const dirs=[[1,0],[0,1],[1,1],[1,-1]];
 let score=0;
 for(const [dr,dc] of dirs){
   score+=count(r,c,dr,dc,color)+count(r,c,-dr,-dc,color);
 }
 return score;
}

function count(r,c,dr,dc,color){
 let n=0;
 r+=dr;c+=dc;
 while(r>=0&&r<SIZE&&c>=0&&c<SIZE&&board[r][c]===color){
   n++;
   r+=dr;c+=dc;
 }
 return n;
}

function checkWin(r,c,color){
 const dirs=[[1,0],[0,1],[1,1],[1,-1]];
 for(const [dr,dc] of dirs){
   let total=1+count(r,c,dr,dc,color)+count(r,c,-dr,-dc,color);
   if(total>=WIN) return true;
 }
 return false;
}

document.getElementById("reset").onclick=()=>{
 board=Array.from({length:SIZE},()=>Array(SIZE).fill(""));
 gameOver=false;
 statusEl.textContent="Ti si 🔴 Crveni";
 draw();
};

draw();
