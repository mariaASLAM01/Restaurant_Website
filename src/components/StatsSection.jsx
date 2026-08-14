import foodImage from "../assets/i.jpg";

const stats = [
  {
    number: "14",
    title: "Restaurants",
    position: "left",
  },
  {
    number: "20",
    title: "Chef In Kitchen",
    position: "left",
  },
  {
    number: "08",
    title: "Years Of Experience",
    position: "right",
  },
  {
    number: "200",
    title: "Food Dishes",
    position: "right",
  },
];

function StatItem({ number, title }) {
  return (
    <div className="text-center lg:text-left">
      <h3 className="font-sans text-[30px] font-light leading-none text-[#222] sm:text-[34px] md:text-[38px]">
        {number}
      </h3>

      <p className="mt-3 font-sans text-[10px] font-light text-[#777] sm:text-[11px]">
        {title}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-10 sm:py-14 md:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 items-center gap-10 px-6 sm:px-10 md:grid-cols-3 md:gap-4 lg:px-8">

        {/* Left Stats */}
        <div className="order-2 flex flex-row justify-around gap-8 md:order-1 md:h-[260px] md:flex-col md:justify-between">
          <StatItem
            number="14"
            title="Restaurants"
          />

          <StatItem
            number="20"
            title="Chef In Kitchen"
          />
        </div>

        {/* Center Image */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="relative h-[270px] w-[210px] sm:h-[300px] sm:w-[235px] md:h-[330px] md:w-[260px]">

            {/* Green background */}
            <div className="absolute bottom-0 left-[30px] h-[250px] w-[180px] rotate-[-6deg] rounded-[3px] bg-[#b9d8bf] sm:h-[280px] sm:w-[205px]" />

            {/* Gray background */}
            <div className="absolute left-[5px] top-[20px] h-[250px] w-[180px] rotate-[7deg] rounded-[3px] bg-[#d0d0d0] sm:h-[280px] sm:w-[205px]" />

            {/* Food image */}
            <div className="absolute left-1/2 top-0 z-10 h-[250px] w-[185px] -translate-x-1/2 overflow-hidden rounded-[2px] sm:h-[280px] sm:w-[210px]">
              <img
                src={foodImage}
                alt="Delicious food"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Stats */}
        <div className="order-3 flex flex-row justify-around gap-8 md:h-[260px] md:flex-col md:justify-between ml-55">
          <StatItem
            number="08"
            title="Years Of Experience"
          />

          <StatItem
            number="200"
            title="Food Dishes"
          />
        </div>

      </div>
    </section>
  );
}