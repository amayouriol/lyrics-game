"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlayIcon } from "@/components/icons";
import type { Game } from "@/lib/progress";
import { fetchJson, type LibraryTrack } from "./libraryData";
import { songHref } from "./song/[trackId]/loadSong";
import { TrackList } from "./TrackList";
import { useLyricsCheck } from "./useLyricsCheck";
import styles from "./library.module.css";

/** How many newly added songs show; the rest are in your lists. */
const ADDED_SHOWN = 10;

interface Progress {
  recent: Omit<Game, "words">[];
  unavailable: string[];
}

/** The songs you're most likely to want next: the ones you just played, then the newest added. */
export function RecentTab({ addedCount }: { addedCount: number }) {
  const [played, setPlayed] = useState<Progress | null>(null);
  const [added, setAdded] = useState<LibraryTrack[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    Promise.all([
      fetchJson<Progress>("/api/progress"),
      fetchJson<{ tracks: LibraryTrack[] }>("/api/own/songs"),
    ]).then(([progress, songs]) => {
      if (ignore) return;
      // One of the two failing still leaves the other to play from.
      setPlayed(progress.status === "ok" ? progress.data : { recent: [], unavailable: [] });
      setAdded(songs.status === "ok" ? songs.data.tracks : []);
      setFailed(progress.status !== "ok" || songs.status !== "ok");
    });
    return () => {
      ignore = true;
    };
  }, [reloadKey, addedCount]);

  // A song played more than once shows once.
  const games = [
    ...new Map(
      [...(played?.recent ?? [])]
        .reverse()
        .filter((g) => !played!.unavailable.includes(g.song.trackId))
        .map((g) => [g.song.trackId, g])
    ).values(),
  ].sort((a, b) => b.playedAt - a.playedAt);
  const fresh =
    added?.filter((t) => !games.some((g) => g.song.trackId === t.id)).slice(0, ADDED_SHOWN) ?? null;
  const { statusOf } = useLyricsCheck(fresh, `recent|${reloadKey}|${fresh?.length ?? 0}`);
  const loading = !played || !added;

  return (
    <section className={styles.section}>
      {loading && <p className={styles.hint}>Loading your songs…</p>}
      {failed && (
        <div className={styles.notice}>
          <span>Some of your songs didn&apos;t load.</span>
          <button className={styles.smallButton} onClick={() => setReloadKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )}
      {!loading && !failed && games.length === 0 && fresh!.length === 0 && (
        <p className={styles.hint}>Nothing here yet. Add a song below and it shows up here.</p>
      )}

      {games.length > 0 && (
        <div className={styles.recentBlock}>
          <h2 className={styles.recentTitle}>Recently played</h2>
          <div className={styles.savedList}>
            {games.map(({ song }) => (
              <Link key={song.trackId} href={songHref(song.trackId, null)} className={styles.savedSong}>
                <span
                  className={styles.cover}
                  style={song.cover ? { backgroundImage: `url(${song.cover})` } : undefined}
                />
                <span className={styles.songText}>
                  <strong>{song.title}</strong>
                  <small>{song.artist}</small>
                </span>
                <PlayIcon />
              </Link>
            ))}
          </div>
        </div>
      )}

      {fresh && fresh.length > 0 && (
        <div className={styles.recentBlock}>
          <h2 className={styles.recentTitle}>Recently added</h2>
          <TrackList tracks={fresh} statusOf={statusOf} from={null} />
        </div>
      )}
    </section>
  );
}
