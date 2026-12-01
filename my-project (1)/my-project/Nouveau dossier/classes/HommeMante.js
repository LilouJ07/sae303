
class HommeMante {

  constructor(sprite, totalFrames) {

    this.sprite = sprite;
    this.totalFrames = totalFrames;

    // Progression de la transformation
    this.progress = 0;
    this.startProgress = 0;
    this.targetProgress = 0;

    this.duration = 1400;
    this.startTime = 0;
    this.animating = false;

  }

  toggle() {

    if (this.animating) return;

    this.startProgress = this.progress;

    this.targetProgress =
      this.targetProgress === 0 ? 1 : 0;

    this.startTime = millis();

    this.animating = true;

  }

  update() {

    if (!this.animating) return;

    let elapsed = millis() - this.startTime;

    let t = constrain(
      elapsed / this.duration,
      0,
      1
    );

    let ease = t * t * (3 - 2 * t);

    this.progress = lerp(
      this.startProgress,
      this.targetProgress,
      ease
    );

    if (t >= 1) {

      this.progress = this.targetProgress;
      this.animating = false;

    }

  }

  draw() {

    // Découpage de la spritesheet
    let frameWidth =
      this.sprite.width / this.totalFrames;

    // Image actuelle
    let frame = round(
      this.progress * (this.totalFrames - 1)
    );

    // Format du personnage
    let ratio = frameWidth / this.sprite.height;

    // Taille adaptée au téléphone
    let displayHeight = min(
      height * 0.50,
      width * 0.85 / ratio
    );

    let displayWidth = displayHeight * ratio;

    // POSITION FIXE
    let x = width / 2 - displayWidth / 2;
    let y = height * 0.40 - displayHeight / 2;

    // Affichage de l'image
    imageMode(CORNER);

    image(
      this.sprite,

      x,
      y,
      displayWidth,
      displayHeight,

      frame * frameWidth,
      0,
      frameWidth,
      this.sprite.height
    );

  }

}
