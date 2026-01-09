import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout(){
    return (
        <>
            <Header />
            <main className="bg-blue-950 text-white">
                <Outlet />
            </main>
            <Footer />
        </>
    )
}