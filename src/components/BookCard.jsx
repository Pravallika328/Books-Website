import { Star } from 'lucide-react';

export default function BookCard({ book, onClick }) {
  return (
    <button className="book-card" onClick={() => onClick(book)} aria-label={`View details for ${book.title}`}>
      <div className="cover-wrap">
        <img className="book-cover" src={book.coverImage} alt={`Cover of ${book.title}`} loading="lazy" />
        <span className="cover-category">{book.category}</span>
      </div>
      <div className="book-card-info">
        <h3>{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <div className="book-card-bottom">
          <span className="book-price">₹{book.price}</span>
          <span className="rating"><Star size={14} fill="currentColor" /> {book.rating}</span>
        </div>
      </div>
    </button>
  );
}
