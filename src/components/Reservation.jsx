import React from "react";
import go from "../assets/go.PNG"

const Reservation = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-[#fff8fc] to-[#ffe9df]" id="reservation">
      
      {/* Main Section */}
      <div className="mx-auto flex min-h-[600px] max-w-7xl flex-col items-center justify-center gap-12 px-6 py-16 md:flex-row md:gap-16 lg:px-12">

        {/* Food Image */}
        <div className="flex w-full justify-center md:w-1/2">
          <img
            src={go}
            alt="Fresh Salad"
            className="w-[280px]  object-contain drop-shadow-2xl sm:w-[350px] md:w-[400px]  lg:w-[450px]"
          />
        </div>

        {/* Reservation Form */}
        <div className="w-full  max-w-[380px] md:w-1/2">
          <div
            className="bg-white px-7 py-8 shadow-[0_0_25px_rgba(180,100,200,0.25)]
            sm:px-10 sm:py-10"
          >
            {/* Heading */}
            <div className="mb-7 text-center">
              <h2 className="text-2xl font-light uppercase tracking-wide text-gray-700 sm:text-3xl">
                Make a Reservation
              </h2>

              <p className="mt-1 text-[10px] text-gray-500">
                For Further Questions, Please Call
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5">

              {/* Name */}
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="mb-1 block text-[9px] text-gray-500">
                    First Name
                  </label>

                  <input
                    type="text"
                    className="w-full border-b border-gray-400 bg-transparent
                    px-0 py-2 text-xs outline-none
                    focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[9px] text-gray-500">
                    Last Name
                  </label>

                  <input
                    type="text"
                    className="w-full border-b border-gray-400 bg-transparent
                    px-0 py-2 text-xs outline-none
                    focus:border-black"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="mb-1 block text-[9px] text-gray-500">
                    Date
                  </label>

                  <input
                    type="date"
                    className="w-full border-b border-gray-400 bg-transparent
                    px-0 py-2 text-xs outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[9px] text-gray-500">
                    Time
                  </label>

                  <input
                    type="time"
                    className="w-full border-b border-gray-400 bg-transparent
                    px-0 py-2 text-xs outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-1 block text-[9px] text-gray-500">
                  Email
                </label>

                <input
                  type="email"
                  className="w-full border-b border-gray-400 bg-transparent
                  px-0 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              {/* Guests */}
              <div>
                <label className="mb-1 block text-[9px] text-gray-500">
                  Guests
                </label>

                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="w-full border-b border-gray-400 bg-transparent
                  px-0 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              {/* Button */}
              <div className="flex justify-center pt-3">
                <button
                  type="submit"
                  className="rounded-full border border-gray-500 px-7 py-2
                  text-[9px] uppercase tracking-wide text-gray-700
                  transition duration-300 hover:bg-black hover:text-white"
                >
                  Reserve Now
                  <span className="ml-2">●</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-[#f8fbed] px-6 py-4">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col gap-3 text-[9px] text-gray-700 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-medium uppercase">
              NOMAN
            </h3>

            <div className="text-left sm:text-right">
              <p>
                NAZIMABAD NO.1 Karachi, Pakistan
              </p>
              <p>
                Open: 05:00 PM - 12:00 AM
              </p>
            </div>
          </div>

          <div className="my-3 h-px bg-gray-800" />

          <div className="flex flex-col gap-2 text-[9px] text-gray-600 sm:flex-row sm:justify-between">
            <p>
              Developed By MUHAMMAD NOMAN
            </p>

            <p>
              © All Rights Reserved By NOMAN.
            </p>
          </div>

        </div>
      </footer>
    </section>
  );
};

export default Reservation;