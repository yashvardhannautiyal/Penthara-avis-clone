import React from 'react'

function HeroSection() {
  return (
    <div className='bg-red-900  py-12'>
        {/* heading  */}
        <div className="flex justify-center items-center">
        <div className='text-white pt-12 flex-col justify-center items-center'>
      <h1 className='text-5xl font-bold'>BOOK YOUR CAR RENTAL</h1>
      <p className='text-lg'>Find rental cars, SUVs and premium vehicles at over 10,000 locations worldwide.</p>
    </div>
    </div>

    {/* pickup  */}
    <div className='m-6 bg-white rounded-sm p-6 flex justify-between gap-3'>
        <div>
            <p className='font-bold pb-1'>PICK-UP LOCATION</p>
            <input type="text" className='border px-4 w-xl py-2' placeholder='Enter pick-up location or delivery address' required/>
        </div>
        <div>
            <p className='font-bold pb-1'>PICK-UP DATE & TIME</p>
            <input type="date" className='border px-4 w-xs py-2' placeholder='Enter pick-up location or delivery address' required/>
            <input type="
            " />
        </div>
        <div>
            <p className='font-bold pb-1'>DROP-OFF DATE & TIME</p>
            <input type="text" className='border px-4 w-xs py-2' placeholder='Enter pick-up location or delivery address' required/>
        </div>
    </div>
    </div>
  )
}

export default HeroSection
