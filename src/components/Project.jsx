
import photo from "../assets/profile.avif"
import "./css/project.css"
export default function Project({project}) {
  return (
    <div className="project-card p-2 bg-blue-900 rounded mb-2 mx-auto">
      <img src={photo} width={300} height={150} className="m-auto rounded" />
      <h1 className="mt-3 ml-2 text-2xl cursor-pointer">{project.name}</h1>
      {/* <h3 className="mt-3 text-xl">Skills</h3>    */}
      <div className="mt-8 flex flex-wrap gap-2">
        {
            project.skills.map(skill => <span className="p-2 rounded-3xl bg-blue-950">{skill}</span>)
        }
      </div>
    </div>
  );
}
