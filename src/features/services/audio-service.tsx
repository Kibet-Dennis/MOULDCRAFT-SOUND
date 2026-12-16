import { ServiceDetail } from "./service-detail";
import { audioService } from "./audio";
import type { MediaItem } from "./types";

export function AudioService({ onSelect }: { onSelect: (item: MediaItem) => void }) {
  return <ServiceDetail service={audioService} onSelect={onSelect} />;
}
