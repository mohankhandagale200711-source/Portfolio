// Projects.jsx
import mkmart from "../assets/mkmart.png";
import vipusaAgency from "../assets/vipusa-agency.png";

export default function Projects() {
  return (
    <section
      id="project"
      className="py-20 bg-[#FAFDFF] text-center"
    >
      {/* Section Heading */}
      <h2 className="text-4xl font-bold mb-12">My Projects</h2>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-10">
        
        {/* MK-Mart Project Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
          <img
            src={mkmart}
            alt="MK-Mart Project"
            className="rounded-md mb-4 w-full h-[200px] object-cover"
          />
          <h3 className="text-2xl font-semibold mb-2">MK-Mart</h3>
          <p className="text-gray-700 mb-4">
            A responsive e-commerce UI built with React. Includes product listing
            pages, shopping cart design, and a modern layout — focused entirely
            on front-end user experience.
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/mohankhandagale200711-source/mkmart"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-bold"
            >
              View on GitHub
            </a>
            <a
              href="https://courageous-pika-341383.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 font-bold"
            >
              Live Demo
            </a>
          </div>
        </div>

        {/* VIPUSA Investigation Agency Project Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
          <img
            src={vipusaAgency}
            alt="VIPUSA Investigation Agency Project"
            className="rounded-md mb-4 w-full h-[200px] object-cover"
          />
          <h3 className="text-2xl font-semibold mb-2">VIPUSA Investigation Agency</h3>
          <p className="text-gray-700 mb-4">
            A professional corporate investigation website built with React, Vite, and Tailwind CSS.
            It delivers defensible facts for insurers, law firms, and enterprises. Includes a simple
            registration form with EmailJS integration — no backend required.
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/mohankhandagale200711-source/vipusa-investigation-agency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-bold"
            >
              View on GitHub
            </a>
            <a
              href="https://golden-moonbeam-af4cfd.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 font-bold"
            >
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
