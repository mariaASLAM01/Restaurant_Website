import chef1 from "../assets/team_member_1.png";
import chef2 from "../assets/team_member_2.png";
import chef3 from "../assets/team_member_3.png";
import chef4 from "../assets/team_member_4.png";

const teamMembers = [
  {
    name: "Johnathan Tyler",
    role: "Founder & Head Chef",
    image: chef1,
  },
  {
    name: "Wade Warren",
    role: "Sous Chef",
    image: chef2,
  },
  {
    name: "Jhon Doe",
    role: "Fast Food Chef",
    image: chef3,
  },
  {
    name: "Alex Coal",
    role: "Senior Chef",
    image: chef4,
  },
];

export default function OurTeam() {
  return (
    <section className="w-full bg-white px-5 py-10 sm:px-8 sm:py-14 md:px-10 md:py-16" id="ourteam">
      <div className="mx-auto max-w-[1000px]">

        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10 md:mb-12">
          <h2 className="font-sans text-[28px] font-light uppercase leading-none tracking-[-1px] text-[#333] sm:text-[32px] md:text-[36px]">
            Our Team
          </h2>

          <p className="mx-auto mt-2 max-w-[430px] text-[7px] leading-[1.5] text-[#999] sm:text-[8px]">
            Morbi in sed enim viverra aenean amet. A commodo nunc mauris,
            in accumsan facilisi metus, neque venenatis.
          </p>
        </div>

        {/* Team */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-4 md:gap-x-8">

          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group flex flex-col items-center text-center"
            >
              {/* Image */}
              <div className="h-[90px] w-[90px] overflow-hidden rounded-full sm:h-[100px] sm:w-[100px] md:h-[108px] md:w-[108px]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Name */}
              <h3 className="mt-3 text-[9px] font-bold uppercase leading-tight text-[#222] sm:text-[10px]">
                {member.name}
              </h3>

              {/* Role */}
              <p className="mt-1 text-[7px] font-light text-[#888] sm:text-[8px]">
                {member.role}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}