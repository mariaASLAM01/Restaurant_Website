import React from 'react'
import i from "../assets/whoweare.png";
const Contact = () => {
  return (
    <>
       <section className="min-h-screen bg-[#f8faf0] flex items-center " id="about">
      <div className="max-w-6xl mx-auto w-full px-6 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-light text-gray-800">
              ABOUT US
            </h2>

            <p className="text-xs md:text-sm font-medium mt-1 text-gray-700">
              The only thing we're serious about is food.
            </p>

            <p className="text-xs md:text-sm leading-6 text-gray-600 max-w-md mt-12">
              Fusce quam praesent enim. Arcu ornare maecenas
              mauris tellus ut mollis. Laoreet enim amet donec nulla
              risus erat sed. Scelerisque ac cum nulla maecenas
              etiam augue justo amet. Fermentum ac viverra
              tincidunt neque, tristique duis nunc lacus quam.
              Pharetra, in pharetra
            </p>

            <button className="mt-10 border border-gray-700 rounded-full px-4 py-2 text-xs flex items-center gap-3 hover:bg-black hover:text-white transition">
              Explore Menu
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center">
                →
              </span>
            </button>
          </div>

          {/* Right Image */}
          <div className="order-1 md:order-2 flex justify-center">
            <img
              src={i}
              alt="Fresh food bowl"
              className="w-72 h-72 md:w-[420px] md:h-[420px] object-cover rounded-full"
            />
          </div>

        </div>

      </div>
    </section>
    </>
  )
}

export default Contact
