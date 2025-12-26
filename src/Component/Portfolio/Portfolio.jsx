import React from "react";

export default function Portfolio() {
  return (
    <>
    <div className="portfolio">
      <div className=" flex flex-col justify-center items-center pt-30">
        <h1 className="text-4xl font-bold mb-4">PORTFOLIO COPONENT</h1>
        <div className="flex items-center justify-center mt-2 mb-5 text-xl text-white-500">
          <hr className="w-40 h-1 mx-auto bg-black rounded-sm md:my-3"></hr>
          <i className="fa-solid fa-star" />
          <hr className="w-40 h-1 mx-auto bg-black rounded-sm md:my-3"></hr>
        </div>
      </div>

      <div className="min-width-0 container my-1 px-1 py-10 ">
        <div className=" gap-1 max-w-6xl mx-auto flex flex-wrap">
          <div className="w-95">
            <div className="group rounded-2xl overflow-hidden relative ">
              <img
                className="w-100"
                src="./src/assets/poert1.png"
                alt="Portfolio one"
              />
              <div className="hidden group-hover:flex opacity-70 absolute start-0 w-100 top-0 h-100 bg-emerald-400 justify-center items-center">
                <i className=" text-white fa-solid fa-plus fa-6x"></i>
              </div>
            </div>
          </div>

          <div className="w-95">
            <div className="group rounded-2xl overflow-hidden relative ">
              <img
                className="w-100"
                src="./src/assets/port2.png"
                alt="Portfolio one"
              />
              <div className="hidden group-hover:flex opacity-80 absolute start-0 w-100 top-0 h-100 bg-emerald-400 justify-center items-center">
                <i className=" text-white fa-solid fa-plus fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="w-95">
            <div className="group rounded-2xl overflow-hidden relative ">
              <img
                className="w-100"
                src="./src/assets/port3.png"
                alt="Portfolio one"
              />
              <div className="hidden group-hover:flex opacity-80 absolute start-0 w-100 top-0 h-100 bg-emerald-400 justify-center items-center">
                <i className=" text-white fa-solid fa-plus fa-6x"></i>
              </div>
            </div>
          </div>

          <div className="w-95">
            <div className="group rounded-2xl overflow-hidden relative ">
              <img
                className="w-100"
                src="./src/assets/poert1.png"
                alt="Portfolio one"
              />
              <div className="hidden group-hover:flex opacity-70 absolute start-0 w-100 top-0 h-100 bg-emerald-400 justify-center items-center">
                <i className=" text-white fa-solid fa-plus fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="w-95">
            <div className="group rounded-2xl overflow-hidden relative ">
              <img
                className="w-100"
                src="./src/assets/port2.png"
                alt="Portfolio one"
              />
              <div className="hidden group-hover:flex opacity-80 absolute start-0 w-100 top-0 h-100 bg-emerald-400 justify-center items-center">
                <i className=" text-white fa-solid fa-plus fa-6x"></i>
              </div>
            </div>
          </div>
          <div className="w-95">
            <div className="group rounded-2xl overflow-hidden relative ">
              <img
                className="w-100"
                src="./src/assets/port3.png"
                alt="Portfolio one"
              />
              <div className="hidden group-hover:flex opacity-80 absolute start-0 w-100 top-0 h-100 bg-emerald-400 justify-center items-center">
                <i className=" text-white fa-solid fa-plus fa-6x"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>


      
    </>
  );
}
