
import { Sparkles } from "lucide-react";
import Marquee from "react-fast-marquee";
import Logo from "@/components/logo";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { MarqueImg } from "@/components/marquee-img";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="flex flex-col w-full pb-24 bg-gradient-to-br from-black via-neutral-900 to-blue-950 text-white">
      
      <Container>
        <div className="my-8">
          <Logo />

          <p className="mt-4 text-gray-400 text-sm max-w-xl">
            Boost your interview skills and increase your success rate with
            AI-driven insights. Discover a smarter way to prepare, practice,
            and stand out.
          </p>
        </div>

        {/* image section */}
        <div className="w-full mt-4 rounded-xl bg-neutral-900 h-[420px] shadow-xl overflow-hidden relative">

          <img
            src="/assets/img/hero.jpg"
            alt="hero"
            className="w-full h-full object-cover"
          />

          {/* dark overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          <div className="absolute top-4 left-4 px-4 py-2 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-sm">
            Interviews Copilot&copy;
          </div>

          <div className="hidden md:block absolute w-80 bottom-4 right-4 px-4 py-3 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
            <h2 className="text-white font-semibold">Developer</h2>

            <p className="text-sm text-gray-300 mt-1">
              Experience a realistic AI-powered technical interview tailored to
              your skillset. Analyze your problem-solving ability, clarity of
              explanation, and confidence with detailed performance insights.
            </p>

            <Link to={"/generate"} className="w-full">
              <Button className="mt-3 w-full">
                Generate <Sparkles className="ml-2" />
              </Button>
            </Link>
          </div>

        </div>
      </Container>

      {/* marquee section */}
      <div className="w-full my-12">
        <Marquee pauseOnHover>

          <MarqueImg img="/assets/img/logo/firebase.png" />
          <MarqueImg img="/assets/img/logo/meet.png" />
          <MarqueImg img="/assets/img/logo/zoom.png" />
          <MarqueImg img="/assets/img/logo/firebase.png" />
          <MarqueImg img="/assets/img/logo/microsoft.png" />
          <MarqueImg img="/assets/img/logo/meet.png" />
          <MarqueImg img="/assets/img/logo/tailwindcss.png" />
          <MarqueImg img="/assets/img/logo/microsoft.png" />

        </Marquee>
      </div>

      <Container className="py-8 space-y-8">

        <h2 className="tracking-wide text-xl text-white font-semibold">
          Unleash your potential with personalized AI insights and targeted
          interview practice.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">

          <div className="col-span-1 md:col-span-3">
            <img
              src="/assets/img/office.jpg"
              alt="office"
              className="w-full max-h-96 rounded-md object-cover brightness-75"
            />
          </div>

          <div className="col-span-1 md:col-span-2 gap-8 max-h-96 min-h-96 w-full flex flex-col items-center justify-center text-center">

            <p className="text-gray-400">
              Transform the way you prepare, gain confidence, and boost your
              chances of landing your dream job. Let AI be your edge in
              today’s competitive job market.
            </p>

            <Link to={"/generate"} className="w-full">
              <Button className="w-3/4">
                Generate <Sparkles className="ml-2" />
              </Button>
            </Link>

          </div>

        </div>
      </Container>

    </div>
  );
};

export default HomePage;