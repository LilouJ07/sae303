class Character {
  constructor(img, x, y, w, h) {
    this.img = img;

    this.x = x;
    this.y = y;

    this.w = w;
    this.h = h;
  }

  draw() {
    image(
      this.img,
      this.x,
      this.y,
      this.w,
      this.h
    );
  }

  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }

  setAppearance(img) {
    this.img = img;
  }
}