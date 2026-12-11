function setup() {
  setupPalette();
  createCanvas(windowWidth, windowHeight);
  noLoop();
  drawShapes();
}

function drawShapes() {
  clear();
  imageMode(CENTER);

  for (let i = 0; i < 10; i++) {
    push();
    translate(
      random(width * 0.1, width * 0.9),
      random(height * 0.1, height * 0.9)
    );
    let size = (width + height) / 2;
    if (width < 800) {
      size *= map(width, 400, 800, 2.0, 1.0);
    }

    const graphics = new ShapeImage(size * random(0.2, 1.0)).get();
    image(graphics, 0, 0);
    graphics.remove();
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  drawShapes();
}
