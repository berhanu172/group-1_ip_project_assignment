// Import the sample books and helper functions from catalog.js.
import { books, findBooks, sortBooks, checkSearch } from './catalog.js';

// Find the main page elements once so we can update them later.
const bookList = document.getElementById('bookList');
const searchInput = document.getElementById('searchInput');
const searchError = document.getElementById('searchError');
const subjectFilter = document.getElementById('subjectFilter');
const yearFilter = document.getElementById('yearFilter');
const sortFilter = document.getElementById('sortFilter');
const favoritesButton = document.getElementById('favoritesButton');
const emptyMessage = document.getElementById('emptyMessage');

// This keeps track of which books the student has saved.
let savedBookIds = [];
let favoritesOnly = false;

// Read saved book IDs from the browser when the page opens.
try {
  savedBookIds = JSON.parse(localStorage.getItem('shelfwiseFavorites')) || [];
} catch (error) {
  savedBookIds = [];
}

// Draw the matching books on the page.
function displayBooks() {
  let searchText = searchInput.value;
  let errorMessage = checkSearch(searchText);

  // Show a helpful message if the search box has invalid text.
  if (errorMessage !== '') {
    searchError.textContent = errorMessage;
    searchError.hidden = false;
    searchInput.setAttribute('aria-invalid', 'true');
    searchText = '';
  } else {
    searchError.textContent = '';
    searchError.hidden = true;
    searchInput.setAttribute('aria-invalid', 'false');
  }

  let matchingBooks = findBooks(
    books,
    searchText,
    subjectFilter.value,
    yearFilter.value,
    favoritesOnly,
    savedBookIds
  );
  matchingBooks = sortBooks(matchingBooks, sortFilter.value);
  // Hide every card, then show the matching ones in sorted order.
  for (const card of bookList.children) {
    card.hidden = true;
  }
  for (const book of matchingBooks) {
    const card = bookList.querySelector('[data-book-id="' + book.id + '"]');
    card.hidden = false;
    card.querySelector('.favorite-button').textContent =
      savedBookIds.includes(book.id) ? 'Remove favorite' : 'Save favorite';
    bookList.appendChild(card);
  }

  emptyMessage.hidden = matchingBooks.length > 0;

  // Update the book counts at the top of the page.
  document.getElementById('resultsCount').textContent = 'Showing ' + matchingBooks.length + ' books';
  document.getElementById('favoriteCount').textContent = savedBookIds.filter((id) => books.some((book) => book.id === id)).length;
  document.getElementById('collectionSize').textContent = books.length;
}

// Connect the card buttons once, when the page opens.
for (const button of document.querySelectorAll('.details-button')) {
  button.addEventListener('click', () => showBookDetails(button.dataset.bookId));
}
for (const button of document.querySelectorAll('.favorite-button')) {
  button.addEventListener('click', () => changeFavorite(button.dataset.bookId));
}

// Add or remove a book from the saved list.
function changeFavorite(bookId) {
  let bookIndex = savedBookIds.indexOf(bookId);

  if (bookIndex === -1) {
    savedBookIds.push(bookId);
  } else {
    savedBookIds.splice(bookIndex, 1);
  }

  localStorage.setItem('shelfwiseFavorites', JSON.stringify(savedBookIds));
  displayBooks();
}

// Show or hide a book's details inside its card.
function showBookDetails(bookId) {
  const book = books.find((item) => item.id === bookId);
  const card = bookList.querySelector('[data-book-id="' + bookId + '"]');
  let details = card.querySelector('.card-details');

  // Create the details the first time they are opened.
  if (details === null) {
    details = document.createElement('p');
    details.className = 'card-details small text-secondary';
    details.textContent = 'Published in ' + book.year + '. ' + book.description;
    details.hidden = true;
    card.querySelector('.book-author').after(details);
  }

  details.hidden = !details.hidden;
  for (const button of card.querySelectorAll('.details-button')) {
    button.setAttribute('aria-expanded', String(!details.hidden));
  }
  card.querySelector('.details-link').textContent = details.hidden ? 'Show details' : 'Hide details';
}

// Scroll down to the results so the student can see them.
function showResults() {
  displayBooks();
  document.getElementById('resultsCount').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Update the book list whenever a control changes.
// Typing only filters, so the page does not jump at every letter.
searchInput.addEventListener('input', displayBooks);
subjectFilter.addEventListener('change', showResults);
yearFilter.addEventListener('change', showResults);
sortFilter.addEventListener('change', showResults);
document.getElementById('searchForm').addEventListener('submit', function (event) {
  event.preventDefault();
  searchInput.blur(); // closes the phone keyboard
  showResults();
});

// Switch between all books and favorites.
favoritesButton.addEventListener('click', function () {
  favoritesOnly = !favoritesOnly;
  favoritesButton.innerHTML = favoritesOnly
    ? 'Show all books (<span id="favoriteCount">' + savedBookIds.length + '</span>)'
    : 'Show favorites (<span id="favoriteCount">' + savedBookIds.length + '</span>)';
  displayBooks();
});

document.getElementById('resetButton').addEventListener('click', function () {
  searchInput.value = '';
  subjectFilter.value = 'all';
  yearFilter.value = 'all';
  sortFilter.value = 'title';
  favoritesOnly = false;
  favoritesButton.innerHTML = 'Show favorites (<span id="favoriteCount">' + savedBookIds.length + '</span>)';
  displayBooks();
});

// Show the catalog when the page first opens.
displayBooks();

// Start the top slideshow as soon as the page opens.
bootstrap.Carousel.getOrCreateInstance(document.getElementById("topSlides")).cycle();
