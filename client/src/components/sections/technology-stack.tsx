import { SiReact, SiNodedotjs, SiPython, SiAmazon, SiDocker, SiJavascript } from "react-icons/si";

export default function TechnologyStack() {
  const technologies = [
    { Icon: SiReact, name: "React", color: "text-blue-500" },
    { Icon: SiNodedotjs, name: "Node.js", color: "text-green-500" },
    { Icon: SiPython, name: "Python", color: "text-yellow-500" },
    { Icon: SiAmazon, name: "AWS", color: "text-orange-500" },
    { Icon: SiDocker, name: "Docker", color: "text-blue-600" },
    { Icon: SiJavascript, name: "JavaScript", color: "text-yellow-400" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Technology Expertise
          </h2>
          <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
            We work with cutting-edge technologies to deliver robust, scalable,
            and future-proof solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg hover:bg-light-bg transition-colors"
            >
              <tech.Icon className={`text-4xl ${tech.color} mb-3 mx-auto`} />
              <p className="font-semibold text-gray-700">{tech.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
