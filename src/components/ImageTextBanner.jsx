import i from "../assets/r.jpg"
const ImageTextBanner = () => {
  return (
    <section className="relative h-[500px] w-full overflow-hidden sm:h-[600px] lg:h-[700px]">
      {/* Background Image */}
      <img
        src={i}
        alt="i"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Text */}
      <div className="relative z-10 flex h-full items-center justify-center px-5 text-center">
        <div className="max-w-4xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[4px] text-white/80 sm:text-base">
            Discover Something New
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-5xl">
            Your Journey
            <span className="block text-blue-400">
              Starts Here
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base md:text-lg">
            Explore beautiful food and create unforgettable memories.
          </p>
           {/* Button */}
        <button
          className="mt-7 rounded-full bg-white px-7 py-3 text-sm
          font-semibold text-gray-900 shadow-lg
          transition-all duration-300
          hover:bg-blue-600 hover:text-white
          hover:scale-105
          sm:px-9 sm:py-4 sm:text-base"
        >
          Explore Now
        </button>
        </div>
      </div>
      
    </section>
  );
};

export default ImageTextBanner;