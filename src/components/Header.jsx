import { useEffect, useState } from "react";
import { MdMenuOpen } from "react-icons/md";
import { TiThMenu } from "react-icons/ti";
import { Link } from "react-router-dom";

export default function Header() {
  const [showMenue, setSHowMenue] = useState(true);
    useEffect(() => {
        window.addEventListener('resize',() => {
                if(window.innerWidth > 770)
                    setSHowMenue(true);
                else
                    setSHowMenue(false);
        })
    },[])
  return (
    <header className="bg-blue-950 py-5 px-5 flex flex-col md:flex-row justify-around items-center w-full border-b-blue-900 border-b-2">
      <div className="flex justify-between items-center w-full">
        <Link className="text-white text-3xl md:mb-0" to={"/"}>
          Mohammad Dev
        </Link>
        <button
          className="md:hidden"
          onClick={() => setSHowMenue((pref) => !pref)}
        >
          {showMenue ? (
            <MdMenuOpen className="text-white transition-all" size={30} />
          ) : (
            <TiThMenu className="text-white transition-all" size={30} />
          )}
        </button>
      </div>
      <ul
        className={`list-none flex flex-col md:flex-row justify-between gap-3 mt-10 md:mt-0 transition-all ${
          showMenue
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none max-h-0"
        }`}
      >
        <li className="text-white font-black curser-pointer">
          <a href={"/#info"}>Home</a>
        </li>
        <li className="text-white curser-pointer">
          <a href={"/#projects"}>Projects</a>
        </li>
        <li className="text-white curser-pointer">
          <a href={"/#skills"}>Skills</a>
        </li>
        <li className="text-white curser-pointer">
          <a href={"/#contact"}>Contact</a>
        </li>
        <li className="text-white curser-pointer">
          <Link to={"/blog"}>Blog</Link>
        </li>
      </ul>
    </header>
  );
}
