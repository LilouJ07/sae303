
class Bouton {

  constructor() {

    this.x = 0;
    this.y = 0;

    this.size = 75;

  }

  draw() {

    // Position du bouton en bas de l'écran
    this.x = width / 2;
    this.y = height * 0.86;

    push();

    // Cercle
    fill("#FFFFFF");

    stroke("#713559");
    strokeWeight(3);

    circle(
      this.x,
      this.y,
      this.size
    );

    // Symbole
    noStroke();

    fill("#713559");

    textAlign(CENTER, CENTER);
    textSize(38);

    text(
      "↻",
      this.x,
      this.y - 2
    );

    pop();

  }

  isClicked(mx, my) {

    let distance = dist(
      mx,
      my,
      this.x,
      this.y
    );

    return distance < this.size / 2 + 15;

  }

}
