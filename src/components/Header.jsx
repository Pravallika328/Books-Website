import { BookOpen, Search } from 'lucide-react';

export default function Header({ searchTerm, onSearch }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Chapter and Co. home">
        <span className="brand-mark"><BookOpen size={21} /></span>
        <span>chapter<span className="brand-amp">&</span>co.</span>
      </a>
      <label className="search-box">
        <Search size={18} />
        <input value={searchTerm} onChange={(event) => onSearch(event.target.value)} placeholder="Search by title or author..." />
      </label>
      <span className="header-note">A little world between the covers</span>
    </header>
  );
}
