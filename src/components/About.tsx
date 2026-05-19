import Image from "next/image";
import { Container } from "@/components/Container";
import aboutImg from "../../Web Img3.png";

export const About = () => {
  return (
    <Container className="flex flex-wrap items-center justify-between gap-10 lg:gap-20 lg:flex-nowrap mb-20">
      <div className="flex items-center justify-center w-full lg:w-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl blur-2xl"></div>
          <Image
            src={aboutImg}
            width={400}
            height={500}
            className="relative object-cover rounded-2xl border border-violet-500/20 shadow-2xl shadow-violet-500/10"
            alt="Dickson S. - Creative Lead at Kreativerz"
            placeholder="blur"
          />
        </div>
      </div>

      <div className="w-full lg:w-1/2">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-white lg:text-5xl mb-6">
            About Dickson
          </h2>

          <div className="space-y-4">
            <p className="text-lg leading-relaxed text-gray-300">
              Dickson S. is a graphic designer and video editor with over 5 years of creative experience and the Creative Lead at Kreativerz for the past 3 years.
            </p>

            <p className="text-lg leading-relaxed text-gray-300">
              Over the years, he has used AI to generate more than 2,000 images for design projects, visual concepts, content creation, and image-to-video workflows — helping improve creativity, productivity, workflow speed, and income generation.
            </p>

            <p className="text-lg leading-relaxed text-gray-300">
              He has also trained hundreds of people on how to use AI and digital tools more effectively for creative and professional growth.
            </p>

            <p className="text-lg leading-relaxed text-gray-300">
              Through Kreativerz AI & Digital Skills Academy, his mission is to help creators, students, and entrepreneurs leverage AI to stay relevant and build modern digital skills.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
};
