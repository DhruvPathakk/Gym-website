import React from 'react'
import Bannerimg from '../../assets/hero.jpg'

const BgStyle = {
    backgroundImage: `url(${Bannerimg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    height: "100%",
    width: "100%",
}

const Hero = () => {
  return (
    <div style={BgStyle} className='bg-gray-900 duration-200'>
       <div className='bg-black/50 duration-200'>
            <div className='container min-h-[620px] flex items-center'>
            <div data-aos="fade-up" className='w-full md:w-[550px] mx-auto text-center space-y-5'>
                <p className='text-yellow-500 text-2xl font-semibold'>Start Your Fitness Journey Today!</p>
                <h1 className='text-5xl md:text-7xl font-bold text-white'>Your Fitness Journey Begins</h1>
                <p className='text-lg text-white'>"The body achieves what the mind believes."</p>
                <button data-aos="fade-up" className='bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded cursor-pointer'>Get Started</button>
            </div>
        </div>
       </div>
    </div>
  )
}

export default Hero