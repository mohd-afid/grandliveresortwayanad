import { RoomDetailView } from "@/components/RoomDetailView";
import { buildRoomMetadata, getRoomOrThrow } from "@/lib/roomMetadata";

const SLUG = "premium-single-studio-villa";

export const metadata = buildRoomMetadata(SLUG);

export default function PremiumSingleStudioVillaPage() {
  const room = getRoomOrThrow(SLUG);
  return <RoomDetailView room={room} />;
}
