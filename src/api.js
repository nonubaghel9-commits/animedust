const API_BASE = import.meta.env.VITE_API_BASE || "";

export async function searchAniList(search = "", page = 1) {
  const query = `
    query ($search: String, $page: Int) {
      Page(page: $page, perPage: 24) {
        media(search: $search, type: ANIME, sort: POPULARITY_DESC) {
          id
          title { romaji english native }
          description(asHtml: false)
          coverImage { extraLarge large }
          bannerImage
          averageScore
          episodes
          seasonYear
          format
          status
          genres
        }
      }
    }`;
  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ query, variables: { search: search || null, page } })
  });
  if (!response.ok) throw new Error("AniList request failed");
  const json = await response.json();
  return json.data.Page.media;
}

export async function getSavedList() {
  const response = await fetch(`${API_BASE}/api/watchlist`);
  if (!response.ok) return [];
  return response.json();
}