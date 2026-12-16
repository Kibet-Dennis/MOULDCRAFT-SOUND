import { ServiceDetail } from "./service-detail";
import { visualService } from "./visual";
import type { MediaItem } from "./types";

export function VisualService({ onSelect }: { onSelect: (item: MediaItem) => void }) {
  return <ServiceDetail service={visualService} onSelect={onSelect} />;
}
