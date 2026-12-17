//Library Management System
// Create a Library class whose constructor already has a default array of books (such as: ["JS Basics", "DSA", "Clean Code", "OS"]) and an object/array to track issued books.
// Do not create any method to add a new book.
// Create only these 4 methods:
// displayBooks() — shows the books currently available in the library.
// assignBook(studentName, bookName) — if the book is available, assigns it to the student and removes it from the available list; otherwise prints "Not available".
// returnBook(studentName, bookName) — takes the book back from the student and adds it back to the available books list.
// issuedList() — shows which student currently has which book.

class LibraryManagement {
    constructor() {
        this.books = ["JS Basics", "DSA", "Clean Code", "OS"];
        this.issuedBooks = {};
    }

    displayBooks() {
        console.log("Available books:", this.books);
    }

    assignBook(studentName, bookName) {
        if (this.books.includes(bookName)) {
            this.books = this.books.filter((book) => book !== bookName);
            // if (!this.issuedBooks[studentName]) {
            //     this.issuedBooks[studentName] = [];
            // }
            this.issuedBooks[studentName].push(bookName);
            console.log(`${bookName} assigned to ${studentName}`);
        } else {
            console.log("Not availablewed");
        }
    }

    returnBook(studentName, bookName) {
        if (this.issuedBooks[studentName]?.includes(bookName)) {
            this.issuedBooks[studentName] = this.issuedBooks[studentName].filter((book) => book !== bookName);
            this.books.push(bookName);
            console.log(`${bookName} returned by ${studentName}`);
        }
    }
}



const Library1 = new LibraryManagement();
Library1.displayBooks();

