var tela = 0
var acertos = 0
var vidas = 3
var respondido = false
var indicePergunta = 0
var bloqueioInicial = false

var tempoRestante = 200

var img
var somAcerto
var somErro

var quiz = [
  { q: "Qual é a estrela mais próxima da Terra?", a: ["Betelgeuse", "Alpha Centauri", "Sirius", "Sol"], c: 4 },
  { q: "Qual planeta é conhecido como planeta vermelho?", a: ["Terra", "Marte", "Vênus", "Júpiter"], c: 2 },
  { q: "Qual é a galáxia onde vivemos?", a: ["Via Láctea", "Andrômeda", "Olho Negro", "Triângulo"], c: 1 },
  { q: "Qual planeta possui os anéis mais famosos?", a: ["Júpiter", "Saturno", "Urano", "Netuno"], c: 2 },
  { q: "O que é uma supernova?", a: ["Explosão estelar", "Planeta gigante", "Asteroide", "Cometa"], c: 1 },
  { q: "Qual é a velocidade da luz aproximadamente?", a: ["100.000 km/s", "150.000 km/s", "1.000.000 m/s", "300.000.000 m/s"], c: 4 },
  { q: "Qual é o maior planeta do Sistema Solar?", a: ["Terra", "Júpiter", "Netuno", "Saturno"], c: 2 },
  { q: "Qual destes é um satélite natural?", a: ["Lua", "Sol", "Vênus", "Marte"], c: 1 },
  { q: "Qual força mantém os planetas em órbita?", a: ["Elétrica", "Gravidade", "Magnetismo", "Nuclear"], c: 2 },
  { q: "O Sol é uma...", a: ["Galáxia", "Estrela", "Nebulosa", "Planeta"], c: 2 },
  { q: "O que a Lua não faz?", a: ["Girar", "Aparecer no céu", "Emitir luz própria", "Refletir luz"], c: 3 },
  { q: "Quantos planetas existem no Sistema Solar?", a: ["7", "8", "9", "10"], c: 2 },
  { q: "As estrelas mais quentes são de cor...", a: ["Vermelha", "Branca", "Azul", "Amarela"], c: 3 },
  { q: "Qual planeta é o mais próximo do Sol?", a: ["Mercúrio", "Terra", "Marte", "Vênus"], c: 1 },
  { q: "O que é um buraco negro?", a: ["Região de gravidade extrema", "Planeta escuro", "Asteroide gigante", "Estrela fria"], c: 1 }
]

var botao

function setup() {
  createCanvas(800, 400)
  textFont("timesnewroman")

  img = loadImage("alisson.png")
   
  somAcerto = loadSound("acerto.mp3")
  somErro = loadSound("erro.mp3")

  botao = [
    { texto: "JOGAR", x: 350, y: 150, w: 100, h: 40, telaDestino: 1 },
    { texto: "CONTROLES", x: 350, y: 210, w: 100, h: 40, telaDestino: 3 },
    { texto: "CRÉDITOS", x: 350, y: 270, w: 100, h: 40, telaDestino: 2 },
  ]
}

function draw() {
  criarGradiente()

  if (tela === 0) botaoMenu()
  else if (tela === 1) telaPerguntas()
  else if (tela === 2) botaoCreditos()
  else if (tela === 3) botaoControles()
  else if (tela === 4) telaFimDeJogo()
  else if (tela === 5) telaVitoria()
   
  desenharCursor()
}

function botaoMenu() {
fill(255)
textAlign(CENTER, CENTER)
 textSize(28)
text("Olá, seja bem-vindo(a)!", width / 2, 80)
textSize(18)
text("Selecione uma opção abaixo:", width / 2, 120)

for (var b of botao) {
  if (mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h) {
     fill("#03F40E")
      cursor(HAND)
      if (mouseIsPressed) {
        userStartAudio()
        
        tela = b.telaDestino
        if (tela == 1) {
              resetarJogo()
        }
      }
    } else {
      fill(255)
      cursor(ARROW)
    }
    rect(b.x, b.y, b.w, b.h, 10)
    fill(0)
    textSize(16)
    text(b.texto, b.x + b.w / 2, b.y + b.h / 2)
  }
}

function telaPerguntas() {
fill(255)
textAlign(LEFT, TOP)
textSize(20)
text("Acertos: " + acertos, 20, 20)
   
text("Vidas: " + vidas, 700, 20)

noStroke()
fill(255)
rect(150, 25, 500, 5) 
if(tempoRestante > 0 && !respondido) {
      tempoRestante += 0.5
      if (tempoRestante < 50) fill("red")
      else fill("#03F40E")
      
      rect(150, 25, map(tempoRestante, 0, 200, 0, 500), 5)
} else if (tempoRestante <= 0 && !respondido) {
      processarErro()
}

if (indicePergunta < quiz.length) {
 var p = quiz[indicePergunta]
    mostrarPergunta(p.q, p.a, p.c)
} else {
    tela = 5 
  }
}

function mostrarPergunta(q, opcoes, certa) {
fill(255)
textSize(26)
textAlign(LEFT) 
text(q, 40, 80)

var yInicial = 160
var espacamento = 55
var x = 100
for (var i = 0; i < opcoes.length; i++) {
    var y = yInicial + i * espacamento
    var texto = opcoes[i]
    var OpcaoCorreta = (i+1) == certa
    desenharOpcao(texto, x, y, OpcaoCorreta)
  }
  if (keyIsDown(ESCAPE)) tela = 0
}
function desenharOpcao(txt, x, y, correto) {
  var mouseSobre = mouseX > x && mouseX < x + 600 && mouseY > y && mouseY < y + 40 
  if (bloqueioInicial) {
      fill(255) 
  }
  else if (!respondido) {
      if (mouseSobre) {
          fill("#7FFC85")
      } else {
          fill(255)
      }
      
      if (mouseIsPressed && mouseSobre) {
        respondido = true
        if (correto) {
           acertos++
           if (somAcerto && somAcerto.isLoaded()) somAcerto.play()
        } else {
           vidas--
           if (somErro && somErro.isLoaded()) somErro.play()
        }
        setTimeout(avancarProximaPergunta, 1000)
      }
  } 
else {
      if (correto) fill("#03F40E") 
      else if (mouseSobre && !correto) fill("red") 
      else fill(255)
  }
rect(x, y, 600, 40, 10)
fill(0)
textSize(22)
text(txt, x + 10, y + 8)
}
function processarErro() {
    respondido = true
    vidas--
    if (somErro && somErro.isLoaded()) somErro.play()
    setTimeout(avancarProximaPergunta, 1000)
}
function avancarProximaPergunta() {
    if (vidas <= 0) {
        tela = 4 
    } else {
        indicePergunta++
        tempoRestante = 200
        respondido = false
    }
}
function telaFimDeJogo() {
    fill(255)
    textAlign(CENTER, CENTER)
    textSize(32)
    text("FIM DE JOGO", width / 2, 140)
    textSize(24)
    text("Suas vidas acabaram.", width / 2, 180)
    text("Acertos: " + acertos, width / 2, 220)
    text("Pressione ESC para voltar", width / 2, 260)
    if (keyIsDown(ESCAPE)) tela = 0
}

function telaVitoria() {
    fill(255)
    textAlign(CENTER, CENTER)
    textSize(32)
    text("FIM DO JOGO", width / 2, 140)
    textSize(24)
    text("Acertos totais: " + acertos, width / 2, 210)
    text("Pressione ESC para voltar ao menu", width / 2, 260)
    if (keyIsDown(ESCAPE)) tela = 0
}
function resetarJogo() {
    indicePergunta = 0
    acertos = 0
    vidas = 3
    tempoRestante = 200
    respondido = false
    
    bloqueioInicial = true
    setTimeout(function() { bloqueioInicial = false }, 500)
}
function botaoCreditos() {
  fill(255)
  textAlign(CENTER, CENTER)
  textSize(26)
  text("Créditos", width / 2, height / 5)
  textSize(14)
  text("Desenvolvido por:", width / 2, height / 2.2)
  text("Alisson da Silva Queiroz", width / 2, height / 1.9)
  text("Email: alisson.queiroz.705@ufrn.edu.br", width / 2, height / 1.75)
  imageMode(CENTER)
  image(img, width / 5, height / 2.7, 120, 160)  
  fill(255)
  text("Pressione ESC para voltar ao menu", width / 2, height / 1.25)
  if (keyIsDown(ESCAPE)) tela = 0
}

function botaoControles() {
  fill(255)
  textAlign(CENTER, CENTER)
  textSize(26)
  text("Controles", width / 2, height / 5.5)
  textSize(14)
  text("Use o mouse para responder as perguntas", width / 2, height / 3.5)
  textSize(26)
  text("O que é o jogo?", width / 2, height / 2.0)
  textSize(12)
  text("O jogo consiste em um quiz com 15 questões sobre astronomia.", width / 2, height / 1.7)
  text("Você tem 3 VIDAS e um TEMPO limite!", width / 2, height / 1.6 + 20)
  text("Pressione ESC para voltar ao menu", width / 2, height / 1.2)
  if (keyIsDown(ESCAPE)) tela = 0
}
function desenharCursor() {
    noCursor()
    fill("green")
    stroke(255)
    triangle(mouseX, mouseY-10, mouseX-10, mouseY+10, mouseX+10, mouseY+10)
}

function criarGradiente() {
  var cor1 = color("#4CAF50")
  var cor2 = color("#000000")

  for (var i = 0; i <= height; i++) {
    var inter = map(i, 0, height, 0, 1)
    var a = lerpColor(cor1, cor2, inter)
    stroke(a)
    line(0, i, width, i)
  }
}