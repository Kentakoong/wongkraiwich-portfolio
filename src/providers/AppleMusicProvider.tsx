"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { BackendRoutes } from "@/constants/routes/Backend";
import { axios } from "@/lib/axios";
import { cn } from "@/lib/utils";

export const AppleMusicProvider = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const { data: song } = useQuery({
    queryKey: [BackendRoutes.GET_MUSIC_CURRENTLY_PLAYING],
    queryFn: async () =>
      await axios
        .get<{ data: Array<Song> }>(BackendRoutes.GET_MUSIC_CURRENTLY_PLAYING)
        .then((res) => res.data.data[0]),
    retry: false,
  });

  return (
    <>
      {children}
      {song && <NowPlaying song={song} />}
    </>
  );
};

/** Mini player pill: what Kenta is listening to right now. */
function NowPlaying({ song }: { song: Song }) {
  const { name, artistName, artwork, url } = song.attributes;
  return (
    <a
      className="fixed right-3 bottom-3 left-3 z-40 flex items-center gap-3 rounded-2xl bg-material py-2 pr-4 pl-2 shadow-[0_8px_30px_rgb(0_0_0/0.12)] ring-1 ring-separator/60 backdrop-blur-xl backdrop-saturate-180 sm:left-auto sm:w-80"
      href={url}
      rel="noopener noreferrer"
      target="_blank"
    >
      <Image
        alt=""
        className="size-11 shrink-0 rounded-lg"
        height={88}
        src={artwork.url.replace("{w}", "176").replace("{h}", "176")}
        width={88}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-caption text-tertiary-foreground">
          Kenta is listening to
        </span>
        <span className="block truncate font-medium text-callout">{name}</span>
        <span className="block truncate text-caption text-muted-foreground">
          {artistName}
        </span>
      </span>
      <Equalizer />
    </a>
  );
}

/** Same bounce, staggered. Written out in full so Tailwind sees each class. */
const eqBars = [
  "animate-[eq_0.9s_ease-in-out_infinite]",
  "animate-[eq_0.9s_ease-in-out_0.2s_infinite]",
  "animate-[eq_0.9s_ease-in-out_0.4s_infinite]",
];

function Equalizer() {
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-0.5">
      {eqBars.map((animation) => (
        <span
          className={cn(
            "h-full w-0.5 origin-bottom rounded-full bg-link",
            animation
          )}
          key={animation}
        />
      ))}
    </span>
  );
}
