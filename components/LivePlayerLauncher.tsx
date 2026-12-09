"use client";

// Lazy-loaded player (Upt-Live pattern): show a light thumbnail + Play button
// first, and download the heavy player code only when the viewer asks for it.
import { useState, useTransition } from "react";
import dynamic from "next/dynamic";
import { Box, Button } from "@mui/material";

// One loader shared by the preload (hover/focus) and next/dynamic.
const loadPlayer = () => import("@/components/LivePlayer");
const LivePlayer = dynamic(loadPlayer);

export default function LivePlayerLauncher({ thumbnailUrl }: { thumbnailUrl: string }) {
  const [playing, setPlaying] = useState(false);
  const [isPending, startTransition] = useTransition();

  return (
    // Fixed 16:9 box: the thumbnail and the player take the same space, so
    // swapping one for the other does not move anything below (no CLS).
    <Box sx={{ position: "relative", aspectRatio: "16 / 9", bgcolor: "grey.900" }}>
      {playing ? (
        <LivePlayer />
      ) : (
        <>
          {/* The thumbnail is above the fold (likely the LCP element): never lazy-load it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbnailUrl}
            alt="Live stream preview"
            width={1280}
            height={720}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <Button
            variant="contained"
            size="large"
            disabled={isPending}
            // Start downloading as soon as the user shows intent.
            onMouseEnter={loadPlayer}
            onFocus={loadPlayer}
            onClick={() => startTransition(() => setPlaying(true))}
            sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
          >
            {isPending ? "Loading…" : "▶ Play"}
          </Button>
        </>
      )}
    </Box>
  );
}
