import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";
import { Search, Play, ChevronRight, Flame, Clock3, ShieldCheck, ArrowLeft, Bookmark, Info } from "lucide-react";
import Navbar from "./components/Navbar";
import AnimeCard from "./components/AnimeCard";
import { demoAnime, genres } from "./data";
import { searchAniList } from "./api";

function normalize(a) {
  return { ...a, title: a.title || { romaji: a.title }, coverImage: a.coverImage || { large: a.image } };
}
function Home({ saved, toggle, query, setQuery }) {
  const [items, setItems] = useState(demoAnime);
  const [activeGenre, setActiveGenre] = useState("All");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    let live = true;
    searchAniList("", 1).then(data => { if (live && data?.length) setItems(data.map(normalize)); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const filtered = useMemo(() => items.filter(a => activeGenre === "All" || (a.genres || []).includes(activeGenre)), [items, activeGenre]);
  const featured = items[0];
  return <>
    <section className="hero" style={{ "--hero-image": `url(${featured?.bannerImage || featured?.coverImage?.large || demoAnime[0].image})` }}>
      <div className="hero-shade"></div>
      <div className="hero-content">
        <div className="eyebrow"><span className="live-dot"></span> YOUR NEXT ANIME OBSESSION</div>
        <p className="hero-kicker">DISCOVER • WATCH • REPEAT</p>
        <h1>Find your next<br/><em>favorite story.</em></h1>
        <p className="hero-copy">Explore anime worlds, discover hidden gems and keep your watchlist close.</p>
        <div className="hero-actions"><Link className="primary-button" to={`/anime/${featured?.id || 1}`}><Info size={17}/> Explore anime</Link><a className="ghost-button" href="#trending"><Play size={16}/> Browse catalogue</a></div>
      </div>
      <div className="hero-label"><span>01</span> / FEATURED</div>
    </section>
    <main className="page-shell">
      <section className="quick-stats">
        <div><Flame/><span><b>Discover</b><small>Popular anime</small></span></div>
        <div><Search/><span><b>Explore</b><small>Find your genre</small></span></div>
        <div><Bookmark/><span><b>Save</b><small>Build your list</small></span></div>
        <div><ShieldCheck/><span><b>Official info</b><small>AniList metadata</small></span></div>
      </section>
      <section className="section" id="trending">
        <div className="section-heading"><div><p className="section-overline">WHAT'S POPULAR</p><h2><Flame className="heading-icon"/> Trending anime</h2></div><span className="section-note">Updated from AniList when available</span></div>
        <div className="genre-pills" id="genres">{genres.map(g => <button key={g} className={activeGenre === g ? "genre-pill active" : "genre-pill"} onClick={() => setActiveGenre(g)}>{g}</button>)}</div>
        <div className="anime-grid">{filtered.map(a => <AnimeCard key={a.id} anime={a} saved={saved.some(s => s.id === a.id)} onToggle={toggle}/>)}</div>
      </section>
      <section className="callout"><div><p className="section-overline">YOUR PERSONAL ANIME SPACE</p><h2>One list. All your next adventures.</h2><p>Save titles locally and keep track of what you want to explore next.</p></div><Link to="/watchlist" className="primary-button">Open watchlist <ChevronRight size={17}/></Link></section>
    </main>
  </>;
}
function SearchPage({ saved, toggle, searchTerm }) {
  const [term, setTerm] = useState(searchTerm || "");
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run(e) {
    e?.preventDefault(); setBusy(true); setError("");
    try { setResults((await searchAniList(term)).map(normalize)); }
    catch { setError("Search is temporarily unavailable. Please try again."); }
    finally { setBusy(false); }
  }
  useEffect(() => { if (searchTerm) run(); }, []);
  return <main className="page-shell inner-page"><p className="section-overline">DISCOVER YOUR NEXT SHOW</p><h1 className="page-title">Search anime</h1>
    <form className="big-search" onSubmit={run}><Search/><input value={term} onChange={e => setTerm(e.target.value)} placeholder="Try a title, e.g. Frieren"/><button className="primary-button">Search</button></form>
    {busy && <p className="muted">Searching AniList…</p>}{error && <p className="error-text">{error}</p>}
    <div className="anime-grid">{results.map(a => <AnimeCard key={a.id} anime={a} saved={saved.some(s => s.id === a.id)} onToggle={toggle}/>)}</div>
  </main>;
}
function Details({ saved, toggle }) {
  const { id } = useParams();
  const [anime, setAnime] = useState(demoAnime.find(a => String(a.id) === id));
  useEffect(() => {
    if (Number(id) > 100) {
      fetch("https://graphql.anilist.co", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({query:"query ($id:Int) { Media(id:$id,type:ANIME) { id title { romaji english native } description(asHtml:false) coverImage { extraLarge large } bannerImage averageScore episodes seasonYear format status genres } }",variables:{id:Number(id)}}) })
        .then(r => r.json()).then(j => { if (j.data?.Media) setAnime(j.data.Media); }).catch(()=>{});
    }
  }, [id]);
  if (!anime) return <main className="page-shell inner-page"><Link to="/" className="back-link"><ArrowLeft/> Back home</Link><h1>Anime not found</h1></main>;
  const title = anime.title?.english || anime.title?.romaji || anime.title;
  return <main className="details-page">
    <div className="details-backdrop" style={{backgroundImage:`url(${anime.bannerImage || anime.coverImage?.extraLarge || anime.image})`}}/>
    <div className="details-layout page-shell">
      <img className="details-poster" src={anime.coverImage?.extraLarge || anime.image} alt={`${title} poster`}/>
      <div className="details-info"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to catalogue</Link><p className="section-overline">ANIME DETAILS</p><h1>{title}</h1><p className="native-title">{anime.title?.native || anime.native || ""}</p>
        <div className="detail-tags"><span>{anime.format || anime.type || "ANIME"}</span><span>{anime.seasonYear || anime.year || "—"}</span><span>{anime.status || "—"}</span><span>★ {anime.averageScore ? (anime.averageScore/10).toFixed(1) : anime.score || "—"}</span></div>
        <p className="synopsis">{(anime.description || anime.description === "" ? anime.description : "Synopsis information is not available.").replace(/<[^>]*>/g," ")}</p>
        <div className="detail-genres">{(anime.genres || []).map(g=><span key={g}>{g}</span>)}</div>
        <button className="primary-button" onClick={()=>toggle(anime)}><Bookmark size={17}/> {saved.some(s=>s.id===anime.id) ? "Remove from watchlist" : "Add to watchlist"}</button>
      </div>
    </div>
    <section className="page-shell episode-placeholder"><h2>Episodes</h2><div className="notice"><Info size={18}/><p>Episode listings appear here when an authorized video catalogue is connected. This starter project does not include pirated streams or scraped video links.</p></div></section>
  </main>;
}
function Watchlist({ saved, toggle }) {
  return <main className="page-shell inner-page"><p className="section-overline">YOUR COLLECTION</p><h1 className="page-title">My watchlist</h1>{saved.length ? <div className="anime-grid">{saved.map(a=><AnimeCard key={a.id} anime={a} saved onToggle={toggle}/>)}</div> : <div className="empty-state"><Bookmark size={34}/><h2>Your list is waiting</h2><p>Save anime from the catalogue and they’ll show up here.</p><Link className="primary-button" to="/">Explore anime</Link></div>}</main>;
}
export default function App() {
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem("anidust-watchlist") || "[]"); } catch { return []; } });
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => localStorage.setItem("anidust-watchlist", JSON.stringify(saved)), [saved]);
  function toggle(anime) {
    setSaved(current => current.some(a=>a.id===anime.id) ? current.filter(a=>a.id!==anime.id) : [...current, anime]);
  }
  return <div className="app"><Navbar onSearch={setSearchTerm}/><Routes>
    <Route path="/" element={<Home saved={saved} toggle={toggle}/>}/>
    <Route path="/search" element={<SearchPage saved={saved} toggle={toggle} searchTerm={searchTerm}/>}/>
    <Route path="/anime/:id" element={<Details saved={saved} toggle={toggle}/>}/>
    <Route path="/watchlist" element={<Watchlist saved={saved} toggle={toggle}/>}/>
    <Route path="/watch/:id" element={<main className="page-shell inner-page"><h1>Watch</h1><p className="muted">A licensed video source must be configured before playback is enabled.</p></main>}/>
    <Route path="*" element={<main className="page-shell inner-page"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/>
  </Routes><footer className="footer"><div className="brand">ANI<span>DUST</span><i>.</i></div><p>Discover your next story. Anime metadata powered by AniList.</p><small>ANIDUST is an independent discovery project, not affiliated with AniList or any anime rights holder.</small></footer></div>;
}