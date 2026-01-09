import { Link } from "react-router-dom";

export default function Footer(){
    return (
        <footer className="bg-blue-950 py-5 px-5 flex justify-around items-center">
            <Link className="text-white text-sm md:text-3xl">Made with love by Eng.Mhammad Al-Mahmoud</Link>
        </footer>   
    )
}