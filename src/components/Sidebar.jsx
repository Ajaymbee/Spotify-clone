import React from 'react'

const Sidebar = () => {
    return (
    //  mainDiv 
    <div className='bg-[#121212] w-1/4 h-full rounded-lg mt-15 '>
            {/* section for top part  */}
            <div>
                <div className=' flex justify-between p-3 '>
                    <h3 className='font-bold  text-white '>Your Library</h3>
                    <h1 className='font-light text-white'>+</h1>
                </div>

                <div className='pt-5'>
                    <div className='bg-[#282828] p-3 m-2 rounded-md '>
                        <h1 className='font-bold  text-white mb-1'>Create your first playlist</h1>
                        <h2 className='  text-white  mb-4'>It's easy,we'll help you</h2>
                        <button className="bg-white rounded-full  px-3 py-1 font-semibold hover:scale-105 transition">Create playlist</button>
                    </div>
                    
                    <div className='bg-[#282828] p-3 m-2 rounded-md'>
                        <h1 className='font-bold  text-white mb-1'>Let's find some podcasts to follow</h1>
                        <h2 className='  text-white mb-4'>We'll keep you updated on new episodes</h2>
                        <button className="bg-white rounded-full px-3 py-1 font-semibold hover:scale-105 transition">Browse podcasts</button>
                    </div>
                    <div>

                    </div>
                </div>
            </div>
            {/* end of top part */}


            {/* bottom part of sidebar */}
            <div className='mt-30 ml-2'>
                <div className='flex gap-2'>
                    <h4 className='text-[#777777] text-xs'>Legal</h4>
                    <h4 className='text-[#777777] text-xs'>Safety&Privcycenter</h4>
                    <h4 className='text-[#777777] text-xs'>PrivacyPolicy</h4>
                </div>
                <div className='flex gap-3'>
                    <h4 className='text-[#777777] text-xs'>Cookies</h4>
                    <h4 className='text-[#777777] text-xs'>About</h4>
                    <h4 className='text-[#777777] text-xs'>Ads</h4>
                </div>
                <div >
                    <h4 className='text-[#777777] text-xs'>Accessibility</h4>
                </div>
                <h4 className='text-white underline mt-3'>Cookies</h4>

                <button className="bg-transparent border  text-white rounded-full px-3 py-1 font-semibold hover:scale-105 transition mt-2 ">English</button>

            </div>

    </div>
    
    )
}

export default Sidebar
