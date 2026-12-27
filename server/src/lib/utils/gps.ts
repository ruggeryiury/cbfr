export interface CoordinatesObject {
	lat: number
	lon: number
}

export interface DistanceResults {
	distance: number
	roundedDistance: string
	radiusMeters: number
	isWithinRadius: boolean
}

export const calculateDistanceFromPoints = (place: CoordinatesObject, user: CoordinatesObject, radiusMeters: number = 20): DistanceResults => {
	const EARTH_RADIUS_METERS = 6_371_000

	const toRadians = (degrees: number): number => degrees * (Math.PI / 180)

	const lat1 = toRadians(place.lat)
	const lat2 = toRadians(user.lat)

	const deltaLat = toRadians(user.lat - place.lat)
	const deltaLon = toRadians(user.lon - place.lon)

	const a = Math.sin(deltaLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2

	const centralAngle = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

	const distance = EARTH_RADIUS_METERS * centralAngle
	const roundedDis = distance.toFixed(2)

	return {
		distance,
		roundedDistance: roundedDis.endsWith('.00') ? roundedDis.slice(0, -3) : roundedDis,
		radiusMeters,
		isWithinRadius: distance <= radiusMeters,
	}
}
