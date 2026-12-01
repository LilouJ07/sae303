class Mantis {
  constructor(img) {
    this.img = img;

    this.x = 0;
    this.y = 0;

    this.scale = 0;
    this.rotation = 0;
  }

  transform() {
    // Déclencher la transformation
  }

  animate() {
    // Gérer l'évolution de la taille
    // et de la rotation
  }

  draw() {
    push();

    translate(this.x, this.y);
    rotate(this.rotation);

    image(
      this.img,
      0,
      0,
      this.scale,
      this.scale
    );

    pop();
  }
}