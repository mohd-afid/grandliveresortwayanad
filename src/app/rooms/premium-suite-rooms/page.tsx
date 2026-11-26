import { RoomDetailView } from "@/components/RoomDetailView";
import { buildRoomMetadata, getRoomOrThrow } from "@/lib/roomMetadata";

const SLUG = "premium-suite-rooms";

export const metadata = buildRoomMetadata(SLUG);

export default function PremiumSuiteRoomsPage() {
  const room = getRoomOrThrow(SLUG);
  return <RoomDetailView room={room} />;
}
