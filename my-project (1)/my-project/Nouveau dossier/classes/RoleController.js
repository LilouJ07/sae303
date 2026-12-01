class RoleController {
  constructor() {
    this.reversed = false;
    this.transitioning = false;
  }

  toggleRoles() {
    if (this.transitioning) return;

    this.reversed = !this.reversed;
    this.transitioning = true;

    // Déclencher les animations
  }

  update() {
    // Actualiser les animations
  }

  draw() {
    if (!this.reversed) {
      this.drawNormalScene();
    } else {
      this.drawReversedScene();
    }
  }

  isReversed() {
    return this.reversed;
  }

  drawNormalScene() {
    // Femme + ombre masculine
  }

  drawReversedScene() {
    // Homme + mante religieuse
  }
}