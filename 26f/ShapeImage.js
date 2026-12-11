class ShapeImage {
  constructor(size) {
    const [base, accent] = randomGraphicColors();
    this.graphics = this.generateGraphics(size, size, base, accent);
  }

  get() {
    return this.graphics;
  }

  generateGraphics(w, h, base, accent) {
    const g = createGraphics(w, h);

    function drawRandomShape(x, y, size) {
      let chance = random();
      if (chance < 0.5) {
        g.circle(x, y, size);
      } else if (chance < 0.8) {
        g.push();
        g.translate(x, y);
        let ch = random();
        if (ch < 0.15) {
          g.rotate(radians(30));
        } else if (ch < 0.3) {
          g.rotate(radians(-30));
        }
        g.rectMode(CENTER);
        g.rect(0, 0, size, size);
        g.pop();
      } else {
        g.push();
        g.translate(x, y);
        g.rotate(random(TWO_PI));
        g.triangle(
          0,
          -size * 0.45,
          -size / 2,
          size * 0.45,
          size / 2,
          size * 0.45
        );
        g.pop();
      }
    }
    function drawLinePattern(x, y, size) {
      g.push();
      g.translate(x, y);
      g.rotate(random(TWO_PI));
      for (let i = -size; i <= size; i += 3) {
        g.line(-size, i, size, i);
      }
      g.pop();
    }
    function drawCirclePattern(x, y, size) {
      g.push();
      g.translate(x, y);
      g.rotate(random(TWO_PI));
      let dia = random(2, 4);
      let gap = random(3, 10);
      for (let j = -size; j <= size; j += dia + gap) {
        for (let i = -size; i <= size; i += dia + gap) {
          g.circle(i, j, dia);
        }
      }
      g.pop();
    }
    g.push();
    g.noStroke();
    g.fill(base);
    let dst = 25;
    drawRandomShape(
      w / 2 + random(-dst, dst),
      h / 2 + random(-dst, dst) - 20,
      random(40, 100)
    );
    g.fill(accent);
    drawRandomShape(
      w / 2 + random(-dst, dst),
      h / 2 + random(-dst, dst) - 20,
      random(10, 60)
    );

    g.pop();

    g.push();
    if (random() < 0.8) {
      g.stroke(accent);
      g.strokeWeight(1);
      drawLinePattern(
        w / 2 + random(-dst, dst),
        h / 2 + random(-dst, dst) - 20,
        random(20, 50)
      );
    } else {
      g.noStroke();
      g.fill(accent);
      drawCirclePattern(
        w / 2 + random(-dst, dst),
        h / 2 + random(-dst, dst) - 20,
        random(20, 50)
      );
    }

    g.pop();

    // outer stroke
    g.stroke(accent);
    g.drawingContext.globalAlpha = 0.25;
    g.noFill();
    g.rect(0, 0, w, h);

    g.drawingContext.globalAlpha = 0.6;
    let len = 0.07;
    g.line(0, 0, w * len, 0);
    g.line(0, 0, 0, h * len);
    g.line(w, 0, w - w * len, 0);
    g.line(w, 0, w, h * len);
    g.line(w, h, w - w * len, h);
    g.line(w, h, w, h - h * len);
    g.line(0, h, w * len, h);
    g.line(0, h, 0, h - h * len);

    g.drawingContext.globalAlpha = 1;
    return g;
  }
}
