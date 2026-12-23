import {canDonate} from './blood'

export function distanceKm(a,b){
  if(!a || !b || a.lat == null || a.lng == null || b.lat == null || b.lng == null) return Infinity
  const rad=v=>v*Math.PI/180
  const dLat=rad(b.lat-a.lat), dLng=rad(b.lng-a.lng)
  const x=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2
  return 6371*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))
}

export function matchDonors({blood,location,radius=10,donors=[]}){
  return donors
    .filter(d=>d.available && d.notificationsEnabled && canDonate(d.blood,blood))
    .map(d=>({...d,calculatedDistance:location?distanceKm(location,d):d.distance}))
    .filter(d=>d.calculatedDistance<=radius)
    .sort((a,b)=>a.calculatedDistance-b.calculatedDistance)
}

export function getExpansionRadius({blood,location,donors=[],start=10}){
  const steps=[start,20,30,50]
  for(const radius of steps){
    if(matchDonors({blood,location,radius,donors}).length>0) return radius
  }
  return 50
}
