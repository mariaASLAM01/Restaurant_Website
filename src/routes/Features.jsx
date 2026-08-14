import { Utensils, CircleGauge, Truck } from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "QUALITY FOOD",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis repellendus officia qui repellat.",
      icon: <Utensils size={20} />,
      color: "bg-orange-500",
    },
    {
      title: "SUPER TASTE",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit voluptates quaerat pariatur.",
      icon: <CircleGauge size={20} />,
      color: "bg-purple-600",
    },
    {
      title: "FAST DELIVERY",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis repellendus officia qui repellat.",
      icon: <Truck size={20} />,
      color: "bg-emerald-400",
    },
  ];

  return (
    <section className="bg-white py-16" id="services">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">

          {features.map((item, index) => (
            <div
              key={index}
              className="text-center flex flex-col items-center"
            >
              
              {/* Icon */}
              <div
                className={`${item.color} w-12 h-12 rounded-full flex items-center justify-center text-white mb-5`}
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs leading-5 text-gray-500 max-w-[210px] mt-3">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;