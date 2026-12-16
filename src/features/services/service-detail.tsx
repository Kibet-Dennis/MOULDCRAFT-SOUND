import { motion } from "framer-motion";
import { Gallery } from "@/components/gallery";
import type { MediaItem, ServiceDefinition } from "./types";

function ServiceList({ service }: { service: ServiceDefinition }) {
  return (
    <ol className={`${service.key}-services-list`}>
      {service.services.map(([title, description], index) => (
        <li key={title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ServiceDetail({
  service,
  onSelect
}: {
  service: ServiceDefinition;
  onSelect?: (item: MediaItem) => void;
}) {
  const sectionClass =
    service.key === "audio"
      ? "portfolio-section"
      : service.key === "visual"
        ? "visual-production-section"
        : "electrical-solutions-section";

  return (
    <motion.section
      key={service.key}
      id={service.id}
      className={`service-detail-section section-pad ${sectionClass}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      aria-live="polite"
    >
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{service.eyebrow}</p>
            <h2>{service.heading}<br /><span>{service.headingAccent}</span></h2>
          </div>
          <p>{service.summary}</p>
        </div>

        <motion.div
          className={`${service.key}-services`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h3>Our services include</h3>
          <ServiceList service={service} />
          <div className={`${service.key}-commitment`}>
            <span>OUR COMMITMENT</span>
            <p>{service.commitment}</p>
          </div>
        </motion.div>

        {service.media && service.galleryEyebrow && service.galleryHeading && service.galleryAccent && onSelect && (
          <>
            <div className={service.key === "audio" ? "audio-gallery-heading" : "visual-gallery-heading"}>
              <div>
                <p className="eyebrow">{service.galleryEyebrow}</p>
                <h3>{service.galleryHeading}<br /><span>{service.galleryAccent}</span></h3>
              </div>
            </div>
            <Gallery
              items={service.media}
              onSelect={onSelect}
              className={service.galleryClassName ?? "portfolio-grid"}
            />
          </>
        )}
      </div>
    </motion.section>
  );
}
