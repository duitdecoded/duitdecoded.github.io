import { TOPICS } from '../data/topics'
import { cleanLearn, learnEmpty } from './learn'
import { DEVICE_KEYS, useDeviceState } from './storage'

const SLUGS = TOPICS.map(t => t.slug)
const clean = (raw: unknown) => cleanLearn(raw, SLUGS)
/** How far this visitor got in each guide. Stays in this browser. */
export const useLearn = () => useDeviceState(DEVICE_KEYS.learn, clean, learnEmpty)
