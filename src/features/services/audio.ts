import type { ServiceDefinition } from "./types";

export const audioService = {
  key: "audio",
  id: "portfolio",
  eyebrow: "03 / PROFESSIONAL AUDIO",
  heading: "Exceptional sound.",
  headingAccent: "Engineered to be heard.",
  summary:
    "Delivering comprehensive professional audio solutions designed for exceptional sound quality, clarity and reliability across different environments.",
  services: [
    ["Professional PA Systems", "Supply, installation, configuration and operation of professional public address systems for events, churches and commercial spaces."],
    ["Live Sound Reinforcement", "Professional sound reinforcement for concerts, worship services, conferences, outdoor events and live performances."],
    ["Audio Mixing & Engineering", "FOH (Front of House) and monitor mixing, digital audio console operation, signal processing and live audio engineering."],
    ["Microphone Systems", "Wired and wireless solutions, including handheld, lapel, headset and professional stage microphone systems."],
    ["Church Sound Installations", "Complete system design, installation, acoustic optimization, speaker positioning and sound system integration."],
    ["Conference & Event Audio", "Reliable audio for corporate meetings, seminars, conventions, panel discussions and special events."],
    ["Audio System Design & Configuration", "Professional planning, equipment selection, signal routing, DSP configuration, system tuning and acoustic optimization."]
  ],
  commitment:
    "Delivering powerful, clear, balanced and consistent sound experiences through professional engineering, quality equipment and technical precision.",
  galleryEyebrow: "OUR AUDIO PRODUCTION WORK",
  galleryHeading: "On the ground.",
  galleryAccent: "At the console.",
  galleryClassName: "portfolio-grid",
  media: [
    { src: "/assets/audio-production-team.jpeg", title: "The team behind the mix", label: "AUDIO PRODUCTION", description: "Mouldcraft audio production team working beside a live mixing console." },
    { src: "/assets/audio-console.jpeg", title: "Every channel in control", label: "CONFERENCE AUDIO", description: "Audio console featured during Ebenezer Conference 2026." },
    { src: "/assets/audio-engineer.jpeg", title: "Precision at the console", label: "LIVE SOUND", description: "Mouldcraft sound engineer operating a mixing console." },
    { src: "/assets/audio-production.mp4", title: "Live audio production in action", label: "ON THE JOB", description: "Live audio production video.", video: true }
  ]
} satisfies ServiceDefinition;
