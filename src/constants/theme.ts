import { DayType } from '../types'

export const DAY_COLORS: Record<DayType, string> = {
  '1': '#f472b6', // push force
  '2': '#2dd4bf', // pull force
  '3': '#fbbf24', // legs
  '4': '#f472b6', // push volume
  '5': '#2dd4bf', // pull volume + skill MU
}

export const DAY_COLOR_CLASSES: Record<DayType, { bg: string; text: string; border: string }> = {
  '1': { bg: 'bg-push/10', text: 'text-push', border: 'border-push/30' },
  '2': { bg: 'bg-pull/10', text: 'text-pull', border: 'border-pull/30' },
  '3': { bg: 'bg-explosive/10', text: 'text-explosive', border: 'border-explosive/30' },
  '4': { bg: 'bg-push/10', text: 'text-push', border: 'border-push/30' },
  '5': { bg: 'bg-pull/10', text: 'text-pull', border: 'border-pull/30' },
}
