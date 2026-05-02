import { seedProperties } from '../data/mockProperties'
import type { Property } from '../types/property'

export const STORAGE_KEYS = {
  properties: 'mig_realestate_properties',
  pending: 'mig_realestate_pending_properties',
  seedVersion: 'mig_realestate_seed_version',
}

const SEED_VERSION = '1'

const read = (key: string): Property[] => {
  const raw = localStorage.getItem(key)
  return raw ? (JSON.parse(raw) as Property[]) : []
}

const write = (key: string, value: Property[]) => localStorage.setItem(key, JSON.stringify(value))

export const initializeStorage = () => {
  const version = localStorage.getItem(STORAGE_KEYS.seedVersion)
  if (version !== SEED_VERSION) {
    write(STORAGE_KEYS.properties, seedProperties)
    write(STORAGE_KEYS.pending, [])
    localStorage.setItem(STORAGE_KEYS.seedVersion, SEED_VERSION)
  }
}

export const getApprovedProperties = () => read(STORAGE_KEYS.properties)
export const getPendingProperties = () => read(STORAGE_KEYS.pending)

export const submitPendingProperty = (property: Property) => {
  const current = getPendingProperties()
  write(STORAGE_KEYS.pending, [property, ...current])
}

export const updateApprovedProperties = (properties: Property[]) => write(STORAGE_KEYS.properties, properties)
export const updatePendingProperties = (properties: Property[]) => write(STORAGE_KEYS.pending, properties)
