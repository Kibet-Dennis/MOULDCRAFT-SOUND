import type { ServiceDefinition } from "./types";

export const visualService = {
  key: "visual",
  id: "visual-production",
  eyebrow: "04 / VISUAL PRODUCTION",
  heading: "Turn every moment",
  headingAccent: "into a visual experience.",
  summary:
    "Professional visual production solutions that transform events, presentations and live experiences through high-quality video technology, creative direction and seamless workflows.",
  services: [
    ["LED Screens & Video Walls", "Supply, setup, configuration and operation of LED display systems, video walls and large-format visual displays for events, churches, conferences and corporate productions."],
    ["Live Video Production", "Professional live video coverage, camera operation, video recording, production coordination and real-time visual content delivery."],
    ["Multi-Camera Production", "Coordinated multi-camera setups for live events, church services, concerts, conferences, interviews and corporate productions."],
    ["Video Switching & Production Control", "Professional video switching, live camera cuts, graphics integration, signal routing and production management using professional video switchers."],
    ["Projectors & Display Systems", "Installation, setup and operation of projectors, presentation screens, confidence monitors and professional display solutions."],
    ["Livestreaming Solutions", "End-to-end livestreaming for churches, conferences, corporate events, concerts and special occasions, including encoding, platform integration and broadcast management."],
    ["Event Visual Management", "Complete visual coordination, screen content management, presentation playback, lower thirds, event graphics, video playback and synchronized visual presentations."]
  ],
  commitment:
    "Creating engaging, seamless and visually exceptional experiences through professional video technology, creative production and reliable technical execution.",
  galleryEyebrow: "VISUAL PRODUCTION WORK",
  galleryHeading: "Every frame.",
  galleryAccent: "Precisely delivered.",
  galleryClassName: "visual-gallery",
  media: [
    { src: "/assets/stage-production.jpg", title: "Designed for impact", label: "STAGE PRODUCTION", description: "Stage lighting and visual production." },
    { src: "/assets/live-experience.jpg", title: "Every detail in sync", label: "LIVE EXPERIENCE", description: "Large live event visual production." },
    { src: "/assets/live-events.jpg", title: "Content that connects", label: "LIVE EVENTS", description: "Live event production." },
    { src: "/assets/conference.jpg", title: "Ideas clearly delivered", label: "CONFERENCES", description: "Conference and corporate visual production." },
    { src: "/assets/visual-camera-team.jpeg", title: "Capturing every moment", label: "CAMERA OPERATION", description: "Mouldcraft camera operator filming an outdoor event." },
    { src: "/assets/visual-camera-production.jpeg", title: "Every angle covered", label: "MULTI-CAMERA", description: "Camera setup at an outdoor production." },
    { src: "/assets/visual-production-control.jpeg", title: "Creative direction in action", label: "PRODUCTION CONTROL", description: "Visual production control setup." },
    { src: "/assets/visual-live-camera.mp4", title: "Live camera production", label: "LIVE VIDEO", description: "Live camera production video.", video: true },
    { src: "/assets/visual-live-event.mp4", title: "Live event visuals", label: "LIVE EVENT", description: "Live visual production video.", video: true },
    { src: "/assets/visual-multicamera.mp4", title: "Production in motion", label: "MULTI-CAMERA", description: "Multi-camera production video.", video: true }
  ]
} satisfies ServiceDefinition;
