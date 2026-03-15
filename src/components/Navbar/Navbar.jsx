import React from 'react'
import { BiPhoneCall } from 'react-icons/bi'

export const Navlinks = [
    {
        id: 1,
        name: "Services",
        link: "#services",
    },
    {
        id: 2,
        name: "About",
        link: "#about",
    },
    {
        id: 3,
        name: "Join",
        link: "#join",
    },
];

const Navbar = () => {
  return (
    <>  
        <nav className="shadow-md w-full bg-black text-white">
            <div className='container mx-auto px-4'>
                <div className='flex items-center justify-between py-4'>
                    <div className='flex items-center gap-2 group'>
                        <BiPhoneCall className='text-2xl text-yellow-500 animate-pulse group-hover:scale-105 duration-300' />
                        <span>+91 1234567890</span>
                    </div>
                    <div><img src="src\assets\logo.png" alt="Logo" className='w-16 sm:w-24 m-2' /></div>
                    <div className='hidden md:block'>
                        <ul className='flex items-center gap-8'>
                            {Navlinks.map(({ id, name, link }) => (
                                <li key={id}>
                                    <a href={link} className='inline-block text-lg font-semibold hover:text-yellow-500 duration-200'>
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    </>
  )
}

export default Navbar