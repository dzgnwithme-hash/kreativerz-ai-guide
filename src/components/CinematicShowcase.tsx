import { Container } from "@/components/Container";

export const CinematicShowcase = () => {
  return (
    <Container className="mb-20">
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-4xl font-bold leading-tight text-white lg:text-5xl mb-4">
          This Video Was Generated Using AI Image Prompts
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl">
          Modern AI workflows now make it possible to transform simple prompts into cinematic visual experiences.
        </p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto overflow-hidden lg:mb-12 rounded-2xl bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 border border-violet-500/30 shadow-2xl shadow-violet-500/10 hover:shadow-violet-500/20 transition duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-purple-500/10 rounded-2xl"></div>
        
        <iframe
          width="100%"
          height="500"
          src="https://www.youtube.com/embed/6UesQbOTfDA"
          title="AI Image Generation Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="relative z-10 w-full rounded-2xl"
        ></iframe>
      </div>

      <div className="flex justify-center mt-12">
        <a
          href="https://tally.so/r/jaJrP4"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-violet-500 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-300 hover:shadow-violet-500/40 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-violet-400/40"
        >
          Get The Free Guide
        </a>
      </div>
    </Container>
  );
};
