import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-4xl font-bold">
        Hi, I’m <span className="text-blue-600">Gibran Rizki</span>
      </h1>

      <p className="mt-4 text-lg">
        Front-End Developer | Next.js | React
      </p>

      <div className="mt-6 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="px-6 py-2 border rounded"
        >
          Contact Me
        </a>
      </div>
      <Image
        src="/profile.png"
        alt="Gibran"        
        width={300}
        height={300}
      />
    </section>
  );
}
