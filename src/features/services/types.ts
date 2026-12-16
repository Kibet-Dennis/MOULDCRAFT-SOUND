export type ServiceKey = "audio" | "visual" | "electrical";

export type MediaItem = {
  src: string;
  title: string;
  label: string;
  description: string;
  video?: boolean;
};

export type ServiceDefinition = {
  key: ServiceKey;
  id: string;
  eyebrow: string;
  heading: string;
  headingAccent: string;
  summary: string;
  services: readonly (readonly [string, string])[];
  commitment: string;
  galleryEyebrow?: string;
  galleryHeading?: string;
  galleryAccent?: string;
  galleryClassName?: "portfolio-grid" | "visual-gallery";
  media?: readonly MediaItem[];
};
