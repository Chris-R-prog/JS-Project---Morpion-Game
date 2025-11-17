const rules = document.querySelector(".game-rules")
const mode = document.getElementById("mode")
const imgContainer = document.querySelector(".image-container")
const displayPlayerTwo = document.getElementById("playerTwo")
const inputOne = document.getElementById("playerNameOne")
const inputTwo = document.getElementById("playerNameTwo")
const buttonPlayerOne = document.getElementById("buttonPlayerOne")
const buttonPlayerTwo = document.getElementById("buttonPlayerTwo")
const playerOneName = document.getElementById("playerOneName")
const playerTwoName = document.getElementById("playerTwoName")
const btnP1Update = document.getElementById("btnP1Update")
const btnP2Update = document.getElementById("btnP2Update")
const firstPlayerNameDisplay = document.getElementById("firstPlayerNameDisplay")
const secondPlayerNameDisplay = document.getElementById("secondPlayerNameDisplay")
const errorMessage = document.querySelector(".error-message")
const gameContainer = document.querySelector(".game-container")
const gameDisplay = document.querySelector(".game-display")
const game = document.querySelector(".game-area")
const controls = document.querySelector('.controls')
const endGameDisplay = document.querySelector(".end-game-display")
const endTitle = document.querySelector(".end-title")
const vainqueur = document.querySelector(".vainqueur")
const replay = document.getElementById("replay")
const cells = document.querySelectorAll(".cell")

let playerOneNameVar = "";
let playerTwoNameVar = "";
let selectMode = "default";
let round = "X"

// tableau des combinaisons gagnantes 
const WINNING = [
    [0,1,2],[3,4,5],[6,7,8], 
    [0,3,6],[1,4,7],[2,5,8], 
    [0,4,8],[2,4,6]          
];

// index des cases -- toutes disponibles au début du jeu
let availableCells = [0,1,2,3,4,5,6,7,8]

//initialisation du tableau des choix des joueurs
const players = { X: [], O: [] }

// Gestion des noms de joueurs saisie et mode 2 joueurs ou contre l'ordinateur
function init(){
  rules.classList.remove('hidden')
  gameDisplay.classList.add('hidden')
  endGameDisplay.classList.add('hidden')
  errorMessage.style.opacity = "0"

  buttonPlayerOne.addEventListener("click", setUpPlayerOne)
  buttonPlayerTwo.addEventListener("click", setUpPlayerTwo)

  mode.addEventListener("click", () => {
      errorMessage.style.opacity = "0"
      const onePlayer = inputTwo.classList.toggle("one-player")
      if(onePlayer){
          onePlayerMode()
      }else{
          mode.textContent = "Mode 2 joueurs"
          selectMode = "default"
          twoPlayersMode()
      }
      })

  function onePlayerMode(){
      inputOne.focus()
      mode.textContent = "Contre l'ordinateur"
      selectMode = "computer"
      playerTwoNameVar = "Ordinateur"
      inputTwo.classList.add('hidden')
      buttonPlayerTwo.classList.add('hidden')
      btnP2Update.classList.add('hidden')
      playerTwoName.style.display ="inline-block"
      playerTwoName.textContent = playerTwoNameVar
  }

  function twoPlayersMode(){
      mode.textContent = "2 joueurs"
      selectMode = "default"
      inputTwo.classList.remove('hidden')
      inputTwo.focus()
      buttonPlayerTwo.classList.remove('hidden')
      btnP2Update.classList.add('hidden')
      playerTwoName.classList.add('hidden')
      playerTwoName.textContent = ""
  }

  function setUpPlayerOne(){
  let newName = inputOne.value.trim()
  if (!newName) {
      errorMessage.style.opacity = '1';
      errorMessage.textContent = "Vous n'avez pas saisi de nom Joueur 1";
      inputOne.focus();
      return;
      }
      playerOneNameVar = newName
      errorMessage.style.opacity = "0"
      inputOne.value = ""
      inputOne.classList.add('hidden')
      buttonPlayerOne.classList.add('hidden')
      playerOneName.classList.remove('hidden')
      playerOneName.textContent = playerOneNameVar
      btnP1Update.classList.remove('hidden')

      btnP1Update.addEventListener("click", ()=>{
      inputOne.classList.remove('hidden')
      inputOne.focus()
      playerOneName.classList.add('hidden')
      inputOne.value = playerOneNameVar
      buttonPlayerOne.classList.remove('hidden')
      btnP1Update.classList.add('hidden')
      })
  }

  function setUpPlayerTwo(){
  let newName = inputTwo.value.trim()
  if (!newName) {
      errorMessage.style.opacity = '1';
      errorMessage.textContent = "Vous n'avez pas saisi de nom Joueur 2";
      inputTwo.focus();
      return;
      }
      playerTwoNameVar = newName
      errorMessage.style.opacity = "0"
      inputTwo.value = ""
      inputTwo.classList.add('hidden')
      buttonPlayerTwo.classList.add('hidden')
      playerTwoName.classList.remove('hidden')
      playerTwoName.textContent = playerTwoNameVar
      btnP2Update.classList.remove('hidden')

  btnP2Update.addEventListener("click", ()=>{
      inputTwo.classList.remove('hidden')
      inputTwo.focus()
      playerTwoName.classList.add('hidden')
      inputTwo.value = playerTwoNameVar
      buttonPlayerTwo.classList.remove('hidden')
      btnP2Update.classList.add('hidden')
      })  
  }

}

//vérification de la validité du nom des joueurs
function isValidName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

// Tirage au sort du joueur qui commence en mode 2 joueurs
function firstPlayer(){
  if(selectMode === "default"){
    errorMessage.style.color = "hsl(221.34, 97.06%, 53.5%)"
    errorMessage.style.fontSize = "2rem"
    draw = Math.floor(Math.random()*2)
      if(draw === 0){
        firstPlayerNameDisplay.textContent = playerOneNameVar
        secondPlayerNameDisplay.textContent = playerTwoNameVar
        errorMessage.style.opacity = "1"
        errorMessage.textContent = `Tirage au sort... : ${playerOneNameVar} commence.`
        setTimeout(start, 1500)
        function start() {
          Game()
        }
        
      }else{
        firstPlayerNameDisplay.textContent = playerTwoNameVar
        secondPlayerNameDisplay.textContent = playerOneNameVar
        errorMessage.style.opacity = "1"
        errorMessage.textContent = `Tirage au sort : ${playerTwoNameVar} commence.`
        setTimeout(start, 1500)
          function start() {
          Game()
        }
      }

    }else{
    firstPlayerNameDisplay.textContent = playerOneNameVar
    secondPlayerNameDisplay.textContent = playerTwoNameVar
    Game()
  }
}

// vérifibation à chaque tour qu'il reste des cases à jouer => le jeu n'est pas fini
function remainingCells() {
  if(availableCells.length !== 0){
    return
  }else{
    endGame()
  }
}

//initialisation des cases du jeu 
function cellsCreation() {
  for(let i = 0; i < 9; i++){
    const cell = document.createElement('button')
    cell.className = "cell"
    cell.type = "button"
    cell.value = i
    game.appendChild(cell)
    cell.addEventListener("click", (e) => {
      const clickedCell = e.currentTarget;
      const index = Number(cell.value);
      cellUpdate(clickedCell, index);
    })
  }
}

// mise à jour des cases en fonction des choix du ou des joueurs 
function cellUpdate(clickedCell, index){
  clickedCell.textContent = round
  availableCells = availableCells.filter(availableCell => availableCell !== index)
  players[round].push(index)
  clickedCell.classList.add(round)
  checkWin(players[round])
  remainingCells()
  RoundManagement()
}

// vérification après chaque tour qu'il n'y a pas de combinaison gagnante
function checkWin(playerMoves){
  const win = WINNING.filter(combo => combo.every(cell => playerMoves.includes(cell)))
  if (win.length > 0) {
    console.log("victoire")
    win[0].forEach(i => {
    const btn = document.querySelector(`button[value="${i}"]`);
    btn.classList.add("win")
    })
    winEnd(round)
  } else {
    return
  }
}

// gestion des rounds
function RoundManagement(){
  if(selectMode === "default"){
    round = (round === "X") ? "O" : "X";
  }else{
    round = (round === "X") ? "O" : "X";
    if(round === "O"){    
      computer(players)
    }
  }
}

// logique de jeu de l'ordinateur
function computer(players) {
  const computerMoves = players.O;
  const humanMoves = players.X;

  //1 - l'ordinateur peut-il gagner
  const winningMoves = twoOfThree(computerMoves);
  
  if(winningMoves.length !== 0){
    const btn = document.querySelector(`button[value="${winningMoves[0]}"]`);
    cellUpdate(btn, winningMoves[0])
    return
  }

  //2 - l'ordinateur peut-il perdre
  const loosingMoves = twoOfThree(humanMoves);

  if(loosingMoves.length !== 0){
    const btn = document.querySelector(`button[value="${loosingMoves[0]}"]`);
    cellUpdate(btn, loosingMoves[0])
    return
  }

  // Case au hasard
  const randomTurn = availableCells[Math.round(Math.random() * (availableCells.length))]

  const btn = document.querySelector(`button[value="${randomTurn}"]`);
      cellUpdate(btn, randomTurn)
}

// détection des cases à jouer en priorité
function twoOfThree(players){
    const twoInARow = [];

    for (const combo of WINNING) {
    let count = 0;
    let freeCell = null;

    for (let i = 0; i < combo.length; i++) {
      const cell = combo[i];
      if (players.includes(cell)) {
        count++;
      } else if (availableCells.includes(cell)) {
        freeCell = cell;
      }
    }
    
    if (count === 2 && freeCell !== null) {
      twoInARow.push(freeCell);
      return twoInARow
    }
  }
  return twoInARow
}

function winEnd(round){
  console.log(round);
  endGameDisplay.style.display = "flex"
  endGameDisplay.position = "absolute"
  game.style.opacity = "0.3"
  endTitle.textContent = "Victoire !"
  if(round === "X"){
    vainqueur.textContent = `${firstPlayerNameDisplay.textContent} est le vainqueur !`
  }else{
    vainqueur.textContent = `${secondPlayerNameDisplay.textContent} est le vainqueur !`
  }
  replay.addEventListener("click", () => {gameReplay()})
}

function endGame(){
  endGameDisplay.style.display = "flex"
  endGameDisplay.position = "absolute"
  game.style.opacity = "0.3"
  replay.addEventListener("click", () => {gameReplay()})
}

function gameReplay(){
 location.reload();
}

// fonction globale du jeu 
function Game(){ 
gameDisplay.classList.remove('hidden')
endGameDisplay.classList.add('hidden')
game.classList.remove('hidden')
document.removeEventListener("keydown", onEnterKey);
rules.classList.add('hidden')
imgContainer.classList.add('hidden')

cellsCreation()
}

//Début du jeu
init()
function onEnterKey(event) {
  if (event.key === "Enter") {
    if (!isValidName(playerOneNameVar) || !isValidName(playerTwoNameVar)) {
      errorMessage.style.opacity = "1"
      errorMessage.textContent = "Les noms de joueurs ne sont pas encore définis"
      return
    }
    firstPlayer()
  }
}

document.addEventListener("keydown", onEnterKey)