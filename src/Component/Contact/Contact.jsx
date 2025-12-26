import React from 'react'

export default function Contact() {
  return (
    <>
      <div className="text-center">
        <div className=" flex flex-col justify-center items-center text-black">
          <h2 className="text-center uppercase font-extrabold text-4xl">CONTACT CENTER</h2>
          <div className="flex items-center justify-center text-xl text-white-500">
            <hr className="w-40 h-1 mx-auto bg-black border-0 rounded-sm md:my-5"></hr>
            <i className="fa-solid fa-star" />
            <hr className="w-40 h-1 mx-auto bg-black border-0 rounded-sm md:my-5"></hr>
          </div>
        </div>

        <form className="w-100 p-3 mx-auto mt-5 text-left">
          <label htmlFor="userName" className="relative top-0 hidden">userName :{" "}</label>
          <input
            id="userName"
            type="text"
            placeholder="userName"
            name="userName"
            className="form-control border-gray-300 border-bottom py-3 w-100 relative border-b rounded-b-sm h-20"/>
          <label htmlFor="userAge" className="relative top-0 hidden">userAge :{" "}</label>
          <input
            id="userAge"
            type="text"
            placeholder="userAge"
            name="userAge"
            className="form-control border-gray-300 border-bottom py-3 w-100 relative border-b rounded-b-sm  h-20"/>
          <label htmlFor="userEmail" className="relative top-0 hidden">
            userEmail :{" "}
          </label>
          <input
            id="userEmail"
            type="text"
            placeholder="userEmail"
            name="userEmail"
            className="form-control border-gray-300 border-bottom py-3 w-100 relative border-b rounded-b-sm h-20"
          />
          <label htmlFor="userPassword" className="relative top-0 hidden">userPassword :{" "}</label>
          <input
            id="userPassword"
            type="text"
            placeholder="userPassword"
            name="userPassword"
            className="form-control border-0 border-bottom py-3 w-100 relative border-gray-300 border-b rounded-b-sm h-20"/>
          <button
            className="btn mt-4 text-white bg-[#1abc9c] px-4 py-2 rounded-md hover:opacity-80">{" "}send Message{" "}</button>
        </form>
      </div>
    </>
  )
}
