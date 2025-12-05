function Book(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
}
Book.prototype.getSummary = function() { // 
    return `Книга ${this.title} написана ${this.author} у ${this.year} році.`; 
};
const book1 = new Book('JavaScript: The Good Parts', 'Douglas Crockford', 2008);
const book2 = new Book('You Don\'t Know JS Yet', 'Kyle Simpson', 2020); 

console.log(book1.getSummary()); 
console.log(book2.getSummary());
console.log(book1.__proto__ === Book.prototype);

Array.prototype.getLastElement = function() { 
    return this[this.length - 1];
};

const numbers = [10, 20, 30, 40, 50]; 
console.log(numbers.getLastElement());