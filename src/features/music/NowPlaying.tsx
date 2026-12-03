import { useQuery } from "@tanstack/react-query";

import { ExternalLink } from "@/components/action/ExternalLink";

import type { Song } from "./types";

const API_URL = "https://api.wongkraiwich.dev";

async function fetchNowPlaying(): Promise<Song | null> {
  const res = await fetch(new URL("/music/currently-playing", API_URL));
  if (!res.ok) throw new Error(`Now playing: ${res.status}`);
  const body: { data: Array<Song> } = await res.json();
  return body.data[0] ?? null;
}

/** Mini player pill: what Kenta is listening to right now. Hidden when nothing plays. */
export function NowPlaying() {
  const { data: song } = useQuery({
    queryKey: ["now-playing"],
    queryFn: fetchNowPlaying,
    retry: false,
  });
  if (!song) return null;

  const { name, artistName, artwork, url } = song.attributes;
  return (
    <ExternalLink
      className="fixed right-3 bottom-3 left-3 z-40 flex items-center gap-3 rounded-2xl bg-material py-2 pr-4 pl-2 shadow-[0_8px_30px_rgb(0_0_0/0.12)] ring-1 ring-separator/60 backdrop-blur-xl backdrop-saturate-180 sm:left-auto sm:w-80"
      href={url}
    >
      <img
        alt=""
        className="size-11 shrink-0 rounded-lg"
        height={44}
        src={artwork.url.replace("{w}", "176").replace("{h}", "176")}
        width={44}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-caption text-tertiary-foreground">
          Kenta is listening to
        </span>
        <span className="block truncate text-callout font-medium">{name}</span>
        <span className="block truncate text-caption text-muted-foreground">
          {artistName}
        </span>
      </span>
      {/* Three bars, same bounce, staggered */}
      <span aria-hidden="true" className="flex h-4 items-end gap-0.5">
        <span className="h-full w-0.5 origin-bottom animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-link" />
        <span className="h-full w-0.5 origin-bottom animate-[eq_0.9s_ease-in-out_0.2s_infinite] rounded-full bg-link" />
        <span className="h-full w-0.5 origin-bottom animate-[eq_0.9s_ease-in-out_0.4s_infinite] rounded-full bg-link" />
      </span>
    </ExternalLink>
  );
}
