import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { ArrowRight, Sparkle } from "lucide-react";

import gymAppImg from "../assets/gym-app.png";
import gymShopImg from "../assets/gym-shop.png";
import restaurantImg from "../assets/restaurant.png";
import clinicImg from "../assets/clinic.png";
import eventImg from "../assets/event.jpg";
import travelImg from "../assets/travel.jpg";
import clinic22Img from "../assets/clinic22.jpg";

const projects = [
  {
    id: 1,
    title: "FYM – Fitness & Gym App",
    description:
      "A premium fitness tracking ecosystem with real-time stats and personalized training plans.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    live: "https://corefitness-one.vercel.app",
    image: gymAppImg,
  },
  {
    id: 2,
    title: "Gym E-Commerce",
    description:
      "High-performance storefront for premium gym equipment and supplements with seamless checkout.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    live: "https://badger-sigma.vercel.app/",
    image: gymShopImg,
  },
  {
    id: 3,
    title: "Mr. Crispy – Restaurant",
    description:
      "A sophisticated culinary platform with dynamic menu management and brand storytelling.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    live: "https://mrcrispy.vercel.app/",
    image: restaurantImg,
  },
  {
    id: 4,
    title: "Adam Clinic – Booking",
    description:
      "High-reliability medical appointment system with intuitive scheduling and patient flow.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Postgres"],
    live: "https://adam-clinic.vercel.app/",
    image: clinicImg,
  },
  {
  id: 5,
  title: "Green Hopper Events",
  description:
    "A modern event management platform designed for corporate events, celebrations, and brand experiences with inquiry management and seamless client engagement.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
  live: "https://www.greenhopperevents.in/",
  image: eventImg,
},
{
  id: 6,
  title: "Fly Amani Travels",
  description:
    "A professional travel agency website featuring tour packages, destination showcases, booking inquiries, and lead generation.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
  live: "https://www.flyamanitravels.in/",
  image: travelImg,
},
{
  id: 7,
  title: "Zari Dental Clinic",
  description:
    "A complete dental clinic platform with appointment booking, patient management, service showcases, and admin dashboard capabilities.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Admin Panel"],
  live: "https://www.zaridentalclinic.com/",
  image: clinic22Img,
}
];

// Use 3 copies: render middle copy, wrap to it from either side
const COPIES = 10;
const duplicatedProjects = Array.from({ length: COPIES }, () => projects).flat();

const ProjectCard = ({ project }) => {
  return (
    <div className="w-[320px] md:w-[420px] h-[540px] shrink-0 group">
      <div className="glass-panel h-full overflow-hidden flex flex-col transition-all duration-700 group-hover:-translate-y-4 group-hover:shadow-[0_30px_60px_rgba(79,70,229,0.25)] group-hover:border-indigo-500/50">
        {/* Project Image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-indigo-500/10 transition-colors duration-700"></div>

          {/* Badge */}
          <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 scale-90 group-hover:scale-100">
            <div className="bg-indigo-600/90 backdrop-blur-xl text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg border border-white/20">
              Selected Work
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="p-8 flex flex-col flex-grow relative overflow-hidden bg-gradient-to-b from-transparent to-slate-900/20">
          <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-indigo-500/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

          <h3 className="text-2xl md:text-3xl font-black text-white mb-3 group-hover:text-indigo-300 transition-colors tracking-tighter leading-tight">
            {project.title}
          </h3>
          <p className="text-sm text-slate-400 mb-6 line-clamp-3 font-medium leading-relaxed">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-indigo-500/5 border border-indigo-500/10 rounded-lg text-[9px] font-black text-indigo-300 uppercase tracking-[0.2em] group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Button */}
          <div className="mt-auto pt-6 border-t border-white/5 group-hover:border-indigo-500/20 transition-all duration-500">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-white group/btn"
            >
              <span className="relative">
                Experience Demo
                <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-indigo-500 transition-all duration-500 group-hover/btn:w-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
              </span>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover/btn:bg-indigo-600 group-hover/btn:border-indigo-600 group-hover/btn:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all duration-500">
                <ArrowRight
                  size={16}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const MobileCarousel = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollLeft = containerRef.current.scrollLeft;
    const itemWidth = containerRef.current.clientWidth;
    const index = Math.round(scrollLeft / itemWidth);
    if (activeIndex !== index) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    if (isPaused) return;

    const intervalId = setInterval(() => {
      if (containerRef.current) {
        const container = containerRef.current;
        const itemWidth = container.clientWidth;
        let nextIndex = activeIndex + 1;
        
        if (nextIndex >= projects.length) {
          nextIndex = 0;
        }
        
        container.scrollTo({
          left: nextIndex * itemWidth,
          behavior: "smooth"
        });
      }
    }, 3000);

    return () => clearInterval(intervalId);
  }, [activeIndex, isPaused, projects.length]);

  return (
    <div className="w-full flex flex-col items-center mt-12 md:hidden">
      <div 
        ref={containerRef}
        className="w-full flex overflow-x-auto snap-x snap-mandatory pb-8 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        onScroll={handleScroll}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {projects.map((project, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div 
              key={project.id} 
              className="w-full shrink-0 snap-center px-4 sm:px-8 flex justify-center"
            >
              <div className={`w-full max-w-[420px] h-[650px] glass-panel flex flex-col overflow-hidden transition-all duration-500 ease-out ${isActive ? 'scale-100 shadow-[0_20px_50px_rgba(79,70,229,0.3)] border-indigo-500/50' : 'scale-[0.92] opacity-60 border-white/5'}`}>
                
                {/* Image Section */}
                <div className="relative h-[45%] overflow-hidden shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-[2s] ${isActive ? 'scale-105' : 'scale-100'}`}
                  />
                  <div className="absolute inset-0 bg-slate-900/30"></div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow relative bg-gradient-to-b from-transparent to-slate-900/40">
                  <h3 className="text-[28px] sm:text-3xl leading-tight font-black text-white mb-3 tracking-tighter">
                    {project.title}
                  </h3>
                  <p className="text-[15px] sm:text-base text-slate-300 mb-6 leading-relaxed font-medium line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-[10px] sm:text-[11px] font-bold text-indigo-300 uppercase tracking-[0.1em] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="mt-auto pt-6 border-t border-white/10">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 rounded-2xl p-4 transition-colors active:scale-[0.98]"
                    >
                      <span className="text-[13px] sm:text-[14px] font-black uppercase tracking-[0.2em] text-white">
                        View Project
                      </span>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <ArrowRight size={18} className="text-white" />
                      </div>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Indicators */}
      <div className="flex items-center justify-center gap-2.5 mt-2">
        {projects.map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${activeIndex === idx ? 'w-8 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'w-2 bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
};

const Work = () => {
  const carouselRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [ready, setReady] = useState(false);
  const x = useMotionValue(0);

  const speed = 0.6;
  const xRef = useRef(0);
  useEffect(() => {
    const unsub = x.on("change", (v) => { xRef.current = v; });
    return unsub;
  }, [x]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      const setWidth = el.scrollWidth / COPIES;
      // Start in the middle (e.g. 4th copy)
      const startPos = -setWidth * 4;
      x.set(startPos);
      xRef.current = startPos;
      setReady(true);
    });
  }, [x]);

  useAnimationFrame((_, delta) => {
    if (!ready) return;
    const el = carouselRef.current;
    if (!el || isDragging || isHovered) return;

    const setWidth = el.scrollWidth / COPIES;
    let nextX = xRef.current - speed * (delta / 16);

    // Wrap around to keep in the middle range (between 3rd and 7th copy)
    if (nextX <= -setWidth * 7) {
      nextX += setWidth;
    } else if (nextX >= -setWidth * 2) {
      nextX -= setWidth;
    }

    x.set(nextX);
  });

  const handleDragEnd = () => {
    setIsDragging(false);
    const el = carouselRef.current;
    if (!el) return;
    const setWidth = el.scrollWidth / COPIES;
    const currentX = xRef.current;
    
    // Safety wrap after drag
    if (currentX <= -setWidth * 7) {
      x.set(currentX + setWidth);
    } else if (currentX >= -setWidth * 2) {
      x.set(currentX - setWidth);
    }
  };

  return (
    <section
      id="work"
      className="py-32 overflow-hidden bg-transparent relative"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse [animation-duration:8s]"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-12"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-gradient-to-r from-indigo-500 to-transparent"></div>
              <span className="text-indigo-400 text-[11px] font-black uppercase tracking-[0.5em] flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)] animate-pulse"></div>
                Explore My Works
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.85]">
              Strategic <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-200 to-teal-300">
                Innovation.
              </span>
            </h2>
          </div>
          <div className="max-w-sm space-y-6">
            <div className="w-full h-px bg-white/5"></div>
            <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed tracking-tight italic">
              "Every project is an opportunity to push the boundaries of digital
              experience and technical performance."
            </p>
          </div>
        </motion.div>
      </div>

      {/* Desktop Carousel Container */}
      <div
        className="relative group/carousel hidden md:block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-80 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/90 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-80 bg-gradient-to-l from-[#0f172a] via-[#0f172a]/90 to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling Content Wrapper with Padding */}
        <div className="overflow-visible px-24">
          <motion.div
            ref={carouselRef}
            className="flex gap-10 w-max py-12 cursor-grab active:cursor-grabbing"
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -10000, right: 10000 }} // Wide constraints
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            dragElastic={0.05}
            dragTransition={{ power: 0.3, timeConstant: 250 }}
          >
            {duplicatedProjects.map((project, index) => (
              <ProjectCard key={`${project.id}-${index}`} project={project} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile Carousel Container */}
      <MobileCarousel projects={projects} />

      {/* Navigation Instruction */}
      <div className="mt-20 text-center hidden md:block">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="inline-flex items-center gap-6 px-8 py-4 rounded-full bg-slate-900/40 border border-white/5 backdrop-blur-xl shadow-2xl shadow-black/20"
        >
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse [animation-delay:200ms]"></div>
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse [animation-delay:400ms]"></div>
          </div>
          <p className="text-slate-400 text-[11px] uppercase tracking-[0.4em] font-black italic">
            Drag to Navigate or Hover to Freeze
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Work;