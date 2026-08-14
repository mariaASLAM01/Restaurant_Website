// PopularDishes.jsx
import pic from "../assets/k.jpg";
import pic1 from "../assets/am.jpg";
import pic2 from "../assets/v.jpg";
import pic3 from "../assets/dinner5.png";
import pic4 from "../assets/j.jpg";
import pic5 from "../assets/dinner3.png";
import pic6 from "../assets/dinner4.png";
import pic7 from "../assets/hero1.png";

const dishes = [
  {
    title: "Classic Burger",
    category: "Dinner",
    image: pic,
  },
  {
    title: "Chocolate white cake",
    category: "Dinner",
    image: pic1,
  },
  {
    title: "Spicy pizza's",
    category: "Breakfast",
    image: pic2,
  },
  {
    title: "Tomato Pasta",
    category: "Dinner",
    image: pic3,
  },
  {
    title: "Classic Sandwich",
    category: "Lunch",
    image: pic4,
  },
  {
    title: "Stuffed Strawbery",
    category: "Dinner",
    image: pic5,
  },
  {
    title: "Creamy Soup",
    category: "Dinner",
    image: pic6,
  },
  {
    title: "Grilled Vegetables",
    category: "Dinner",
    image: pic7,
  },
];

export default function PopularDishes() {
  return (
    <section className="w-full bg-white px-5 py-8 sm:px-8 md:px-10 lg:px-12">
      <div className="mx-auto max-w-[1160px]">
        {/* Heading */}
        <div className="mb-7 text-center sm:mb-8">
          <h2 className="font-[Arial,sans-serif] text-[28px] font-light uppercase leading-none tracking-[-1px] text-[#333] sm:text-[32px] md:text-[36px]">
            Popular Dishes
          </h2>

          <p className="mx-auto mt-2 max-w-[440px] text-[7px] leading-[1.5] text-[#999] sm:text-[8px]">
            Morbi in sed enim viverra aenean amet. A commodo nunc mauris, in
            accumsan facilisi metus, neque venenatis.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 gap-x-3 gap-y-7 sm:grid-cols-2 md:gap-x-4 lg:grid-cols-4">
          {dishes.map((dish) => (
            <article key={dish.title} className="group">
              {/* Image */}
              <div className="relative aspect-[1.55/1] overflow-hidden rounded-[5px] bg-[#eee]">
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Category badge */}
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[7px] font-medium text-white backdrop-blur-[2px]">
                  {dish.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-1.5 text-[10px] font-bold uppercase leading-tight text-[#222]">
                {dish.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}