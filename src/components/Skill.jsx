export default function Skill({skill}){
    return (
        <div  className="flex flex-col gap-2 mt-10">
              <h1 className="text-3xl">{skill.name}</h1>
              <div className="flex justify-between">
                <p className="text-gray-300">
                {skill.description}
                </p>
                <span>{skill.percentage}%</span>
              </div>
              <div className="bg-blue-900 rounded-2xl">
                <div style={{ width: `${skill.percentage}%` }} className="bg-blue-700 rounded-2xl h-4">
                    
                </div>
              </div>
            </div>
    )
}