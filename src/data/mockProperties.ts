import type { Property } from '../types/property'

const img = (seed: number) => `https://picsum.photos/seed/mig-property-${seed}/1200/800`

export const seedProperties: Property[] = [
  { id: 'p1', ownerName: 'Aarav Shrestha', migMemberId: 'MIG-1001', title: 'Kathmandu Jagga at Budhanilkantha', purpose: 'Sell', propertyType: 'Jagga (Land)', district: 'Kathmandu', localArea: 'Budhanilkantha', price: 32000000, areaSize: 6, areaUnit: 'Aana', shortDescription: 'Road-touch premium residential land.', fullDescription: 'High-value land parcel suitable for villa or apartment project inside a fast-growing MIG member neighborhood.', amenities: ['Road touch', 'Water line', 'Electricity'], phone: '98XXXXXX11', whatsapp: '98XXXXXX11', coverImage: img(1), galleryImages: [img(101), img(102), img(103)], roadAccess: '20 ft pitched road', facingDirection: 'East', utilities: 'Water and electricity connected', landmarks: 'Near Budhanilkantha school', isMigVerified: true, isFeatured: true, status: 'approved', createdAt: new Date().toISOString() },
  { id: 'p2', ownerName: 'Nisha Gurung', migMemberId: 'MIG-1002', title: 'Pokhara Family House for Rent', purpose: 'Rent', propertyType: 'House', district: 'Kaski', localArea: 'Lakeside', price: 65000, areaSize: 2200, areaUnit: 'Sq Ft', shortDescription: 'Furnished 2.5-storey home near lakeside.', fullDescription: 'Peaceful rental home for families with parking, rooftop view, and community security.', amenities: ['Parking', 'Furnished', 'CCTV'], phone: '98XXXXXX12', whatsapp: '98XXXXXX12', coverImage: img(2), galleryImages: [img(104), img(105), img(106)], roadAccess: '13 ft road', facingDirection: 'South', utilities: '24/7 water and power backup', landmarks: '10 min from Phewa Lake', isMigVerified: true, isFeatured: true, status: 'approved', createdAt: new Date().toISOString() },
  { id: 'p3', ownerName: 'Rabin Maharjan', migMemberId: 'MIG-1003', title: 'Lalitpur Apartment for Sale', purpose: 'Buy', propertyType: 'Apartment', district: 'Lalitpur', localArea: 'Bhaisepati', price: 18500000, areaSize: 1350, areaUnit: 'Sq Ft', shortDescription: '3BHK premium apartment with city access.', fullDescription: 'Secure apartment unit ideal for MIG families with elevator, backup power, and clubhouse access.', amenities: ['Lift', 'Backup power', 'Gym'], phone: '98XXXXXX13', whatsapp: '98XXXXXX13', coverImage: img(3), galleryImages: [img(107), img(108), img(109)], roadAccess: 'Access via 16 ft road', facingDirection: 'North', utilities: 'Water and internet ready', landmarks: 'Near Mediciti hospital', isMigVerified: true, isFeatured: false, status: 'approved', createdAt: new Date().toISOString() },
  { id: 'p4', ownerName: 'Suman Thapa', migMemberId: 'MIG-1004', title: 'Chitwan Agricultural Land', purpose: 'Sell', propertyType: 'Jagga (Land)', district: 'Chitwan', localArea: 'Bharatpur', price: 8900000, areaSize: 2.5, areaUnit: 'Kattha', shortDescription: 'Fertile land ideal for farming and warehouse.', fullDescription: 'Productive land with road access, suitable for agriculture and long-term investment.', amenities: ['Irrigation nearby', 'Flat land', 'Fenced'], phone: '98XXXXXX14', whatsapp: '98XXXXXX14', coverImage: img(4), galleryImages: [img(110), img(111), img(112)], roadAccess: '12 ft gravel road', facingDirection: 'West', utilities: 'Electricity line available', landmarks: 'Near Narayanghat market', isMigVerified: false, isFeatured: false, status: 'approved', createdAt: new Date().toISOString() },
]

const templateDistricts = ['Bhaktapur', 'Rupandehi', 'Morang', 'Sunsari', 'Jhapa', 'Kavrepalanchok', 'Makwanpur', 'Dang', 'Banke', 'Nawalpur']
const templateTypes: Property['propertyType'][] = ['Commercial', 'Office', 'Room', 'House', 'Apartment', 'Others']
const templatePurpose: Property['purpose'][] = ['Buy', 'Sell', 'Rent']

for (let i = 5; i <= 24; i += 1) {
  const purpose = templatePurpose[i % templatePurpose.length]
  const propertyType = templateTypes[i % templateTypes.length]
  const district = templateDistricts[i % templateDistricts.length]
  seedProperties.push({
    id: `p${i}`,
    ownerName: `MIG Member ${i}`,
    migMemberId: `MIG-${1000 + i}`,
    title: `${district} ${propertyType} ${purpose === 'Rent' ? 'for Rent' : 'for Sale'}`,
    purpose,
    propertyType,
    district,
    localArea: `Area ${i}`,
    price: purpose === 'Rent' ? 30000 + i * 3500 : 5000000 + i * 950000,
    areaSize: propertyType === 'Jagga (Land)' ? 5 + i / 10 : 900 + i * 45,
    areaUnit: propertyType === 'Jagga (Land)' ? 'Aana' : 'Sq Ft',
    shortDescription: `Trusted ${propertyType.toLowerCase()} listing posted by a MIG member.`,
    fullDescription: `Verified community listing in ${district} with practical access, quality surroundings, and direct owner communication for faster decisions.`,
    amenities: ['Parking', 'Water supply', 'Power backup'],
    phone: `98XXXXXX${i}`,
    whatsapp: `98XXXXXX${i}`,
    coverImage: img(i),
    galleryImages: [img(200 + i), img(300 + i), img(400 + i)],
    roadAccess: `${12 + (i % 10)} ft road`,
    facingDirection: ['East', 'West', 'North', 'South'][i % 4],
    utilities: 'Water and electricity available',
    landmarks: `Near key market center ${i}`,
    isMigVerified: i % 2 === 0,
    isFeatured: i % 5 === 0,
    status: 'approved',
    createdAt: new Date().toISOString(),
  })
}
