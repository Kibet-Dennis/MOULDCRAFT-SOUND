import type { ServiceDefinition } from "./types";

export const electricalService = {
  key: "electrical",
  id: "electrical-solutions",
  eyebrow: "05 / ELECTRICAL SOLUTIONS",
  heading: "Safe power.",
  headingAccent: "Reliable performance.",
  summary:
    "Professional electrical solutions that provide dependable power, safe infrastructure and seamless integration for events, institutions and commercial environments.",
  services: [
    ["Electrical Installations", "Professional installation of electrical systems, fixed equipment, outlets, distribution boards and technical infrastructure."],
    ["Power Distribution", "Safe, organized power distribution designed for venues, performances, exhibitions and technical production environments."],
    ["Event Power Solutions", "Temporary power planning and delivery for concerts, conferences, church events, weddings, exhibitions and outdoor productions."],
    ["Technical Infrastructure", "Installation and coordination of power infrastructure for audio, visual, communication and building systems."],
    ["Electrical Maintenance", "Inspection, preventive maintenance, fault diagnosis, repair and ongoing care for dependable system operation."],
    ["Power Management & System Integration", "Load assessment, controlled power management and integration of electrical systems with audio and visual production technology."]
  ],
  commitment:
    "Delivering safe, efficient and dependable electrical solutions through careful planning, quality workmanship and technical precision."
} satisfies ServiceDefinition;
