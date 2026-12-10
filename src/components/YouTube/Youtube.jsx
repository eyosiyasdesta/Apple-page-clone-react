import { useState, useEffect } from "react";
import "./YouTube.css";

const API_KEY = import.meta.env.VITE_YT_API_KEY;
const CHANNEL_ID = "UCE_M8A5yxnLfW0KghEeajjw"; // copy the full id from your API Explorer request

const URL =
  "https://www.googleapis.com/youtube/v3/search" +
  `?part=snippet&channelId=UCE_M8A5yxnLfW0KghEeajjw` +
  `&maxResults=6&order=date&type=video&key=AIzaSyAr9CSx9ncVYl03THybB0P3m33uvySSs00`;

function Youtube() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadVideos() {
      try {
        const res = await fetch(URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        setVideos(data.items ?? []);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadVideos();
    return () => controller.abort(); // cleanup
  }, []); // [] = run once on mount

  if (loading) return <p>Loading videos...</p>;
  if (error) return <p role="alert">Could not load videos: {error}</p>;
  if (videos.length === 0) return <p>No videos found.</p>;

  return (
    <section className="youtube-section">
      <h2>Latest Videos</h2>
      <div className="video-grid">
        {videos.map((item) => (
          <article key={item.id.videoId} className="video-card">
            <a
              href={`https://www.youtube.com/watch?v=${item.id.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={item.snippet.thumbnails.medium.url}
                alt={item.snippet.title}
              />
              <h3>{item.snippet.title}</h3>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Youtube;
