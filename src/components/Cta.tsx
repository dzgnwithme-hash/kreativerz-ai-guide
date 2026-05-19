import { Container } from "@/components/Container";

export const Cta = () => {
  return (
    <Container>
      <div id="cta" className="flex flex-wrap items-center justify-between w-full max-w-4xl gap-8 mx-auto text-white bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-7 py-10 lg:px-12 lg:py-16 lg:flex-nowrap rounded-2xl shadow-2xl shadow-violet-500/20">
        <div className="flex-grow text-center lg:text-left">
          <h2 className="text-3xl font-bold lg:text-4xl mb-3">
            Ready To Explore The Future Of AI Creativity?
          </h2>
          <p className="text-base font-medium text-white text-opacity-90 lg:text-lg">
            Download the free Ultimate AI Image Generation Prompt Guide and start learning modern AI-powered creative workflows.
          </p>
        </div>
        <div className="flex-shrink-0 w-full text-center lg:w-auto">
          <a
            href="https://tally.so/r/jaJrP4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-3 px-8 mx-auto text-lg font-semibold text-center text-violet-600 bg-white rounded-lg lg:px-10 lg:py-4 hover:bg-slate-50 transition duration-300"
          >
            Get The Free Guide
          </a>
        </div>
      </div>
    </Container>
  );
};
