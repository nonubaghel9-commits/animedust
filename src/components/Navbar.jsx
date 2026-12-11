import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, Bookmark, Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Navbar({ onSearch }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();
    onSearch(query);
    navigate("/search");
    setOpen(false);
  }
  return <header className="topbar">
    <div className="nav-inner">
      <Link className="brand" to="/"><span className="brand-mark"><Sparkles size={18}/></span>ANI<span>DUST</span><i>.</i></Link>
      <nav className={open ? "nav-links show" : "nav-links"}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <a href="/#trending" onClick={() => setOpen(false)}>Trending</a>
        <a href="/#genres" onClick={() => setOpen(false)}>Genres</a>
        <NavLink to="/watchlist" onClick={() => setOpen(false)}><Bookmark size={15}/> Watchlist</NavLink>
      </nav>
      <form className="nav-search" onSubmit={submit}>
        <Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search anime..." aria-label="Search anime"/>
      </form>
      <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}