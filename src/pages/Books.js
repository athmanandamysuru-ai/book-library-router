import { Link } from "react-router-dom";

function Books() {

    const books = [
        { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
        { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
        { id: 3, title: '1984', author: 'George Orwell' },
        { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen' },
        { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
    ];

    return (
        <div className="books-page">
            <h1>Our Books Collection</h1>
            <p>Explore our diverse selection of books across various genres.</p>
            <div className="books-list">
                {books.map(book => (
                    <Link to={`/books/${book.id}`} key={book.id} className="book-item-link">
                        <div className="book-item">
                            <h3>{book.title}</h3>
                            <p>by {book.author}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}   

export default Books;