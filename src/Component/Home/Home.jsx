import React from 'react'

export default function Home() {
  return (
    <>
      <div className="text-center">
        <div className=" h-screen flex flex-col justify-center items-center bg-[#1ABC9C] text-white">
            <div className="w-40 h-40 rounded-b-full bg-[url('./src/assets/avataaars.svg')] bg-cover bg-no-repeat"></div>
          <h2 className="text-center uppercase font-extrabold text-4xl">start Framework</h2>
          <div className="flex items-center justify-center mt-5 mb-5 text-xl text-white-500">
            <hr className="w-40 h-1 mx-auto bg-white border-0 rounded-sm md:my-10"></hr>
            <i className="fa-solid fa-star" />
            <hr className="w-40 h-1 mx-auto bg-white border-0 rounded-sm md:my-10"></hr>
          </div>
          

          <div>Graphic Artist - Web Designer - Illustrator</div>
        </div>
      </div>
    </>
  )
}
