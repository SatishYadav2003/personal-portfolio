import React, { useState } from "react";
const satish = "/satishyadav.jpg";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import ClipLoader from "react-spinners/ClipLoader";
import { BsDownload, BsEye } from "react-icons/bs";
import { RESUME_URL, RESUME_FILE_NAME } from "../resume.js";

function Hero() {
  const [isAnimationStart, setIsAnimationStart] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const handleAnimationTypewriter = () => {
    setTimeout(() => {
      setIsAnimationStart(true);
    }, 1000);
  };

  return (
    <div
      id="home"
      className="px-10 flex flex-col min-h-screen w-full items-center justify-center py-28 md:px-24 text-white gap-8"
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative"
      >
        {!isImageLoaded && (
          <div className="w-[300px] md:w-[350px] h-[300px] md:h-[350px] flex flex-col items-center justify-center gap-4 rounded-full bg-gray-800">
            <ClipLoader size={50} color="#6366F1" />
            <span className="text-white text-sm">Please wait...</span>
          </div>
        )}
        <img
          src={satish}
          alt="Satish Yadav"
          onLoad={() => setIsImageLoaded(true)}
          style={{ display: isImageLoaded ? "block" : "none" }}
          className="w-[300px] md:w-[350px] cursor-pointer rounded-full shadow-lg shadow-indigo-500 transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-xl hover:shadow-indigo-600"
        />
      </motion.div>

      <div className="flex max-w-[600px] flex-col items-center justify-center gap-2 text-center">
        <motion.h1
          initial={{ x: -150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text text-4xl md:text-7xl font-light"
        >
          Satish Yadav
        </motion.h1>

        <motion.h3
          initial={{ x: 150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          onAnimationComplete={handleAnimationTypewriter}
          className="bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text text-2xl md:text-4xl"
        >
          <span>
            {!isAnimationStart && "Web Developer"}
            {isAnimationStart && (
              <Typewriter
                words={[
                  "Software Developer",
                  "Graphic Designer",
                  "Video Editor",
                  "Ethical Hacker",
                  "Web Developer",
                  "UI/UX Designer",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={70}
                delaySpeed={2000}
              />
            )}
          </span>
        </motion.h3>

        <motion.p
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="md:text-base text-pretty text-sm text-gray-300"
        >
          I am a web developer skilled in React.js, Next.js with experience in
          building clean, scalable applications. Proficient in integrating
          databases like PostgreSQL and MongoDB, I focus on delivering efficient
          solutions for dynamic user experiences. Let's build something great
          together!
        </motion.p>
      </div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:gap-4"
      >
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-indigo-600 bg-indigo-600 px-4 py-2 text-sm font-semibold shadow-lg shadow-indigo-700/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-indigo-600 md:px-5 md:py-2.5 md:text-base"
        >
          <BsEye /> View Resume
        </a>
        <a
          href={RESUME_URL}
          download={RESUME_FILE_NAME}
          className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-indigo-600 bg-black px-4 py-2 text-sm font-semibold shadow-lg shadow-indigo-700/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-indigo-600 md:px-5 md:py-2.5 md:text-base"
        >
          <BsDownload /> Download
        </a>
      </motion.div>
    </div>
  );
}

export default Hero;
