import React from 'react'

export default function Episodes() {
  return (
  <div className='bg-[#000000] rounded-4xl p-10 flex justify-between'>
            <div>
              <img src={episode.img} alt={episode.title} />
            </div> 
            <div className='w-194.5'>
              <p className='bg-[#191919] rounded-md mb-[28px] w-[73px] text-center'>{episode.type}</p>
              <p className='text-[#118DA8]'>Episode {episode.episodeNumber}</p>
              <h2 className='text-[64px] mb-[28px]'>{episode.title}</h2>
              <p className='text-[#FFFFFFB2] mb-[18px]'>{episode.description}</p>
              <button>View Episodes Details</button>
            </div>    
          </div>
  )
}
