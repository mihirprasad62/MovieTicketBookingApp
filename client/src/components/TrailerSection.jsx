import React, { useEffect, useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from 'react-player'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'

const TrailerSection = () => {
    // State for trailer data 
    const [currentTrailer,setCurrentTrailer]=useState(dummyTrailers[0])
    useEffect(()=>{
      console.log(ReactPlayer.canPlay(currentTrailer.videoUrl))
    })
   
  return (
    <>
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
        {/* title  */}
        <p className='text-gray-300 font-medium text-lg max-w-240'>Trailers</p>

        {/* Video Player  */}
        <div className="relative mt-5 flex justify-center">
        <BlurCircle top="-100px" right="-100px" className="z-0" />
        <ReactPlayer
          url={currentTrailer.videoUrl}
          controls
          playing
          muted
          width="960px"
          height="540px"
          className="z-10 relative"
          config={{
            youtube: {
              playerVars: {
                autoplay: 1,
                mute: 1,
                rel: 0,
                modestbranding: 1,
              },
            },
          }}
        />
      </div>
          {/* featured trailer  */}
        <div className='group grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto'>
          {dummyTrailers.map((trailer)=>(
            <div onClick={()=>setCurrentTrailer(trailer)} key={trailer.image} className='relative group-hover:not-hover:opacity-50 hover:-translate-y-1 duration-300 transition max-md:h-60 md:max-h-60 cursor-pointer'>
              <img src={trailer.image} className='rounded-lg w-full h-full object-cover brightness-75' alt="trailer" />
              <PlayCircleIcon strokeWidth={1.6} className='absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2 '/>
            </div>
          ))}
        </div>
    </div>
    </>
  
  )
}

export default TrailerSection