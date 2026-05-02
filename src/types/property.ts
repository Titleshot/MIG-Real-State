export type PropertyPurpose = 'Buy' | 'Sell' | 'Rent'

export type PropertyType =
  | 'Jagga (Land)'
  | 'House'
  | 'Apartment'
  | 'Commercial'
  | 'Office'
  | 'Room'
  | 'Others'

export type AreaUnit = 'Aana' | 'Ropani' | 'Kattha' | 'Sq Ft'

export interface Property {
  id: string
  ownerName: string
  migMemberId: string
  title: string
  purpose: PropertyPurpose
  propertyType: PropertyType
  district: string
  localArea?: string
  price: number
  areaSize: number
  areaUnit: AreaUnit
  shortDescription: string
  fullDescription: string
  amenities: string[]
  phone: string
  whatsapp: string
  coverImage: string
  galleryImages: string[]
  roadAccess: string
  facingDirection: string
  utilities: string
  landmarks: string
  isMigVerified: boolean
  isFeatured: boolean
  status: 'approved' | 'pending'
  createdAt: string
}
