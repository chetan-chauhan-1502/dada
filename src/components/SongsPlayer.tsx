"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SONGS, type Song, ytId, thumb, searchUrl } from "@/lib/songs";
import Equalizer from "./Equalizer";

declare global {
  interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void }
}

function loadYT(): Promise<any> {
  return new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT); };
    if (!document.getElementById("yt-api")) {
      const s = document.createElement("script");
      s.id = "yt-api"; s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    }
  });
}

export default function SongsPlayer() {
  const [custom, setCustom] = useState<Song[]>([]);
  const queue = [...SONGS, ...custom];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [err, setErr] = useState(false);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const host = useRef<HTMLDivElement>(null);
  const pl = useRef<any>(null);
  const au = useRef<HTMLAudioElement>(null);
  const st = useRef({ queue, idx });
  st.current = { queue, idx };
  const cur = queue[idx] ?? queue[0];

  useEffect(() => {
    try { const raw = localStorage.getItem("hc-songs"); if (raw) setCustom(JSON.parse(raw)); } catch {}
    return () => { try { pl.current?.destroy?.(); } catch {} pl.current = null; };
  }, []);

  const saveCustom = (c: Song[]) => { setCustom(c); try { localStorage.setItem("hc-songs", JSON.stringify(c)); } catch {} };

  function step(d: number) {
    const { queue: q, idx: i } = st.current;
    for (let k = 1; k <= q.length; k++) {
      const j = (((i + d * k) % q.length) + q.length) % q.length;
      if (q[j].yt || q[j].audio) { void play(j); return; }
    }
  }

  async function play(k: number) {
    const s = st.current.queue[k];
    if (!s) return;
    setIdx(k); setErr(false);
    if (s.yt) {
      au.current?.pause();
      if (pl.current) { pl.current.loadVideoById(s.yt); return; }
      const YT = await loadYT();
      if (!host.current) return;
      host.current.innerHTML = "";
      const el = document.createElement("div");
      host.current.appendChild(el);
      pl.current = new YT.Player(el, {
        videoId: s.yt, width: "100%", height: "100%",
        playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onStateChange: (e: any) => {
            if (e.data === 1) setPlaying(true);
            else if (e.data === 2) setPlaying(false);
            else if (e.data === 0) { setPlaying(false); step(1); }
          },
          onError: () => { setErr(true); setPlaying(false); },
        },
      });
      setStarted(true);
    } else if (s.audio) {
      pl.current?.pauseVideo?.();
      const a = au.current;
      if (a) { a.src = s.audio; a.play().catch(() => {}); }
    } else {
      pl.current?.pauseVideo?.(); au.current?.pause(); setPlaying(false);
    }
  }

  function toggle() {
    if (cur.yt) {
      if (!pl.current) void play(idx);
      else if (playing) pl.current.pauseVideo(); else pl.current.playVideo();
    } else if (cur.audio) {
      const a = au.current;
      if (!a) return;
      if (!a.src.endsWith(cur.audio)) void play(idx); else if (a.paused) void a.play(); else a.pause();
    }
  }

  const add = (e: FormEvent) => {
    e.preventDefault();
    const id = ytId(url);
    if (!id) { setMsg("That does not look like a YouTube link. Paste the full video link."); return; }
    if (queue.some((s) => s.yt === id)) { setMsg("That song is already in your queue."); return; }
    saveCustom([...custom, { id: "u-" + id, title: name.trim() || "My song", artist: "Added by you", kind: "Custom", yt: id }]);
    setUrl(""); setName(""); setMsg("Added to the end of the queue. Press it to play.");
  };
  const remove = (id: string) => {
    saveCustom(custom.filter((s) => s.id !== id));
    if (idx >= SONGS.length) setIdx(0);
  };

  const showCover = !(started && cur.yt);
  const playable = !!(cur.yt || cur.audio);

  return (
    <main className="wrap songs">
      <div className="sgrid">
        <div>
          <div className={"glass stage" + (playing ? " on" : "")}>
            <div className="host" ref={host} />
            {showCover && (
              <div className="cover" style={cur.yt ? { backgroundImage: `linear-gradient(180deg,rgba(10,6,30,.1),rgba(10,6,30,.65)),url(${thumb(cur.yt)})` } : undefined}>
                {cur.yt && <button className="bigplay" onClick={() => play(idx)} aria-label={`Play ${cur.title}`}><svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></button>}
                {cur.audio && <audio ref={au} controls onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => step(1)} />}
                {!playable && (
                  <div className="nosrc">
                    <b>{cur.title}</b>
                    <p>This one plays on YouTube. Open it, then paste the video link below to add it to your queue.</p>
                    <a className="btn primary" href={searchUrl(cur.q ?? cur.title)} target="_blank" rel="noreferrer">Find on YouTube</a>
                  </div>
                )}
              </div>
            )}
            {err && cur.yt && (
              <div className="cover err">
                <p>The owner of this video does not allow playing it inside other sites.</p>
                <a className="btn primary" href={`https://www.youtube.com/watch?v=${cur.yt}`} target="_blank" rel="noreferrer">Open on YouTube</a>
              </div>
            )}
          </div>
          {!cur.audio && <audio ref={au} hidden onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => step(1)} />}

          <div className="now">
            <div>
              <Equalizer on={playing} />
              <h2>{cur.title}</h2>
              <p>{[cur.artist, cur.kind].filter(Boolean).join(" · ")}</p>
            </div>
            <div className="ctrl">
              <button className="round" aria-label="Previous song" onClick={() => step(-1)}><svg width="20" height="20" viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor" /></svg></button>
              <button className="round big" aria-label={playing ? "Pause" : "Play"} onClick={toggle} disabled={!playable}>
                {playing
                  ? <svg width="26" height="26" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
                  : <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>}
              </button>
              <button className="round" aria-label="Next song" onClick={() => step(1)}><svg width="20" height="20" viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor" /></svg></button>
            </div>
          </div>

          <form className="glass add" onSubmit={add}>
            <h3>Add your own song</h3>
            <div className="add-row">
              <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Paste a YouTube link" aria-label="YouTube link" />
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Song name (optional)" aria-label="Song name" />
              <button className="btn primary sm mag" type="submit">Add to queue</button>
            </div>
            {msg && <p className="msg" role="status">{msg}</p>}
          </form>
        </div>

        <aside className="glass queue" aria-label="Queue">
          <h3>Up next</h3>
          <ul>
            {queue.map((s, k) => (
              <li key={s.id}>
                <button className={"qi" + (k === idx ? " cur" : "")} onClick={() => play(k)} aria-current={k === idx ? "true" : undefined}>
                  <span className="art" style={s.yt ? { backgroundImage: `url(${thumb(s.yt)})` } : undefined}>{!s.yt && "♪"}</span>
                  <span className="qt"><b>{s.title}</b><small>{[s.artist, s.kind].filter(Boolean).join(" · ")}</small></span>
                  {k === idx ? <Equalizer on={playing} /> : !s.yt && !s.audio ? <em>YouTube</em> : null}
                </button>
                {s.kind === "Custom" && <button className="rm" aria-label={`Remove ${s.title}`} onClick={() => remove(s.id)}>×</button>}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}
