const SHAPE_SIZE = 280;

function setup() {
  setupPalette();
  noCanvas();
  noLoop();
  loadJSON(filename, generateProjectLinks);
}

function generateProjectLinks({ projects }) {
  const container = document.getElementById("project-box-container");

  for (const { name, title, url, description } of shuffle(projects)) {
    const card = document.createElement("a");
    card.className = "project-box";
    card.href = url;
    card.target = "Project";
    const randomizeHighlight = () => {
      const highlight = color(random(255), random(255), random(255));
      card.style.setProperty("--card-highlight", highlight.toString());
    };

    card.addEventListener("pointerenter", randomizeHighlight);
    card.addEventListener("focus", () => {
      if (card.matches(":focus-visible")) {
        randomizeHighlight();
      }
    });

    const graphics = new ShapeImage(SHAPE_SIZE).get();
    card.style.setProperty("--card-graphic", `url(${graphics.elt.toDataURL()})`);
    graphics.remove();

    const heading = document.createElement("span");
    heading.className = "project-title";
    heading.textContent = title;

    const student = document.createElement("span");
    student.className = "project-student-name";
    student.textContent = name;

    const summary = document.createElement("span");
    summary.className = "project-description";
    summary.textContent = description;

    card.append(heading, student, summary);
    container.append(card);
  }
}
