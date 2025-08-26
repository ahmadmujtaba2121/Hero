import { useState } from "react"
import { Menu, X } from "lucide-react" // npm i lucide-react

function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className=" select-none w-full fixed top-0 z-50 bg-gradient-to-r from-midnightBlue to-richCharcoal backdrop-blur-xl shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Glassy container wrapping logo + links */}
                <div className="flex items-center justify-between w-full bg-white/10 backdrop-blur-md rounded-full shadow-lg px-6 py-3 border border-white/20">
                    {/* Logo */}
                    <h1 className="text-2xl font-bold tracking-wide text-white drop-shadow-md cursor-pointer">
                        MyBrand
                    </h1>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex space-x-6 text-lg font-medium">
                        <li>
                            <a
                                href="#home"
                                className="relative px-3 py-2 cursor-pointer transition-all duration-300 text-white/90 hover:text-white
                           after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                           after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                           hover:after:w-full"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                href="#products"
                                className="relative px-3 py-2 cursor-pointer transition-all duration-300 text-white/90 hover:text-white
                           after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                           after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                           hover:after:w-full"
                            >
                                Products
                            </a>
                        </li>
                        <li>
                            <a
                                href="#about"
                                className="relative px-3 py-2 cursor-pointer transition-all duration-300 text-white/90 hover:text-white
                           after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                           after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                           hover:after:w-full"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="#contact"
                                className="relative px-3 py-2 cursor-pointer transition-all duration-300 text-white/90 hover:text-white
                           after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                           after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                           hover:after:w-full"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {open && (
                <div className="md:hidden mt-2 px-6">
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl py-4 text-center space-y-4 border border-white/20">
                        <a
                            href="#home"
                            className="block text-lg font-medium text-white/90 hover:text-white cursor-pointer transition-all duration-300 relative
                         after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:-translate-x-1/2
                         after:w-0 after:h-[2px] after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                         hover:after:w-1/2"
                        >
                            Home
                        </a>
                        <a
                            href="#products"
                            className="block text-lg font-medium text-white/90 hover:text-white cursor-pointer transition-all duration-300 relative
                         after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:-translate-x-1/2
                         after:w-0 after:h-[2px] after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                         hover:after:w-1/2"
                        >
                            Products
                        </a>
                        <a
                            href="#about"
                            className="block text-lg font-medium text-white/90 hover:text-white cursor-pointer transition-all duration-300 relative
                         after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:-translate-x-1/2
                         after:w-0 after:h-[2px] after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                         hover:after:w-1/2"
                        >
                            About
                        </a>
                        <a
                            href="#contact"
                            className="block text-lg font-medium text-white/90 hover:text-white cursor-pointer transition-all duration-300 relative
                         after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:-translate-x-1/2
                         after:w-0 after:h-[2px] after:bg-[#E5890A] after:rounded-full after:transition-all after:duration-300
                         hover:after:w-1/2"
                        >
                            Contact
                        </a>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
