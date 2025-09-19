import React from 'react'
import Navbar from './Navbar'
import { albumsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import { songsData } from '../assets/assets'
import SongItam from './SongItam'

const Displayhome = () => {
  return (
    <>
        <Navbar />
        <div className='mb-4'>
          <h1 className='my-5 font-bold text-2xl'>featured charts</h1>
          <div className='flex overflow-auto'>
              {albumsData.map((item,index)=>(<AlbumItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))} 
          </div>
        </div>
           <div className='mb-4'>
          <h1 className='my-5 font-bold text-2xl'>Todys's biggest hit</h1>
          <div className='flex overflow-auto'>
            {songsData.map((item,index)=>(<SongItam  key={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))}
       </div>
        </div>
    </>
)
}

export default Displayhome