const quotes = [
  "Success comes from consistency.",
  "Flow like water.",
  "Small progress is still progress.",
  "Discipline beats motivation.",
  "Keep moving forward."
];

function newQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").innerText =
    quotes[randomIndex];
}
