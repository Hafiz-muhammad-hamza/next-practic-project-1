"use client"
import Link from "next/link";
import "./nav.module.css";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathName = usePathname()
    return (
        <nav className="navbar">
            <Link href="/" className="logo">
                <img src="/favicon.ico" alt="Logo" />
                <span>My Practice Project 1</span>
            </Link>

            <ul className="navLinks">
                <li><Link href="/" className = {pathName == "/" ? "text-blue-500" : ""}>Home</Link></li>
                <li><Link href="/destination" className = {pathName == "/destination" ? "text-blue-500" : ""}>Destination</Link></li>
                <li><Link href="/about" className = {pathName == "/about" ? "text-blue-500" : ""}>About Us</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;
