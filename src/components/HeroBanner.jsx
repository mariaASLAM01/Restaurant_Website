import GO from "../assets/go.PNG"
const HeroBanner = () => {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <img
        src={GO}
        alt="Hero Banner"
        className="fixed inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="fixed inset-0 -z-10 bg-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-screen items-center justify-center px-5 text-center">
        <div className="max-w-4xl text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-white/80 sm:text-base">
            Explore The World
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Discover Your
            <span className="block text-blue-400">
              Next Adventure
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base md:text-lg">
            Explore amazing places, beautiful landscapes and unforgettable
            experiences with us.
          </p>

          {/* Button */}
          <div className="mt-8">
            <button
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold
              text-gray-900 transition duration-300
              hover:bg-blue-500 hover:text-white
              sm:px-9 sm:py-4 sm:text-base"
            >
              Explore Now
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-12 flex flex-col items-center">
            <span className="mb-3 text-xs uppercase tracking-[3px] text-white/70">
              Scroll Down
            </span>

            <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/60">
              <span className="mt-2 h-2 w-1 rounded-full bg-white animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;