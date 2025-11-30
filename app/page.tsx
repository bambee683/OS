"use client";
import Link from "next/link";
import Image from "next/image";
import React from 'react';

// Define the interface for a single project item
interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  link: string;
  image: string;
  openInNewTab: boolean;
}

// Define Skill Item Interface (Kept for completeness, though section is removed)
interface SkillItem {
    id: number;
    title: string;
    description: string;
    icon: React.ReactNode; 
}

// --- CONFIGURATION ---
// Styles based on the reference image (Deep Teal/Cyan background, simple text, Pink/Red accent)
const BACKGROUND_COLOR = "bg-[#132A39]"; // Deep Teal/Cyan from image
const CARD_BG_COLOR = "bg-[#173244]";   // Slightly lighter card background (Dark Teal)
const ACCENT_COLOR_CLASS = "text-[#E73C58]"; // Vibrant Red/Pink - Keeping existing accent for contrast
const HOVER_ACCENT_COLOR_CLASS = "hover:text-[#F07388]";
const NAME = "LENJOHN OPALONG"; // Updated Name

// Explicit dimensions for Project Cards (no longer strictly needed but kept for cleanliness)
const PROJECT_IMAGE_WIDTH = 400;
const PROJECT_IMAGE_HEIGHT = 250; 


export default function Home(): React.JSX.Element {
  
  const portfolioItems: PortfolioItem[] = [
    // REMOVED: Digital Graphics App UI
    
    {
      id: 2,
      title: "FCFS Scheduler Simulator",
      description:
        "A simulator for the First-Come, First-Served (FCFS) CPU scheduling algorithm, visualizing process execution.",
      link: "/projects/fcfs",
      image: "/7-evelyn.png", 
      openInNewTab: true,
    },
    {
      id: 3,
      title: "Bisakol Shop E-Commerce Shop",
      description:
        "A simple e-commerce site mock-up featuring product browsing, search, cart, and secure checkout process.",
      link: "https://bisakolshop.vercel.app/",
      image: "/7-evelyn.png", 
      openInNewTab: true,
    },
  ];

  // The skillItems array is kept but no longer rendered in a dedicated section
  const skillItems: SkillItem[] = [
    {
        id: 1,
        title: "Front-end Development",
        description: "Building responsive and performant user interfaces using modern frameworks like React and Next.js.",
        icon: '💻',
    },
    {
        id: 2,
        title: "UI/UX Design",
        description: "Designing intuitive user experiences and visually appealing interfaces for web and mobile applications.",
        icon: '🎨',
    },
    {
        id: 3,
        title: "Back-end Integration",
        description: "Connecting the front-end to robust APIs and databases using Node.js and Express.",
        icon: '⚙️',
    },
    {
        id: 4,
        title: "Database Management",
        description: "Experience with PostgreSQL, MongoDB, and optimizing data retrieval for performance.",
        icon: '🗄️',
    },
    {
        id: 5,
        title: "Cloud Deployment",
        description: "Deploying and managing applications on platforms like Vercel and Netlify.",
        icon: '☁️',
    },
    {
        id: 6,
        title: "Technical Writing",
        description: "Creating clear documentation and guides for complex application features.",
        icon: '📝',
    },
  ];

  const heroImage = "/oplong.jpg"; 

  return (
    <main className={`min-h-screen text-white font-sans ${BACKGROUND_COLOR}`}>
      
      {/* Top Bar / Navigation (UPDATED) */}
      <nav className="flex items-center justify-between py-8 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="flex items-center">
          {/* Logo/Name simplified to 'Herry' style from the image */}
          <span className="font-extrabold text-2xl tracking-wider text-white">
            Lenjohn
          </span>
        </div>
        <div className="flex space-x-8">
          {/* Navigation links simplified to Home, About, Portfolio, Contact */}
          <Link href="#" className={`text-sm font-light hover:text-white/80 transition-colors`}>
            Home
          </Link>
          <Link href="#about" className={`text-sm font-light hover:text-white/80 transition-colors`}>
            About
          </Link>
          <Link href="#portfolio" className={`text-sm font-light hover:text-white/80 transition-colors`}>
            Portfolio
          </Link>
          <Link href="#contact" className={`text-sm font-light hover:text-white/80 transition-colors`}>
            Contact
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 md:p-16 relative">
        
        {/* Social Sidebar (Removed - Does not fit the reference image style) */}
        

        {/* Hero Section (Matches image style) */}
        <section className="py-20 flex flex-col-reverse lg:flex-row items-center justify-between relative min-h-[70vh]">
          
          {/* Text Content (Left Side - Aligned to match the image) */}
          <div className="lg:w-3/5 mb-10 lg:mb-0">
            {/* "Hello!" */}
            <h1 className="text-6xl md:text-8xl font-extrabold leading-tight mb-4">
              Hello!
            </h1>
            {/* "I Am Herry Jason" */}
            <h2 className="text-6xl md:text-8xl font-extrabold leading-tight mb-4">
              I Am <span className="text-white">Lenjohn Opalong</span>
            </h2>
            {/* Description */}
            <p className="text-lg text-white/70 mb-10 max-w-lg">
              I'm a Web Developer with extensive experience for over 5 years. My expertise is to create and Websites design, graphic design and many more...
            </p>
            <div className="flex space-x-6">
              {/* BUTTON 1: See Portfolio (Bordered White/Light Gray, matches image's button) */}
              <Link href="#portfolio" className={`border border-white/80 text-white font-semibold px-8 py-3 rounded-md hover:border-white hover:bg-white/10 transition-colors`}>
                SEE PORTFOLIO
              </Link>
              {/* BUTTON 2: Contact Me (Removed - Only one button in the reference image) */}
            </div>
          </div>

          {/* Image/Illustration (Right Side) - Styled to look like the reference image */}
          <div className="lg:w-2/5 flex justify-center lg:justify-end relative h-[400px] w-full lg:h-[600px] lg:w-[450px] mb-10 lg:mb-0">
            {/* This div creates the space and context for the image */}
            <div className="absolute top-0 right-0 w-full h-full lg:w-[450px]">
                <Image
                    src={heroImage}
                    alt="Lenjohn Opalong Illustration"
                    fill
                    objectFit="cover" 
                    className="opacity-90 object-top" // Adjust object position to simulate the original image
                    priority
                />
            </div>
          </div>
        </section>

        <hr className="border-gray-800 my-20" />

        {/* ABOUT ME Section (Minimalist Style - No Image) */}
        <section id="about" className="my-20 flex flex-col items-start"> 
            
            <div className="w-full">
                <h2 className="text-sm tracking-widest text-white/70 mb-2">ABOUT ME</h2>
                <h3 className="text-5xl font-extrabold mb-4">
                    I AM AVAILABLE FOR <span className={ACCENT_COLOR_CLASS}>WEB DEV PROJECTS</span>
                </h3>
                <p className="text-lg text-white/60 leading-relaxed mb-6 max-w-4xl">
                  I'm **Lenjohn Opalong**, a dedicated Web Developer specializing in transforming concepts into highly functional and visually immersive digital experiences. My proficiency lies in **Front-end Development**, where I leverage **React** and **Next.js** to construct fast, scalable, and responsive user interfaces. I combine robust technical execution with a strong understanding of **UI/UX principles** to ensure every project is not only performant but also intuitive and engaging for the end-user.
                </p>
              
            </div>
        </section>

        <hr className="border-gray-800 my-20" />

        {/* Portfolio Section (2-column grid) */}
        <section id="portfolio" className="my-20">
          <div className="mb-12">
            <h2 className="text-sm tracking-widest text-white/70 mb-2">MY WORK</h2>
            <h3 className="text-5xl font-extrabold">RECENT PROJECTS</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {portfolioItems.map((project) => (
              <div
                key={project.id}
                className={`${CARD_BG_COLOR} rounded-lg shadow-xl border border-gray-700/50 hover:border-[#E73C58] transition-all duration-300`}
              >
                {/* Image has been removed */}

                <div className="p-6">
                  <span className={`text-xs tracking-widest ${ACCENT_COLOR_CLASS} mb-1 block`}>
                    Website Design, App Design
                  </span>
                  <h4 className="text-xl font-bold mb-3">{project.title}</h4>
                  <p className="text-sm text-white/60 mb-4">
                    {project.description}
                  </p>
                  <Link
                    href={project.link}
                    className={`text-sm font-semibold ${ACCENT_COLOR_CLASS} ${HOVER_ACCENT_COLOR_CLASS} transition-colors`}
                    target={project.openInNewTab ? "_blank" : "_self"}
                    rel={project.openInNewTab ? "noopener noreferrer" : ""}
                  >
                    View Project &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REMOVED: SKILLS/SERVICES Section */}

        <hr className="border-gray-800 my-20" />


        {/* Contact Section (Connect with me style) */}
        <section
          id="contact"
          className="my-20 p-8 bg-gray-800 rounded-lg border-2 border-gray-700/50"
        >
            <h3 className="text-5xl font-extrabold mb-6">
                Connect with me
            </h3>
            
            <form className="max-w-xl mx-auto space-y-4">
                <input
                    type="email"
                    placeholder="Email"
                    className={`w-full p-4 ${CARD_BG_COLOR} border border-gray-700 rounded-md placeholder-white/50 focus:border-[#E73C58] focus:ring-0 outline-none transition-colors`}
                />
                <textarea
                    placeholder="Message"
                    rows={5}
                    className={`w-full p-4 ${CARD_BG_COLOR} border border-gray-700 rounded-md placeholder-white/50 focus:border-[#E73C58] focus:ring-0 outline-none transition-colors`}
                />
                <button
                    type="submit"
                    className={`w-full bg-[#E73C58] text-white font-semibold px-8 py-3 text-lg rounded-md hover:bg-[#F07388] transition-colors`}
                >
                    Stay Connected
                </button>
            </form>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-sm text-white/50">
        <p>
          &copy; {new Date().getFullYear()} **{NAME}**. All rights
          reserved.
        </p>
      </footer>
    </main>
  );
}