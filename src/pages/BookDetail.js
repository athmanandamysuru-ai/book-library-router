import { useParams, useNavigate } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const books = [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description:
        "A novel about the American Dream and the decadence of the Jazz Age.",
      year: 1925,
    },
    {
      id: 2,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      description:
        "A gripping tale of racial injustice and childhood innocence.",
      year: 1960,
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      description:
        "A dystopian social science fiction novel about totalitarianism.",
      year: 1948,
    },
    {
      id: 4,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      description:
        "A romantic novel that critiques the British landed gentry at the end of the 18th century.",
      year: 1813,
    },
    {
      id: 5,
      title: "The Catcher in the Rye",
      author: "J.D. Salinger",
      description:
        "A controversial novel about teenage rebellion and alienation.",
      year: 1951,
    },
  ];

  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="book-detail">
        <button onClick={() => navigate("/books")} className="go-back-button">
          &larr; Back to books list
        </button>
        <h2>Book Not Found</h2>
        <p>Sorry, we couldn't find the book you're looking for.</p>
        
      </div>
    );
  }

  return (
    <div className="book-detail">
      <h1>{book.title}</h1>
      <div className="book-meta">
        <p className="book-author">By {book.author}</p>
        <p className="book-year">Published: {book.year}</p>
      </div>
      <div className="book-description">
        <h3>Description:</h3>
        <p>{book.description}</p>
      </div>
      <button onClick={() => navigate("/books")} className="go-back-button">
        &larr; Back to books list
      </button>
    </div>
  );
}

export default BookDetail;
