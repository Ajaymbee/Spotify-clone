import React from 'react'
import { artist,songs } from '../assets/assets/assets'

const Mainbar = () => {
    return (
    //   mainDiv
    <div className='w-[80%] bg-[#121212] rounded-lg ml-1 mt-15 bg-linear-to-br from-[#4b814f] to-black scroll-smooth h-160' >
        <div className='flex justify-between  '>
            <h1 className='font-bold  text-2xl text-white m-2 ml-4'>Trending songs</h1>
            <h3 className='text-[#777777] font-bold p-1 m-3' >Show all</h3>
        </div>
            
            {/* section 1 */}
        <div className="flex gap-4 m-2 p-2  overflow-x-auto scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
                {songs.map((song) => (
                    <div key={song.id } className="h-70 w-47  shrink-0 snap-center bg-zinc-900 hover:bg-zinc-800 rounded-md transition duration-300  p-1 hover:cursor-pointer">
                        <img src={song.image} alt={song.title} className="w-40 h-45 m-2 rounded-md"/>
                        <h2 className="text-white font-medium mx-2 mt-2">{song.title}</h2>
                        <p  className="text-stone-300 text-sm mx-2">{ song.artist}</p>
                    </div>
                ))}    
        </div>  

            {/* section 2 */}
                <h1 className="text-white font-bold text-2xl py-2 px-6 ">Popular artists</h1>
            
            <div className="flex gap-4 px-4 pb-6 overflow-x-auto scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
                {artist.map((artist) => (
                    <div key={artist.id} className="h-59 w-48 shrink-0 snap-center rounded-md transition duration-300 pl-3 pt-1 hover:cursor-pointer">
                        <img src={artist.image} alt={artist.title} className="w-40 h-40 rounded-full"/>
                        <h2 className="text-white font-medium mx-2 mt-2">{artist.title}</h2>
                        <p  className="text-stone-300 text-sm mx-2">{ artist.artist}</p>
                    </div>
                ))}
        </div>    
    </div>
  )
}

export default Mainbar
