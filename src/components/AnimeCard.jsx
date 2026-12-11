import { Link } from "react-router-dom";
import { BookmarkPlus, Star } from "lucide-react";

export default function AnimeCard({ anime, saved, onToggle }) {
  const id = anime.id;
  return <article className="anime-card">
    <Link to={`/anime/${id}`} className="poster-wrap">
      <img src={anime.coverImage?.large || anime.image} alt={`${anime.title?.english || anime.title?.romaji || anime.title} poster`} loading="lazy"/>
      <span className="poster-score"><Star size={12} fill="currentColor"/> {anime.averageScore ? (anime.averageScore / 10).toFixed(1) : anime.score || "—"}</span>
      <span className="poster-type">{anime.format || anime.type || "ANIME"}</span>
    </Link>
    <div className="card-meta">
      <Link to={`/anime/${id}`} className="card-title">{anime.title?.english || anime.title?.romaji || anime.title}</Link>
      <div className="card-sub">{anime.seasonYear || anime.year || "—"} <span>•</span> {anime.episodes || "?"} eps</div>
      <button className={saved ? "save-button saved" : "save-button"} onClick={() => onToggle(anime)} aria-label="Toggle watchlist"><BookmarkPlus size={16}/></button>
    </div>
  </article>;
}