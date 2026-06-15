// script.js – Local fallback quotes (no network request)

const loader = document.getElementById('loader');
const quoteEl = document.getElementById('quote');
const authorEl = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');

// Predefined local quotes array
const localQuotes = [
  { content: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { content: "Life is 10% what happens to us and 90% how we react to it.", author: "Charles R. Swindoll" },
  { content: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { content: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { content: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" }
];

function showLoader() {
  loader.style.display = "block";
  quoteEl.style.visibility = "hidden";
  authorEl.style.visibility = "hidden";
}

function hideLoader() {
  loader.style.display = "none";
  quoteEl.style.visibility = "visible";
  authorEl.style.visibility = "visible";
}

function displayRandomQuote() {
  const random = localQuotes[Math.floor(Math.random() * localQuotes.length)];
  quoteEl.textContent = `"${random.content}"`;
  authorEl.textContent = `- ${random.author}`;
}

function fetchQuote() {
  // No network request – just use local data
  showLoader();
  // Simulate async delay for UX
  setTimeout(() => {
    displayRandomQuote();
    hideLoader();
  }, 500);
}

newQuoteBtn.addEventListener('click', fetchQuote);

// Initial load
fetchQuote();
