import { redirect } from "next/navigation";
import { isWebMode } from "@/lib/app-mode";
import { currentProfile, getSession, hasAccess } from "@/lib/session";
import { Header } from "@/components/Header";
import { LibraryHome, type LibraryTab } from "./LibraryHome";
import { PlaylistClient } from "./PlaylistClient";
import { SavedPanel } from "./SavedPanel";
import { SavedProvider } from "./SavedProvider";

/**
 * `/library`: a search and tabs: Recent, Favorites (and Play later;
 * `?tab=saved`), Your lists (what you added from YouTube; `?tab=lists`) and,
 * in your own copy, From Spotify (`?tab=spotify`). Adding songs is below.
 * `/library?source=…`: one list's songs, with Favorites and Play later in a
 * side panel.
 */
export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string; tab?: string }>;
}) {
  const session = await getSession();
  if (!(await hasAccess(session))) {
    redirect("/");
  }
  const profile = await currentProfile(session);

  const { source, tab } = await searchParams;
  const web = isWebMode();
  // "youtube" is the old name of the lists tab, kept so old links still open it.
  const initialTab: LibraryTab =
    tab === "saved" || (tab === "spotify" && !web)
      ? tab
      : tab === "lists" || tab === "youtube"
        ? "lists"
        : "recent";

  return (
    <>
      <Header profile={profile} />
      <SavedProvider>
        {source ? (
          <PlaylistClient key={source} source={source} sidebar={<SavedPanel />} />
        ) : (
          <LibraryHome initialTab={initialTab} web={web} />
        )}
      </SavedProvider>
    </>
  );
}
