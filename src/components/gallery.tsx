import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import type { MediaItem } from "@/features/services/types";

export function Gallery({
  items,
  onSelect,
  className = "portfolio-grid"
}: {
  items: readonly MediaItem[];
  onSelect: (item: MediaItem) => void;
  className?: "portfolio-grid" | "visual-gallery";
}) {
  const isAudioGallery = className === "portfolio-grid";

  return (
    <div className={className}>
      {items.map((item, index) => (
        <motion.button
          key={item.src}
          type="button"
          className={`${isAudioGallery ? `portfolio-item ${index === 0 ? "portfolio-large" : ""} ${index === 3 ? "portfolio-wide" : ""}` : `visual-item ${index === 0 ? "visual-large" : ""}`} reveal`}
          onClick={() => onSelect(item)}
          aria-label={`${item.video ? "Play" : "View"} ${item.title}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.2) }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
        >
          {item.video ? (
            <video className="gallery-thumb" src={item.src} muted playsInline preload="metadata" />
          ) : (
            <img src={item.src} alt={item.description} loading="lazy" />
          )}
          {isAudioGallery ? (
            <span className="portfolio-caption">
              <span><small>{item.label}</small><b>{item.title}.</b></span>
              <span className="image-arrow">{item.video ? <Play size={14} /> : <ArrowUpRight size={17} />}</span>
            </span>
          ) : (
            <span className="visual-caption">
              <small>{item.label}</small><b>{item.title}.</b>
            </span>
          )}
        </motion.button>
      ))}
    </div>
  );
}
