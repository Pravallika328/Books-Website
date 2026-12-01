import { useMemo, useState } from 'react';
import { ArrowDownWideNarrow, BookOpen, Library } from 'lucide-react';
import books from './data/books.js';
import Header from './components/Header.jsx';
import BookCard from './components/BookCard.jsx';
import BookModal from './components/BookModal.jsx';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBook, setSelectedBook] = useState(null);

  const categories = useMemo(() => ['All', ...new Set(books.map((book) => book.category))], []);
  const filteredBooks = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return books.filter((book) => {
      const matchesSearch = !search || book.title.toLowerCase().includes(search) || book.author.toLowerCase().includes(search);
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div id="home" className="app-shell">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Library size={15} /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Find a book.<br /><em>Find a new world.</em></h1>
            <p>Stories to get lost in, ideas to grow with, and pages you'll want to turn forever.</p>
            <a className="hero-link" href="#catalog">Explore the collection <span>↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-circle"></div>
            <div className="hero-book hero-book-one"><span>THE ART OF<br />SLOW LIVING</span></div>
            <div className="hero-book hero-book-two"><span>STORIES<br />UNTOLD</span></div>
            <div className="hero-book hero-book-three"><span>WANDER<br />& WONDER</span></div>
            <span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✳</span>
          </div>
          <div className="hero-count"><strong>30</strong><span>books to<br />discover</span></div>
        </section>

        <section id="catalog" className="catalog-section">
          <div className="section-heading">
            <div><span className="eyebrow">THE BOOKSHELF</span><h2>Explore our collection</h2><p>Handpicked reads for curious minds.</p></div>
            <div className="collection-count"><BookOpen size={17} /> {filteredBooks.length} books</div>
          </div>
          <div className="filter-row">
            <span className="filter-label"><ArrowDownWideNarrow size={16} /> Browse by genre</span>
            <div className="category-list">
              {categories.map((category) => <button key={category} className={`category-chip ${selectedCategory === category ? 'active' : ''}`} onClick={() => setSelectedCategory(category)}>{category}</button>)}
            </div>
          </div>
          {filteredBooks.length > 0 ? (
            <div className="books-grid">{filteredBooks.map((book) => <BookCard key={book.id} book={book} onClick={setSelectedBook} />)}</div>
          ) : (
            <div className="empty-state"><BookOpen size={32} /><h3>No books found</h3><p>Try another title, author, or category.</p><button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}>Clear filters</button></div>
          )}
        </section>
      </main>
      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><BookOpen size={18} /></span><span>chapter<span className="brand-amp">&</span>co.</span></a><span>Made for the love of reading.</span><span>© 2026 Chapter & Co.</span></footer>
      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}
