import { useEffect } from 'react';
import { X, Star, BookOpen, CalendarDays, Languages, Building2 } from 'lucide-react';

export default function BookModal({ book, onClose }) {
  useEffect(() => {
    if (!book) return;
    const handleKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [book, onClose]);

  if (!book) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="book-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close details"><X size={21} /></button>
        <div className="modal-cover-wrap"><img src={book.coverImage} alt={`Cover of ${book.title}`} className="modal-cover" /></div>
        <div className="modal-content">
          <span className="eyebrow">{book.category}</span>
          <h2 id="modal-title">{book.title}</h2>
          <p className="modal-author">by {book.author}</p>
          <div className="modal-rating"><Star size={17} fill="currentColor" /> <strong>{book.rating}</strong><span> / 5</span></div>
          <p className="modal-description">{book.description}</p>
          <div className="book-facts">
            <div><CalendarDays size={17} /><span><small>Published</small>{book.publishedYear}</span></div>
            <div><BookOpen size={17} /><span><small>Pages</small>{book.pages}</span></div>
            <div><Languages size={17} /><span><small>Language</small>{book.language}</span></div>
            <div><Building2 size={17} /><span><small>Publisher</small>{book.publisher}</span></div>
          </div>
          <div className="modal-purchase"><span>Price</span><strong>₹{book.price}</strong></div>
        </div>
      </section>
    </div>
  );
}
