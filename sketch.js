let num1Input, num2Input, somaP, subP, multP, divP, canvas;
let appleImg, pinhaoImg;

function preload() {
  // Imagens locais de maçã e pinhão
  appleImg = loadImage('img/maca.jpg');
  pinhaoImg = loadImage('img/pinhao.jpg.png');
}

function setup() {
  canvas = createCanvas(500, 300);
  canvas.parent('sketch-holder');
  background('#e8f6ef');
  textAlign(CENTER);
  textSize(22);
  fill('#2d6a4f');
  text('Operações com Maçã e Pinhão', width/2, 40);
  textSize(15);
  fill('#40916c');
  text('Comidas típicas de Palmas-PR', width/2, 65);

  image(appleImg, 80, 100, 80, 80);
  image(pinhaoImg, 340, 100, 80, 80);
  fill('#bc4749');
  text('Maçã', 120, 200);
  fill('#a98467');
  text('Pinhão', 380, 200);

  // Inputs e botões
  createElement('h3', 'Digite dois números:').parent(document.body);
  num1Input = createInput('').attribute('type', 'number').attribute('placeholder', 'Quantidade de maçãs').parent(document.body);
  num2Input = createInput('').attribute('type', 'number').attribute('placeholder', 'Quantidade de pinhões').parent(document.body);
  let btn = createButton('Calcular').parent(document.body);
  btn.mousePressed(calcularOperacoes);

  somaP = createP('Soma: ').parent(document.body);
  subP = createP('Subtração: ').parent(document.body);
  multP = createP('Multiplicação: ').parent(document.body);
  divP = createP('Divisão: ').parent(document.body);
}

function calcularOperacoes() {
  const n1 = parseFloat(document.getElementById('num1').value);
  const n2 = parseFloat(document.getElementById('num2').value);
  const resultados = document.getElementById('resultados');

  let soma, sub, mult, div;

  if (isNaN(n1) || isNaN(n2)) {
    soma = 'Soma: Valor inválido';
    sub = 'Subtração: Valor inválido';
    mult = 'Multiplicação: Valor inválido';
    div = 'Divisão: Valor inválido';
  } else {
    soma = 'Soma: ' + (n1 + n2) + ' frutas';
    sub = 'Subtração: ' + (n1 - n2) + ' frutas';
    mult = 'Multiplicação: ' + (n1 * n2) + ' combinações';
    div = 'Divisão: ' + (n2 !== 0 ? (n1 / n2).toFixed(2) : 'Divisão por zero');
  }

  resultados.innerHTML = `
    <div>${soma}</div>
    <div>${sub}</div>
    <div>${mult}</div>
    <div>${div}</div>
  `;
}