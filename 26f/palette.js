const paletteCount = 11;
const themeCount = paletteCount * 2;
const theme = document.documentElement.style;
let currentTheme = -1;

function setupPalette() {
  randomizePageColors();
  document.addEventListener("click", randomizePageColors, { capture: true });
}

function randomizePageColors() {
  const choices = currentTheme < 0 ? themeCount : themeCount - 1;
  let nextTheme = floor(random(choices));
  if (currentTheme >= 0 && nextTheme >= currentTheme) {
    nextTheme++;
  }
  currentTheme = nextTheme;

  const palette = floor(currentTheme / 2) + 1;
  const backgroundSlot = (currentTheme % 2) + 1;
  const textSlot = 3 - backgroundSlot;
  theme.setProperty(
    "--background-color",
    `var(--palette-${palette}-color-${backgroundSlot})`
  );
  theme.setProperty("--text-color", `var(--palette-${palette}-color-${textSlot})`);
}

function randomGraphicColors() {
  const styles = getComputedStyle(document.documentElement);
  const readColor = (property) => styles.getPropertyValue(property).trim();
  const pageColors = [readColor("--background-color"), readColor("--text-color")];
  const candidates = [];

  for (let palette = 1; palette <= paletteCount; palette++) {
    const colors = [
      readColor(`--palette-${palette}-color-1`),
      readColor(`--palette-${palette}-color-2`),
    ];
    if (colors.every((color) => !pageColors.includes(color))) {
      candidates.push(colors);
    }
  }

  return random(candidates);
}
