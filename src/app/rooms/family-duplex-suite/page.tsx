import { RoomDetailView } from "@/components/RoomDetailView";
import { buildRoomMetadata, getRoomOrThrow } from "@/lib/roomMetadata";

const SLUG = "family-duplex-suite";

export const metadata = buildRoomMetadata(SLUG);

export default function FamilyDuplexSuitePage() {
  const room = getRoomOrThrow(SLUG);
  return <RoomDetailView room={room} />;
}
