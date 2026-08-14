import go from "../assets/movi.jpg"
const Hero = () => {
  return (
    <section className="w-full bg-gray-100">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-10 px-6 py-12 md:flex-row md:py-20 lg:px-8">
        
        {/* Left Content */}
        <div className="w-full text-center md:w-1/2 md:text-left">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Welcome to our website
          </span>

          <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Build Something
            <span className="text-blue-600"> Amazing</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
            Create beautiful and modern websites with React and Tailwind CSS.
            Fully responsive and optimized for every screen size.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
              Get Started
            </button>

            <button className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2">
          <img
             src={go}
            alt="movi"
            className="h-100 w-100 rounded-2xl object-cover shadow-xl item-center ml-9"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;