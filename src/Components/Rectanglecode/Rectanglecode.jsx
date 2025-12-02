import React from 'react'
import imag1 from "../../Images/photo1.jpg"
import imag2 from "../../Images/photo2.jpeg"
import imag3 from "../../Images/photo3.jpeg"
import imag4 from "../../Images/photo4.jpeg"

export default function Rectanglecode({person}) {
  return (
    <>
    <div className=' bg-amber-500 mx-auto w-full sm:w-8/12 rectangle p-4'>
 {person.length>0 ? person.map((obj)=>   <div key={obj.id} className=' flex flex-wrap border-b p-3 gap-2 mt-4'>
        <img className='img-avatar' src={obj.img} alt="person" />
        <div className=' bg'>
            <h4>{obj.length}</h4>
            <h4>{obj.name}</h4>
            <p>{obj.date}</p>
        </div>
    </div>):<h1>لا توجد مواعيد اليوم</h1>}
  
    </div>
    
    </>
  )
}
