import React from 'react'

export default function Footer() {
  return (
    <>
        <div className="footer w-full">
        <div className="bg-[#2C3E50] w-full p-10 ">
          <div className="card-group m-4 flex gap-4 md:flex md:justify-center md:items-center ">
            <div className="card text-white w-1/3">
              <div className="card-body text-center">
                <h3 className="text-2xl font-bold">LOCATION</h3>
                <p className="leading-10">2215 John Daniel Drive</p>
                <p className="line">Clark, MO 65243</p>
              </div>
            </div>
            <div className="card text-white w-1/3">
              <div className="card-body text-center">
                <h3 className="text-2xl font-bold">AROUND THE WEB</h3>
                <div className="icons leading-20">
                  <i className="fa-brands fa-facebook mx-1 text-3xl"></i>
                  <i className="fa-brands fa-twitter mx-1 text-3xl"></i>
                  <i className="fa-brands fa-linkedin-in mx-1  text-3xl"></i>
                  <i className="fa-solid fa-globe mx-1 text-3xl"></i>
                </div>
              </div>
            </div>
            <div className="card text-white w-1/3">
              <div className="card-body text-center">
                <h3 className="text-2xl font-bold leading-10">
                  ABOUT FREELANCER
                </h3>
                <p>
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className=" bg-black text-center text-white h-16 align-middle flex items-center justify-center max-w-full">
          <p>Copyright © Your Website 2021</p>
        </div>
      </div>
    </>
  )
}
