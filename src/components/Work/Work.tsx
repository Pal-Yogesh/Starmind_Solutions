
"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const Work = () => {
  const containerRef = useRef(null);
  const laptopRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const isMobileView = window.innerWidth < 768;
      setIsMobile(isMobileView);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.0005,
  });

  // Laptop animation phases
  const lidRotation = useTransform(smoothProgress, [0, 0.35], [-80, 0]);
  const screenScale = useTransform(smoothProgress, [0, 0.35], [0.9, 1]);

  // Mobile transforms
  const mobileX = useTransform(smoothProgress, [0, 0.3, 0.45], [300, 0, 0]);
  const mobileRotateZ = useTransform(
    smoothProgress,
    [0, 0.2, 0.35],
    [-30, -15, 0]
  );
  const mobileScale = useTransform(
    smoothProgress,
    [0, 0.3, 0.45],
    [0.7, 0.85, 1]
  );

  // Shadow and screen effects
  const shadowOpacity = useTransform(smoothProgress, [0, 0.35], [0.4, 0.1]);
  const shadowY = useTransform(smoothProgress, [0, 0.35], [30, 10]);
  const screenBrightness = useTransform(smoothProgress, [0.15, 0.4], [0.3, 1]);

  const mobileShadowTransform = useTransform(
    smoothProgress,
    [0, 0.4],
    ["0px 20px 50px rgba(0,0,0,0.6)", "0px 10px 30px rgba(0,0,0,0.3)"]
  );

  // Popup image transforms
  const popupScale = useTransform(
    smoothProgress,
    [0.5, 0.7, 0.9],
    [0.8, 1.2, 1]
  );
  
  const popupOpacity = useTransform(
    smoothProgress,
    [0.4, 0.5, 0.9, 1],
    [0, 1, 1, 0]
  );

  const popupZ = useTransform(
    smoothProgress,
    [0.5, 0.7],
    [0, 100]
  );

  const popupRotateX = useTransform(
    smoothProgress,
    [0.5, 0.7, 0.9],
    [15, 0, -5]
  );

  const popupRotateY = useTransform(
    smoothProgress,
    [0.5, 0.6, 0.8],
    [25, 0, -10]
  );

  // Backdrop blur effect
  const backdropBlur = useTransform(
    smoothProgress,
    [0.5, 0.7],
    [0, 20]
  );

  // Stack cards animation
  const stackProgress = useTransform(smoothProgress, [0.6, 1], [0, 1]);
  const stackOpacity = useTransform(stackProgress, [0, 0.1], [0, 1]);
  
  // Individual card animations
  const cardOffsets = [0, 5, 10, 15, 20];
  const cardAnimations = cardOffsets.map((offset, i) => ({
    y: useTransform(stackProgress, 
      [i * 0.15, (i + 1) * 0.15], 
      [100, 0]
    ),
    opacity: useTransform(stackProgress, 
      [i * 0.15, i * 0.15 + 0.1], 
      [0, 1]
    ),
    scale: useTransform(stackProgress, 
      [i * 0.15, i * 0.15 + 0.15, (i + 1) * 0.15], 
      [0.8, 1.05, 1]
    ),
    rotate: useTransform(stackProgress, 
      [i * 0.15, (i + 1) * 0.15], 
      [5 - i * 2, 0]
    ),
    zIndex: 50 + i,
    top: `${offset}rem`
  }));

  return (
    <div
      ref={containerRef}
      className="h-[400vh] w-full relative bg-gradient-to-b from-gray-900 to-black"
    >
      {/* Laptop and Popup Section */}
      <div className="sticky top-0 flex items-center justify-center w-full h-screen p-4 overflow-hidden">
        {/* Background blur overlay */}
        <motion.div
          className="absolute inset-0 bg-black/30 z-30"
          style={{
            opacity: useTransform(smoothProgress, [0.5, 0.65], [0, 1]),
            backdropFilter: `blur(${backdropBlur.get()}px)`,
          }}
        />

        <motion.div
          className="absolute inset-0 opacity-20 rounded-full blur-3xl"
          style={{
            scale: useTransform(smoothProgress, [0, 0.5], [0.5, 1.2]),
            opacity: useTransform(smoothProgress, [0, 0.5], [0.05, 0.2]),
          }}
        />

        {isMobile ? (
          <motion.div
            className="relative w-[80%] max-w-[360px] h-[600px] flex items-center justify-center"
            style={{
              perspective: "2000px",
              transformStyle: "preserve-3d",
              filter: `blur(${useTransform(smoothProgress, [0.5, 0.65], [0, 1]).get()}px)`,
            }}
          >
            <motion.div
              className="absolute w-full h-full bg-transparent z-10 rounded-3xl"
              style={{
                transformStyle: "preserve-3d",
                x: mobileX,
                rotateZ: mobileRotateZ,
                scale: mobileScale,
                transformOrigin: "center center",
                boxShadow: mobileShadowTransform,
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl overflow-hidden border-[8px] border-gray-800"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="absolute inset-0 bg-black rounded-2xl overflow-hidden flex items-center justify-center">
                  <div className="absolute top-2 w-[80px] h-[20px] bg-black rounded-full z-50 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                    <div className="w-[8px] h-[8px] bg-gray-900 rounded-full mx-1">
                      <div className="w-[3px] h-[3px] bg-gray-700 rounded-full absolute inset-0 m-auto" />
                    </div>
                  </div>

                  <motion.div
                    className="absolute inset-0 -z-0 overflow-hidden"
                    style={{
                      filter: `brightness(${screenBrightness.get()})`,
                    }}
                  >
                    <img
                      src="/logo.jpg"
                      alt="Logo"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </motion.div>

              <div className="absolute right-[-2px] top-[100px] h-[60px] w-[2px] bg-gray-700 rounded-r-lg" />
              <div className="absolute right-[-2px] top-[180px] h-[100px] w-[2px] bg-gray-700 rounded-r-lg" />
              <div className="absolute left-[-2px] top-[120px] h-[40px] w-[2px] bg-gray-700 rounded-l-lg" />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            className="relative w-[95%] sm:w-[90%] max-w-[1000px] h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center"
            style={{
              perspective: "2000px",
              transformStyle: "preserve-3d",
              filter: `blur(${useTransform(smoothProgress, [0.5, 0.65], [0, 1]).get()}px)`,
            }}
          >
            <motion.div
              ref={laptopRef}
              className="absolute w-[110%] h-[150%] sm:h-[550px] bg-transparent z-10"
              style={{
                transformStyle: "preserve-3d",
                rotateX: lidRotation,
                scale: screenScale,
                transformOrigin: "bottom center",
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-800 rounded-xl overflow-hidden"
                style={{
                  transformStyle: "preserve-3d",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                }}
              >
                <div className="absolute inset-[4px] sm:inset-[6px] md:inset-[8px] bg-black rounded-lg overflow-hidden flex items-center justify-center">
                  <div className="absolute rounded-full top-[16px] sm:top-[40px] md:top-[30px] z-50 left-1/2 transform -translate-x-1/2 flex items-center bg-black justify-center">
                    <div className="w-[4px] h-[4px] sm:w-[6px] sm:h-[6px] md:w-[8px] md:h-[8px] bg-gray-900 rounded-full z-50">
                      <div className="w-[2px] h-[2px] sm:w-[2px] sm:h-[2px] md:w-[3px] md:h-[3px] bg-gray-800 rounded-full absolute inset-0 m-auto" />
                    </div>
                  </div>

                  <motion.div
                    className="absolute inset-[6px] sm:inset-[8px] md:inset-[12px] -z-0 rounded-md overflow-hidden"
                    style={{
                      filter: `brightness(${screenBrightness.get()})`,
                    }}
                  >
                    <img
                      src="/logo.jpg"
                      alt="Logo"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>

                <div className="absolute -top-[1px] -bottom-[1px] -left-[1px] -right-[1px] rounded-xl bg-gray-700 -z-10" />
              </motion.div>
            </motion.div>
            <div className="absolute bottom-[6px] w-[130%] -left-[15%] sm:-left-[18%] md:-left-[20%] lg:-left-[140px] h-3 sm:h-4 md:h-5 lg:h-6 right-0 bg-gray-600 rounded-b-lg z-20" />
          </motion.div>
        )}

        {/* Popup Image */}
        <motion.div
          className="absolute inset-0 z-40 flex items-center justify-center"
          style={{
            opacity: popupOpacity,
            scale: popupScale,
            rotateX: popupRotateX,
            rotateY: popupRotateY,
            z: popupZ,
            transformStyle: "preserve-3d",
            perspective: "1000px",
          }}
        >
          <motion.div
            className="w-full h-full max-w-6xl max-h-4xl rounded-2xl shadow-2xl overflow-hidden relative"
            style={{
              transformStyle: "preserve-3d",
              background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.1) 100%)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.2)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
          >
            <img
              src="/logo.jpg"
              alt="Project"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
              <motion.h1 
                className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 drop-shadow-2xl"
                style={{
                  scale: useTransform(smoothProgress, [0.6, 0.8], [0.8, 1]),
                  opacity: useTransform(smoothProgress, [0.6, 0.75], [0, 1]),
                }}
              >
                Our Project
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto text-center drop-shadow-lg"
                style={{
                  opacity: useTransform(smoothProgress, [0.7, 0.85], [0, 0.9]),
                  y: useTransform(smoothProgress, [0.7, 0.85], [30, 0]),
                }}
              >
                Experience our amazing work in full detail with this immersive 3D presentation
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stacked Cards Section */}
      <div className="sticky top-0 w-full h-screen">
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ opacity: stackOpacity }}
        >
          {cardAnimations.map((animation, i) => (
            <motion.div 
              key={i}
              className={`absolute w-[80%] max-w-md h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-2xl overflow-hidden`}
              style={{
                y: animation.y,
                opacity: animation.opacity,
                scale: animation.scale,
                rotate: animation.rotate,
                zIndex: animation.zIndex,
                top: animation.top,
              }}
            >
              <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[length:20px_20px] opacity-10" />
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <div className="text-xl font-bold">{i + 1}</div>
              </div>
              <div className="relative z-10 h-full flex flex-col">
                <h3 className="text-2xl font-bold mb-2 text-white">Feature {i + 1}</h3>
                <p className="text-white/80 mb-4">Amazing capability that will blow your mind</p>
                <div className="mt-auto flex space-x-3">
                  <div className="w-10 h-10 rounded-full bg-white/10"></div>
                  <div className="w-10 h-10 rounded-full bg-white/10"></div>
                  <div className="w-10 h-10 rounded-full bg-white/10"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Work;