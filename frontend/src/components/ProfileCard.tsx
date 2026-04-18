import React from 'react'
import { Heart, MapPin, Briefcase, GraduationCap } from 'lucide-react'
import { Button } from './ui/button'

interface Props { name:string; age:number; location:string; profession:string; education:string; imageUrl:string }

export const ProfileCard = ({name,age,location,profession,education,imageUrl}:Props) => {
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <div className="h-56 bg-gray-200">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">{name}</h3>
            <p className="text-sm text-gray-500">{age} years</p>
          </div>
          <Button variant="ghost"><Heart className="w-4 h-4" /></Button>
        </div>
        <div className="mt-3 space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4" />{location}</div>
          <div className="flex items-center gap-2"><Briefcase className="w-4 h-4" />{profession}</div>
          <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4" />{education}</div>
        </div>
        <div className="mt-4"><Button className="w-full">View Full Profile</Button></div>
      </div>
    </div>
  )
}
export default ProfileCard
