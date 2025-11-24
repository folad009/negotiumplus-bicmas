import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const HeroSection = () => {
  return (
    <>
      <section className="text-[#256ca6]">
        <div className="min-h-screen w-full flex flex-col gap-16 items-center justify-center px-6 py-16">
        <div className="flex items-center justify-center px-6">
          <div className="text-center max-w-3xl">
            <h1 className="font-unbounded mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
              Begin your digital career with us today
            </h1>
            <p className="font-poppins mt-6 md:text-lg text-foreground/80">
              Embark on a digital career roadmap: where digital marketing opens
              doors to boundless opportunities
            </p>
            <div className="mt-12 flex items-center justify-center gap-4">
              <Link href="/browse">
                <Button size="lg" className="rounded-md text-base">
                All Courses
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-md text-base shadow-none"
                >
                  Enroll Now
                </Button>
              </Link>
             
            </div>
          </div>
        </div>
        <div className="w-full mx-auto bg-black h-auto" />
      </div>
        {/*<div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="sm:text-4xl text-3xl mb-4 font-bold text-[#008080] font-oswald">
              Welcome to CareerXpress Academy
            </h1>
            <p className="mb-8 leading-relaxed">
              Copper mug try-hard pitchfork pour-over freegan heirloom neutra
              air plant cold-pressed tacos poke beard tote bag. Heirloom echo
              park mlkshk tote bag selvage hot chicken authentic tumeric
              truffaut hexagon try-hard chambray.
            </p>
            <div className="flex justify-center">
              <button className="inline-flex text-white font-oswald bg-[#008080] border-0 py-2 px-6 focus:outline-none hover:bg-[#094f4f] rounded text-lg">
                <a href="/browse">
                  Assigned Courses
                </a>
              </button>
            </div>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded"
              alt="hero"
              src="/assets/img/bicmas-lms-3.jpg"
            />
          </div>
        </div>*/}
      </section>
    </>
  );
};

export default HeroSection;
