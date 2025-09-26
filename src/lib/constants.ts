export const SESSION = {
  EXPIRES_IN: 60 * 60 * 24 * 30, // 30 days in seconds
} as const

export const TIMEOUTS = {
  MIN_ACTION_DURATION: 1000, // 1 second minimum for UI feedback
  SIMULATION_DELAY: 1000, // 1 second for all simulation actions
} as const

export const VALIDATION = {
  MIN_TAGS: 2,
  MAX_TAGS: 5,
} as const

export const FILE_UPLOAD = {
  MAX_SIZE_MB: 2,
  MAX_WIDTH_OR_HEIGHT: 1920,
  INITIAL_QUALITY: 0.7,
} as const
