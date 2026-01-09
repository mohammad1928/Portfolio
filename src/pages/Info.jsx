import { Link } from "react-router-dom";
import photo from "../assets/portfolio_image.png";
import Project from "../components/Project";
import { useState } from "react";
import Skill from "../components/Skill";
import { FaGithub, FaLinkedin, FaMailBulk, FaWhatsapp } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
export default function Info() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Personal Assistant",
      skills: ["HTML", "CSS", "JS", "PHP", "LARAVEL", "TAILWIND"],
    },
    {
      id: 1,
      name: "Personal Assistant",
      skills: ["HTML", "CSS", "JS", "PHP", "LARAVEL", "TAILWIND"],
    },
    {
      id: 1,
      name: "Personal Assistant",
      skills: ["HTML", "CSS", "JS", "PHP", "LARAVEL", "TAILWIND"],
    },
    {
      id: 1,
      name: "Personal Assistant",
      skills: ["HTML", "CSS", "JS", "PHP", "LARAVEL", "TAILWIND"],
    },
    {
      id: 1,
      name: "Personal Assistant",
      skills: ["HTML", "CSS", "JS", "PHP", "LARAVEL", "TAILWIND"],
    },
    {
      id: 1,
      name: "Personal Assistant",
      skills: ["HTML", "CSS", "JS", "PHP", "LARAVEL", "TAILWIND"],
    },
  ]);

  const [skills, setSkills] = useState([
    {
      id: 1,
      name: "HTML",
      description:"building dynamic and responsive user interfaces",
      percentage: 90,
      type: "frontend",
    },
    {
      id: 2,
      name: "CSS",
      description:"building dynamic and responsive user interfaces",
      percentage: 85,
      type: "frontend",
    },
    {
      id: 3,
      name: "JS",
      description:"building dynamic and responsive user interfaces",
      percentage: 80,
      type: "frontend",
    },
    {
      id: 4,
      name: "React JS",
      description:"building dynamic and responsive user interfaces",
      percentage: 75,
      type: "frontend",
    },
      {
      id: 5,
      name: "PHP",
      description:"building dynamic and responsive user interfaces",
      percentage: 80,
      type: "backend",
    },
      {
      id: 6,
      name: "Laravel",
      description:"building dynamic and responsive user interfaces",
      percentage: 85,
      type: "backend",
    },
      {
      id: 7,
      name: "Git",
      description:"building dynamic and responsive user interfaces",
      percentage: 50,
      type: "devtools",
    },
  ]);

  return (
    // Here we gonna add animation second change
    // change the main color for home page
    <div>
      <section id="info" className="flex flex-col md:flex-row justify-around items-center pt-30">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold">
            Hi I'm Mohammad, A <br /> React Developer
          </h1>
          <p className="text-gray-300 mt-3 text-lg">
            Build intuitive and performant web experience
          </p>
          <div className="mt-9">
            <Link className="bg-blue-800 p-4 mt-9 rounded-sm mr-3">
              Hire Me
            </Link>
            <Link to={"/#project"} className="bg-gray-600 p-4 mt-9 rounded-sm">
              View Projects
            </Link>
          </div>
        </div>
        <div className="mt-10">
          <img src={photo} width={500} height={300} className="rounded-xl size-100 lg:size-150" />
        </div>  
      </section>
      <section id="projects" className="mx-5 md:mx-40 mt-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">My Work</h1>
        <p className="text-gray-300 mt-3 text-lg">
          A selection of my projects, I am passionate about building modern web
          experience.
        </p>
        <div className="mt-8 flex gap-2">
          <button className="px-5 py-2 rounded cursor-pointer hover:opacity-75 bg-white text-blue-950">
            All
          </button>
          <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
            Web Apps
          </button>
          <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
            Mobile Apps
          </button>
          <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
            UI/UX
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1">
          {projects.map((project) => (
            <Project key={project.id} project={project} />
          ))}
        </div>
      </section>
      <section className="mt-20 mx-5 md:mx-40" id="skills">
        <h1 className="text-3xl md:text-5xl lg:text-6xl">My Technical Toolkit</h1>
        <p className="text-gray-300 text-lg mt-3">
          My showcase of my technical expertise in frontend, backend, developer
          tools.
        </p>
        <h1 className="mt-10 text-4xl">Frontend</h1>
        <hr />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skills.map((skill) => (
            skill.type==="frontend" ? <Skill skill={skill} key={skill.id} /> : null
          ))}
        </div>

        <h1 className="mt-10 text-4xl">Backend</h1>
        <hr />
        <div className="grid grid-cols-2 gap-5">
          {skills.map((skill) => (
            skill.type==="backend" ? <Skill skill={skill} key={skill.id} /> : null
          ))}
        </div>


        <h1 className="mt-10 text-4xl">Developer Tools</h1>
        <hr />
        <div className="grid grid-cols-2 gap-5">
          {skills.map((skill) => (
            skill.type==="devtools" ? <Skill skill={skill} key={skill.id} /> : null
          ))}
        </div>
      </section>

      <section className="mt-20 mx-5 md:mx-40" id="contact">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">Let's build something together</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 mt-15">
            <form>
               <div className="grid grid-cols-2 gap-2">
                 <div className="flex flex-col gap-1">
                    <label>Name</label>
                    <input type="text" placeholder="Enter your name" className="bg-blue-900 rounded p-5" />
                </div>
                <div className="flex flex-col gap-1 ">
                    <label>Email</label>
                    <input type="email" placeholder="Enter your email" className="bg-blue-900 rounded p-5" />
                </div>
               </div>

                <div className="flex flex-col gap-1 mt-5">
                    <label>Message</label>
                    <textarea type="text" placeholder="Enter your Message" className="bg-blue-900 rounded p-5" ></textarea>
                </div>
                
                <button type="submit" className="mt-5 bg-blue-900 p-4 px-10 rounded cursor-pointer">Submit</button>

            </form>
            <div className="pl-20 flex flex-col mx-auto">
                <h1 className="text-3xl font-bold mt-10 md:mt-0">Connect with me</h1>
                <ul className="mt-5 flex flex-col gap-3">
                    <li className="text-xl flex items-center gap-1"><FaLinkedin/>LinkedIn</li>
                    <li className="text-xl flex items-center gap-1"><FaGithub />Github</li>
                    <li className="text-xl flex items-center gap-1"><CiMail />Email</li>
                    <li className="text-xl flex items-center gap-1"><FaWhatsapp />Whatsapp</li>
                </ul>
            </div>
          </div>

      </section>
    </div>
  );
}
