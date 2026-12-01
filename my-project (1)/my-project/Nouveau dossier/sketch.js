
let hommeMante;
let bouton;

function preload() {
  hommeMante = loadImage(
    "assets/animation-homme-mante.png"
  );
}


function dessinerTriangleViolet() {

  push();

  noStroke();
  fill("#723357");

  beginShape();

  // Coin supérieur gauche
  vertex(0, 0);

  // Bord supérieur
  vertex(width * 0.32, 0);

  // Pointe diagonale
  vertex(width * 0.83, height * 0);

  // Bord gauche inférieur
  vertex(0, height * 0.65);

  endShape(CLOSE);

  pop();

}


function setup() {

  // Format adapté au téléphone
  createCanvas(windowWidth, windowHeight);

  hommeMante = new HommeMante(
    hommeMante,
    5
  );

  bouton = new Bouton();

}


function draw() {

  background("#FFFFFF");

  // Forme violette en haut à gauche
  dessinerTriangleViolet();

  // Animation du personnage
  hommeMante.update();
  hommeMante.draw();

  // Bouton
  bouton.draw();

}


function mousePressed() {

  if (bouton.isClicked(mouseX, mouseY)) {
    hommeMante.toggle();
  }

  return false;

}

// Adapter automatiquement à la taille du téléphone
function windowResized() {

  resizeCanvas(windowWidth, windowHeight);

}
