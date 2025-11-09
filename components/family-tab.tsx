"use client"

import { Card } from "@/components/ui/card"
// import { Heart, MessageSquare, Phone } from "lucide-react"

interface FamilyTabProps {
  userMode: "parent" | "child"
}

export function FamilyTab({ userMode }: FamilyTabProps) {
  const familyMembers = [
    {
      name: "Ted Wheeler",
      role: "Dad",
      color: "bg-blue-100",
      borderColor: "border-blue-400",
      textColor: "text-blue-800",
      accentColor: "bg-blue-500",
      description: "Head of the Wheeler family",
      interests: ["Baseball", "News", "BBQ"]
    },
    {
      name: "Karen Wheeler",
      role: "Mom",
      color: "bg-purple-100",
      borderColor: "border-purple-400",
      textColor: "text-purple-800",
      accentColor: "bg-purple-500",
      description: "Caring mother and homemaker",
      interests: ["Cooking", "Reading", "Gardening"]
    },
    {
      name: "Nancy Wheeler",
      role: "Daughter",
      color: "bg-pink-100",
      borderColor: "border-pink-400",
      textColor: "text-pink-800",
      accentColor: "bg-pink-500",
      description: "Smart and determined teenager",
      interests: ["Photography", "Journalism", "Music"]
    },
    {
      name: "Mike Wheeler",
      role: "Son",
      color: "bg-green-100",
      borderColor: "border-green-400",
      textColor: "text-green-800",
      accentColor: "bg-green-500",
      description: "Creative and adventurous kid",
      interests: ["D&D", "Science", "Biking"]
    }
  ]

  return (
    <div className="container p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">The Wheeler Family</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {familyMembers.map((member) => (
          <Card
            key={member.name}
            className={`p-6 ${member.color} border-2 ${member.borderColor} transform transition-all duration-300 hover:scale-105 hover:shadow-lg`}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-full ${member.color} ${member.borderColor} border-2 flex items-center justify-center mb-4`}>
                <span className={`text-2xl font-bold ${member.textColor}`}>
                  {member.name.charAt(0)}
                </span>
              </div>
              <h3 className={`text-xl font-bold mb-1 ${member.textColor}`}>{member.name}</h3>
              <p className={`text-lg font-medium mb-2 ${member.textColor}`}>{member.role}</p>
              <p className={`text-sm ${member.textColor} opacity-80 mb-4`}>{member.description}</p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {member.interests.map((interest) => (
                  <span
                    key={interest}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${member.accentColor} text-white`}
                  >
                    {interest}
                  </span>
                ))}
              </div>

              {/* <div className="flex gap-3 mt-2">
                <button className={`p-2 rounded-full ${member.color} ${member.borderColor} hover:opacity-80 transition-opacity`}>
                  <MessageSquare className={`w-5 h-5 ${member.textColor}`} />
                </button>
                <button className={`p-2 rounded-full ${member.color} ${member.borderColor} hover:opacity-80 transition-opacity`}>
                  <Phone className={`w-5 h-5 ${member.textColor}`} />
                </button>
                <button className={`p-2 rounded-full ${member.color} ${member.borderColor} hover:opacity-80 transition-opacity`}>
                  <Heart className={`w-5 h-5 ${member.textColor}`} />
                </button>
              </div> */}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
