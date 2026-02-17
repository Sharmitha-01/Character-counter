const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const sentenceCount = document.getElementById("sentenceCount");
const excludeSpaces = document.getElementById("excludeSpaces");
const setLimit = document.getElementById("setLimit");
const charLimit = document.getElementById("charLimit");
const readingTime = document.getElementById("readingTime");
const densityContainer = document.getElementById("densityContainer");

setLimit.addEventListener("change", () => {
  charLimit.disabled = !setLimit.checked;
});

textInput.addEventListener("input", updateStats);
excludeSpaces.addEventListener("change", updateStats);
charLimit.addEventListener("input", updateStats);

function updateStats() {
  let text = textInput.value;

  let characters = excludeSpaces.checked
    ? text.replace(/\s/g, "").length
    : text.length;

  if (setLimit.checked && charLimit.value) {
    characters = Math.min(characters, charLimit.value);
  }

  charCount.textContent = characters;

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  wordCount.textContent = words;

  const sentences = text.split(/[.!?]+/).filter(Boolean).length;
  sentenceCount.textContent = sentences;

  const minutes = Math.ceil(words / 200);
  readingTime.textContent =
    `Approx. reading time: ${minutes < 1 ? "< 1 minute" : minutes + " min"}`;

  updateDensity(text);
}

function updateDensity(text) {
  densityContainer.innerHTML = "";

  const letters = text.toLowerCase().replace(/[^a-z]/g, "");
  const total = letters.length;

  if (!total) return;

  const counts = {};

  for (let char of letters) {
    counts[char] = (counts[char] || 0) + 1;
  }

  Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, 5)
    .forEach(letter => {
      const percent = ((counts[letter] / total) * 100).toFixed(1);

      const bar = document.createElement("div");
      bar.className = "bar";

      bar.innerHTML = `
        <span>${letter.toUpperCase()}</span>
        <div class="progress">
          <div class="fill" style="width:${percent}%"></div>
        </div>
        <span>${percent}%</span>
      `;

      densityContainer.appendChild(bar);
    });
}

updateStats();