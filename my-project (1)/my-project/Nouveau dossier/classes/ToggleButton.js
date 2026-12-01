class ToggleButton {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.size = 65;
  }

  draw() {
    // Dessiner le bouton
    // Dessiner les deux flèches
  }

  isClicked(mx, my) {
    let d = dist(mx, my, this.x, this.y);

    return d < this.size / 2;
  }

  animate() {
    // Rotation des flèches
  }
}