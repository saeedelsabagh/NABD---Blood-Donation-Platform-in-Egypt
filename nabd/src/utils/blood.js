const compatibility={
 'O-':['O-'], 'O+':['O-','O+'], 'A-':['O-','A-'], 'A+':['O-','O+','A-','A+'],
 'B-':['O-','B-'], 'B+':['O-','O+','B-','B+'], 'AB-':['O-','A-','B-','AB-'], 'AB+':['O-','O+','A-','A+','B-','B+','AB-','AB+']
}
export const bloodTypes=Object.keys(compatibility)
export const compatibleDonors=(type)=>compatibility[type]||[]
export const canDonate=(donor,recipient)=>compatibility[recipient]?.includes(donor)||false
