export const motionEase = {
  smooth: "power3.out",
  cinematic: "power4.inOut",
  snap: "expo.out",
} as const;

export const motionDuration = {
  fast: 0.3,
  medium: 0.65,
  slow: 1,
} as const;

export const motionDesktopMinWidth = 1100;
export const motionMinimumHardwareConcurrency = 4;

export const heroReadyEvent = "asad:hero-ready";
export const heroReadyDataAttribute = "heroReady";
