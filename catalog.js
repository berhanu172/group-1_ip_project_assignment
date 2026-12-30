// This array is the sample data for the library.
// Add another book by copying one object and changing its information.
export const books = [
  { id: 'go-cookbook', title: 'Go Cookbook', author: 'Sau Sheong Chang', subject: 'Technology', year: 2023, color: '#8a4b32', description: 'Practical solutions to common Go programming tasks.' },
  { id: 'go-programming-cookbook', title: 'Go Programming Cookbook', author: 'Aaron Torres', subject: 'Technology', year: 2019, color: '#405a72', description: 'Recipes for building Go applications.' },
  { id: 'python-tutorial', title: 'Python Tutorial (Codes)', author: 'Mustafa Germec', subject: 'Technology', year: 2022, color: '#405a72', description: 'Python lessons with code examples.' },
  { id: 'discrete-math', title: 'Discrete Mathematics: An Open Introduction', author: 'Oscar Levin', subject: 'Mathematics', year: 2019, color: '#405a72', description: 'An introduction to discrete mathematics.' },
  { id: 'web-pentest', title: 'Web Penetration Testing', author: 'Nathan Beckford', subject: 'Technology', year: 2025, color: '#405a72', description: 'A guide to testing web application security.' },
  { id: 'tailwind-css', title: 'Modern CSS with Tailwind', author: 'Noel Rappin', subject: 'Technology', year: 2022, color: '#405a72', description: 'Styling web pages with Tailwind CSS.' },
  { id: 'database-web', title: 'Database-Driven Web Development', author: 'Thomas Valentine', subject: 'Technology', year: 2023, color: '#405a72', description: 'Web development with Perl and MySQL.' },
  { id: 'experience-of-god', title: 'The Experience of God, Volume 5', author: 'Dumitru Staniloae', subject: 'Theology', year: 2012, color: '#405a72', description: 'Orthodox dogmatic theology: the sanctifying mysteries.' },
  { id: 'java-crash-course', title: 'Java Crash Course', author: 'Dr. Edward Lavieri Jr.', subject: 'Technology', year: 2026, color: '#405a72', description: 'Core Java features, including data types, operators and flow control.' },
  { id: 'html-css-essentials', title: 'HTML & CSS Essentials For Dummies', author: 'Paul McFedries', subject: 'Technology', year: 2024, color: '#405a72', description: 'The core concepts of HTML and CSS.' }
];

// Return the books that match the student's search and filters.
export function findBooks(allBooks, searchText, subject, year, favoritesOnly, savedBookIds) {
  let matchingBooks = [];
  searchText = searchText.toLowerCase().trim();

  for (let i = 0; i < allBooks.length; i++) {
    let book = allBooks[i];
    let titleMatches = book.title.toLowerCase().includes(searchText);
    let authorMatches = book.author.toLowerCase().includes(searchText);
    let searchMatches = searchText === '' || titleMatches || authorMatches;
    let subjectMatches = subject === 'all' || book.subject === subject;
    let yearMatches = year === 'all' || book.year === Number(year);
    let savedMatches = !favoritesOnly || savedBookIds.includes(book.id);

    if (searchMatches && subjectMatches && yearMatches && savedMatches) {
      matchingBooks.push(book);
    }
  }

  return matchingBooks;
}

// Make a copy so sorting does not change the original book array.
export function sortBooks(bookList, sortChoice) {
  let sortedBooks = bookList.slice();

  sortedBooks.sort(function (bookA, bookB) {
    if (sortChoice === 'author') {
      return bookA.author.localeCompare(bookB.author);
    }
    if (sortChoice === 'newest') {
      return bookB.year - bookA.year;
    }
    if (sortChoice === 'oldest') {
      return bookA.year - bookB.year;
    }
    return bookA.title.localeCompare(bookB.title);
  });

  return sortedBooks;
}

// Check the search box before using its value.
export function checkSearch(searchText) {
  if (searchText.length > 100) {
    return 'Please keep your search under 100 characters.';
  }
  if (searchText.length > 0 && searchText.trim() === '') {
    return 'Type a word or clear the search box.';
  }
  return '';
}
