import type { Metadata } from "next";
import { ROOM_CATEGORIES, RoomCategory } from "@/data/resort";

export function getRoomOrThrow(slug: string): RoomCategory {
  const room = ROOM_CATEGORIES.find((r) => r.slug === slug);
  if (!room) {
    throw new Error(`Unknown room slug: ${slug}`);
  }
  return room;
}

export function buildRoomMetadata(slug: string): Metadata {
  const room = getRoomOrThrow(slug);
  return {
    title: `${room.name} | Rooms in Wayanad`,
    description: `${room.name} at GrandLivet Resort Wayanad — ${room.tagline} ${room.priceLabel}. ${room.occupancy}.`,
    alternates: {
      canonical: `/rooms/${room.slug}`,
    },
    openGraph: {
      title: `${room.name} | GrandLivet Resort Wayanad`,
      description: room.tagline,
      images: [
        {
          url: room.cardImage,
          width: 960,
          height: 1280,
          alt: room.name,
        },
      ],
    },
  };
}
