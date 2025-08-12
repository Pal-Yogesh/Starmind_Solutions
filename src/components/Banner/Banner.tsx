//@ts-nocheck
"use client"
import React, { useEffect, useRef } from 'react';
import { ArrowRight, Code, Brain, Smartphone, Star, Zap, Layers, Rocket } from 'lucide-react';

const Banner = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef([]);
  const particlesRef = useRef([]);
  const heroImageRef = useRef(null);
  const statsRef = useRef([]);

  useEffect(() => {
    // Create custom GSAP-like animations
    const animateElement = (element, delay = 0, duration = 1000, fromY = 50, fromOpacity = 0) => {
      if (!element) return;
      
      element.style.transform = `translateY(${fromY}px)`;
      element.style.opacity = fromOpacity;
      element.style.transition = `all ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
      
      setTimeout(() => {
        element.style.transform = 'translateY(0px)';
        element.style.opacity = '1';
      }, delay);
    };

    const staggerAnimation = (elements, baseDelay = 0, staggerDelay = 200) => {
      elements.forEach((element, index) => {
        if (element) {
          animateElement(element, baseDelay + (index * staggerDelay));
        }
      });
    };

    // Animate main elements
    animateElement(titleRef.current, 200, 1200, 80);
    animateElement(subtitleRef.current, 600, 1000, 60);
    animateElement(ctaRef.current, 1000, 800, 40);
    animateElement(heroImageRef.current, 800, 1500, 100);
    
    // Stagger animate cards and stats
    staggerAnimation(cardsRef.current, 1200, 150);
    staggerAnimation(statsRef.current, 1600, 100);
    staggerAnimation(particlesRef.current, 400, 100);

    // Continuous animations
    const startContinuousAnimations = () => {
      // Floating animation for cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const floatAnimation = () => {
            const offset = index * 0.5;
            const time = Date.now() * 0.001 + offset;
            const y = Math.sin(time) * 10;
            const rotation = Math.sin(time * 0.5) * 2;
            card.style.transform = `translateY(${y}px) rotate(${rotation}deg)`;
            requestAnimationFrame(floatAnimation);
          };
          setTimeout(floatAnimation, 2000 + index * 200);
        }
      });

      // Particles movement
      particlesRef.current.forEach((particle, index) => {
        if (particle) {
          const moveParticle = () => {
            const time = Date.now() * 0.0005;
            const x = Math.sin(time + index) * 30;
            const y = Math.cos(time + index * 0.7) * 20;
            const scale = 0.8 + Math.sin(time * 2 + index) * 0.3;
            particle.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
            requestAnimationFrame(moveParticle);
          };
          setTimeout(moveParticle, 1500);
        }
      });
    };

    startContinuousAnimations();
  }, []);

  const services = [
    { 
      icon: Brain, 
      title: "AI & Machine Learning", 
      desc: "Intelligent solutions for tomorrow",
      color: "from-purple-600 to-pink-600",
      iconColor: "text-purple-400"
    },
    { 
      icon: Code, 
      title: "Web Development", 
      desc: "Modern, responsive websites",
      color: "from-blue-600 to-cyan-600",
      iconColor: "text-blue-400"
    },
    { 
      icon: Smartphone, 
      title: "Mobile Apps", 
      desc: "Native & cross-platform apps",
      color: "from-green-600 to-teal-600",
      iconColor: "text-green-400"
    }
  ];

  const stats = [
    { number: "150+", label: "Projects Delivered", icon: Rocket },
    { number: "85+", label: "Happy Clients", icon: Star },
    { number: "5+", label: "Years Experience", icon: Zap },
    { number: "24/7", label: "Support", icon: Layers }
  ];

  return (
    <>
      <style jsx>{`
        .navbar-bg {
          background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%, #0f0f0f 100%);
          position: relative;
          overflow: hidden;
        }

        .navbar-bg::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(139, 69, 19, 0.1), transparent);
          animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(139, 69, 19, 0.3); }
          50% { box-shadow: 0 0 30px rgba(139, 69, 19, 0.6), 0 0 40px rgba(205, 133, 63, 0.3); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .hero-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(139, 69, 19, 0.3);
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .hero-card:hover {
          background: rgba(139, 69, 19, 0.1);
          border-color: rgba(139, 69, 19, 0.6);
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 40px rgba(139, 69, 19, 0.2);
        }

        .gradient-text {
          background: linear-gradient(135deg, #8b4513 0%, #a0522d 25%, #cd853f 50%, #daa520 75%, #cd853f 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }

        .cta-button {
          background: linear-gradient(135deg, #8b4513 0%, #a0522d 25%, #cd853f 50%, #a0522d 75%, #8b4513 100%);
          background-size: 200% 100%;
          position: relative;
          overflow: hidden;
          transition: all 0.4s ease;
          animation: glow 3s infinite;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.6s ease;
        }

        .cta-button:hover::before {
          left: 100%;
        }

        .cta-button:hover {
          background-position: 100% 0;
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 15px 35px rgba(139, 69, 19, 0.5);
          animation: none;
        }

        .particle {
          position: absolute;
          pointer-events: none;
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        .tech-orb {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.3), rgba(205, 133, 63, 0.2));
          animation: rotate 20s linear infinite, pulse 4s ease-in-out infinite;
          border: 2px solid rgba(139, 69, 19, 0.4);
        }

        .hero-image {
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.1), rgba(205, 133, 63, 0.05));
          border: 2px solid rgba(139, 69, 19, 0.3);
          backdrop-filter: blur(10px);
          transition: all 0.6s ease;
        }

        .hero-image:hover {
          transform: scale(1.05) rotate(2deg);
          border-color: rgba(139, 69, 19, 0.6);
          box-shadow: 0 25px 50px rgba(139, 69, 19, 0.3);
        }

        .stat-card {
          background: rgba(139, 69, 19, 0.1);
          border: 1px solid rgba(139, 69, 19, 0.3);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          background: rgba(139, 69, 19, 0.2);
          border-color: rgba(139, 69, 19, 0.5);
          transform: translateY(-5px);
        }
      `}</style>

      <div 
        ref={containerRef}
        className="navbar-bg min-h-screen relative overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Tech Orbs */}
          <div className="tech-orb w-32 h-32 top-20 left-10 opacity-30"></div>
          <div className="tech-orb w-20 h-20 top-40 right-20 opacity-40" style={{animationDelay: '2s'}}></div>
          <div className="tech-orb w-24 h-24 bottom-32 left-1/4 opacity-25" style={{animationDelay: '4s'}}></div>
          
          {/* Floating Particles */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              ref={el => particlesRef.current[i] = el}
              className="particle opacity-0 bg-gradient-to-r from-yellow-400 to-orange-500"
              style={{
                width: Math.random() * 8 + 4 + 'px',
                height: Math.random() * 8 + 4 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animationDelay: Math.random() * 6 + 's'
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Main Title */}
              <h1 
                ref={titleRef}
                className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight opacity-0"
              >
                <span className="text-white block">Digital</span>
                <span className="gradient-text block">Innovation</span>
                <span className="text-white block">Agency</span>
              </h1>

              {/* Subtitle */}
              <p 
                ref={subtitleRef}
                className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-lg opacity-0"
              >
                We craft cutting-edge digital experiences through 
                <span className="gradient-text font-semibold"> AI-powered solutions</span>, 
                modern web development, and innovative mobile applications.
              </p>

              {/* CTA Button */}
              <div 
                ref={ctaRef}
                className="opacity-0"
              >
                <button className="cta-button text-white px-10 py-4 rounded-full text-lg font-bold flex items-center gap-3 group">
                  Start Your Project
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div 
                      key={stat.label}
                      ref={el => statsRef.current[index] = el}
                      className="stat-card p-4 rounded-xl text-center opacity-0"
                    >
                      <IconComponent className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                      <div className="text-2xl font-bold text-white">{stat.number}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Content - Service Cards */}
            <div className="space-y-6">
              {/* Hero Image/Graphic */}
              <div 
                ref={heroImageRef}
                className="hero-image w-full h-64 rounded-2xl flex items-center justify-center opacity-0 mb-8"
              >
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                    <Rocket className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="gradient-text text-2xl font-bold">Ready to Launch?</h3>
                </div>
              </div>

              {/* Service Cards */}
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div 
                    key={service.title}
                    ref={el => cardsRef.current[index] = el}
                    className="hero-card p-6 rounded-xl opacity-0 group cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {service.desc}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-yellow-400 group-hover:translate-x-2 transition-all duration-300" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
