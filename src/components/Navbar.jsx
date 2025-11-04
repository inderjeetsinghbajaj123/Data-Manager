import React from 'react'


const Navbar = () => {
    return (

        <nav className='bg-black text-white h-fit  '>
            <div className=" mycontainer md:flex justify-between items-center px-2 py-13 h-0 m-0 p-0  ">

                <div className='logo font-bold text-4xl text-center M-6 border-2 '>

                    <span className="text-green-400">&lt;</span>
                    Data
                    <span className='text-green-400'>BASE/&gt;</span>

                </div>
                <div className='flex justify-between items-center m-1 '>

                    <button className='text-white bg-green-500 rounded-full flex items-center px-2 py-1 mx-2 ring-white ring-1 whitespace-nowrap overflow-hidden'>
                        <img className='invert w-9 p-1' src="githublogo.png" alt='githublogo' />
                        <span className='font-bold px-2 '>Github</span>
                    </button>
                    <button className='text-white bg-green-500 rounded-full flex items-center px-2 py-1 mx-2 ring-white ring-1 whitespace-nowrap overflow-hidden'>
                        <img className='invert w-9 p-2' src="linklogo.png" alt='linkendin' />
                        <span className='font-bold px-2'>LinkenDin</span>
                    </button>
                </div>
            </div>

        </nav>
    )
}

export default Navbar
