import React from 'react'

export default function About() {
  return (
    <>
      <div className="text-center">
        <div className=" h-screen flex flex-col justify-center items-center bg-[#1ABC9C] text-white">
          <h2 className="text-center font-bold text-4xl">ABOUT COMPONENT</h2>
          <div className="flex items-center justify-center mt-2 mb-5 text-xl text-white-500">
            <hr className="w-40 h-1 mx-auto bg-white border-0 rounded-sm md:my-3"></hr>
            <i className="fa-solid fa-star" />
            <hr className="w-40 h-1 mx-auto bg-white border-0 rounded-sm md:my-3"></hr>
          </div>

          <div className="flex flex-wrap relative text-left max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="w-1/2">
                <p>{" "}
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.{" "}
                </p>
              </div>
              <div className="w-1/2  pe-5">
                <p>{" "}
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
