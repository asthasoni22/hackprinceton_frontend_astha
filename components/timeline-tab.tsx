"use client"

import { Gallery } from "./gallery"

export function TimelineTab({ userMode }: { userMode: "parent" | "child" }) {
  // Use the same photo for all gallery items for now
  const photos = [
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg",
    "/gallery/peacock.jpg"
  ];
  return (
    <Gallery photos={photos} />
  )
}
