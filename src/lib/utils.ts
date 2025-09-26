import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { TIMEOUTS } from '@/lib/constants'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const nameof = <T>(name: keyof T): keyof T => name

/**
 * Helper function to simulate processing time for simulation actions
 */
export async function simulateDelay(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, TIMEOUTS.SIMULATION_DELAY))
}
