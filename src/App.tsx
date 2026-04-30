import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  Sun, 
  Droplets, 
  Settings, 
  Cpu, 
  Code2, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  Phone, 
  Globe, 
  ChevronRight, 
  ExternalLink, 
  Award,
  Menu,
  X,
  Send,
  Leaf,
  Wind,
  Battery
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import myphoto from "@/assets/picture1.png";
import profile from "@/assets/profile.jpeg";
import myvideo from "@/assets/trackingvideo.mp4";
import smartgrid from "@/assets/smartgridenergymodelling.png";
import solartracking from "@/assets/solartracking.png";
import solar from "@/assets/solar.jpeg";
// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md shadow-sm border-b`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <img 
              src={profile} 
              alt="Profile" 
              className="h-8 w-8 rounded-full object-cover border border-slate-200"
            />
            <span className="font-bold text-xl tracking-tight text-slate-900">CHERIA ALLELUA</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-600 max-w-2xl mx-auto text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1.5 bg-blue-600 mx-auto mt-6 rounded-full" />
  </div>
);

const Hero = () => (
  // <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-slate-50">
  //   <div className="absolute inset-0 z-0">
  //     <img 
  //       src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ba72d630-a87e-4e0c-b39c-fd2eeae321ac/hero-bg-7f9b8d11-1776938479752.webp" 
  //       alt="Sustainable Energy Background" 
  //       className="w-full h-full object-cover opacity-15"
  //     />
  //     <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-slate-50" />
  //   </div>

  //   <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
  //     <div className="max-w-4xl mx-auto text-center">
  //       <motion.div
  //         initial={{ opacity: 0, scale: 0.9 }}
  //         animate={{ opacity: 1, scale: 1 }}
  //         transition={{ duration: 0.5 }}
  //         className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-6 border border-blue-100"
  //       >
  //         <Zap className="h-4 w-4" /> Energy Engineering Student
  //       </motion.div>
        
  //       <motion.h1 
  //         initial={{ opacity: 0, y: 30 }}
  //         animate={{ opacity: 1, y: 0 }}
  //         transition={{ duration: 0.7, delay: 0.2 }}
  //         className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight"
  //       >
  //         UMUGWANEZA <span className="text-blue-600">CHERIA ALLELUA</span>
  //       </motion.h1>

  //       <motion.p 
  //         initial={{ opacity: 0, y: 30 }}
  //         animate={{ opacity: 1, y: 0 }}
  //         transition={{ duration: 0.7, delay: 0.4 }}
  //         className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed italic"
  //       >
  //         “Designing clean, efficient energy systems to reduce dependence on petroleum and power the future.”
  //       </motion.p>

  //       <motion.div 
  //         initial={{ opacity: 0, y: 30 }}
  //         animate={{ opacity: 1, y: 0 }}
  //         transition={{ duration: 0.7, delay: 0.6 }}
  //         className="flex flex-col sm:flex-row items-center justify-center gap-4"
  //       >
  //         <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg" asChild>
  //           <a href="#projects">Explore My Work</a>
  //         </Button>
  //         <Button size="lg" variant="outline" className="h-12 px-8 text-lg bg-white" asChild>
  //           <a href="#contact">Contact Me</a>
  //         </Button>
  //       </motion.div>
  //     </div>
  //   </div>

  //   <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block animate-bounce">
  //     <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center pt-2">
  //       <div className="w-1 h-2 bg-slate-400 rounded-full" />
  //     </div>
  //   </div>
  // </section>
//   <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-slate-50">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//   <div className="grid md:grid-cols-2 gap-10 items-center">

//     {/* LEFT SIDE - TEXT */}
//     <div className="text-center md:text-left">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.5 }}
//         className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-6 border border-blue-100"
//       >
//         <Zap className="h-4 w-4" /> Energy Engineering Student
//       </motion.div>

//       <motion.h1 
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7, delay: 0.2 }}
//         className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight"
//       >
//         UMUGWANEZA <span className="text-blue-600">CHERIA ALLELUA</span>
//       </motion.h1>

//       <motion.p 
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7, delay: 0.4 }}
//         className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed italic"
//       >
//         “Designing clean, efficient energy systems to reduce dependence on petroleum and power the future.”
//       </motion.p>

//       <motion.div 
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7, delay: 0.6 }}
//         className="flex flex-col sm:flex-row items-center md:items-start gap-4"
//       >
//         <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg" asChild>
//           <a href="#projects">Explore My Work</a>
//         </Button>
//         <Button size="lg" variant="outline" className="h-12 px-8 text-lg bg-white" asChild>
//           <a href="#contact">Contact Me</a>
//         </Button>
//       </motion.div>
//     </div>

//     {/* RIGHT SIDE - FULL LENGTH IMAGE */}
//     <motion.div
//       initial={{ opacity: 0, x: 50 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.8 }}
//       className="flex justify-center"
//     >
//       <img
//         src={myphoto} // <-- replace with your image path
//         alt="Full Length Portrait"
//         className="max-h-[600px] w-auto object-contain"
//       />
//     </motion.div>

//   </div>
// </div>
//   </section>
<section className="relative min-h-screen flex items-center pt-24 md:pt-28 overflow-hidden bg-black text-white">

  {/* Background gradient glow */}
  <div className="absolute inset-0 bg-[#13131b]"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="grid md:grid-cols-2 gap-10 items-start">

      {/* LEFT SIDE - TEXT */}
      <div className="text-center md:text-left">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold mb-6 border border-white/10"
        >
          <Zap className="h-4 w-4" /> Energy Engineering Student
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight"
        >
          UMUGWANEZA <span className="text-blue-400">CHERIA ALLELUA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed italic"
        >
          “Designing clean, efficient energy systems to reduce dependence on petroleum and power the future.”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center md:items-start gap-4"
        >
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg" asChild>
            <a href="#projects">Explore My Work</a>
          </Button>

          <Button size="lg" variant="outline" className="h-12 px-8 text-lg bg-white border-white text-black hover:bg-black hover:text-white" asChild>
            <a href="#contact">Contact Me</a>
          </Button>
        </motion.div>
      </div>

      {/* RIGHT SIDE - IMAGE WITH BLEND EFFECT */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="relative">
          {/* Soft glow behind image */}
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

          <img
            src={myphoto}
            alt="Full Length Portrait"
            className="h-[650px] w-auto object-cover object-top rounded-xl"
          />
        </div>
      </motion.div>

    </div>
  </div>
</section>

);

const About = () => (
  <section id="about" className="py-24 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">

  {/* TEXT */}
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="lg:w-1/2 space-y-6"
  >
    {/* your full text content here */}
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">About Me</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Passionate about Electrification & Sustainability</h2>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
            <p>
              I am a final-year Energy Engineering student at the University of Rwanda with a strong background in mathematics and system analysis. My interests have evolved from agricultural energy solutions to a broader focus on sustainable energy systems and electrification.
            </p>
            <p>
              I am passionate about developing solutions that reduce reliance on petroleum products by promoting clean, efficient electrical energy systems. My work combines renewable energy, system optimization, and smart technologies to address real-world energy challenges in both rural and urban contexts.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Leaf className="h-5 w-5" /></div>
              <span className="font-semibold text-slate-700">Sustainability</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg text-green-600"><Zap className="h-5 w-5" /></div>
              <span className="font-semibold text-slate-700">Efficiency</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg text-orange-600"><Settings className="h-5 w-5" /></div>
              <span className="font-semibold text-slate-700">Innovation</span>
            </div>
          </div>
  </motion.div>

  {/* VIDEO */}
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="lg:w-1/2 relative"
  >
    <div className="absolute inset-0 bg-blue-200 blur-3xl opacity-30 rounded-3xl scale-90"></div>

    <div className="relative w-full h-[400px] overflow-hidden rounded-2xl shadow-2xl">
      <video
        src={myvideo}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  </motion.div>

</div>
    </div>
  </section>
);

const Skills = () => {
  const categories = [
    {
      title: "Technical Skills",
      icon: <Cpu className="h-6 w-6" />,
      skills: [
        "Energy System Modeling & Simulation (MATLAB, Simulink)",
        "Electrical Energy Systems & Efficiency Analysis",
        "Thermodynamics & Heat Transfer Applications",
        "Energy Management & Optimization"
      ]
    },
    {
      title: "Engineering Tools",
      icon: <Settings className="h-6 w-6" />,
      skills: [
        "SOLIDWORKS (CSWA Certified)",
        "AutoCAD MEP (System Design)",
        "HOMER Pro (Hybrid Analysis)"
      ]
    },
    {
      title: "Programming & IoT",
      icon: <Code2 className="h-6 w-6" />,
      skills: [
        "Arduino & ESP32 Systems",
        "Python & Java (Foundations)",
        "Sensor Integration & Smart Automation"
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="Combining technical depth with cutting-edge engineering tools.">
          Core Expertise
        </SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-shadow bg-white overflow-hidden group">
                <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-green-500 to-orange-500" />
                <CardHeader>
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <CardTitle className="text-xl">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {cat.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-3 text-slate-600">
                        <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Solar-Powered Smart Irrigation System",
      description: "Designed an IoT-based irrigation system using ESP32 and sensors to optimize water use and improve energy efficiency in agriculture.",
      problem: "Inefficient water use and high labor costs in traditional farming.",
      solution: "Automated sensor-driven system powered by renewable energy.",
      impact: "Reduced water waste by 40% and eliminated manual pump operation.",
      tags: ["IoT", "ESP32", "Agriculture", "Solar"],
      image: solar
    },
    {
      title: "Smart Grid Energy Modeling",
      description: "Developed a simulation model in MATLAB and Simulink to analyze efficient energy distribution integrating renewable sources.",
      problem: "Stability issues when integrating intermittent renewable sources into the grid.",
      solution: "Sophisticated MATLAB/Simulink modeling for balanced distribution.",
      impact: "Proposed a framework that improves grid reliability by 25%.",
      tags: ["MATLAB", "Simulink", "Smart Grid", "Sustainability"],
      image: smartgrid
    },
    {
      title: "Solar Tracking System",
      description: "Built an automated system to maximize solar panel efficiency using Arduino-based control.",
      problem: "Static solar panels lose efficiency as the sun moves.",
      solution: "Dual-axis tracking system that follows the sun's path.",
      impact: "Increased energy capture efficiency by approximately 35%.",
      tags: ["Arduino", "Mechanical Design", "Energy Efficiency"],
      image: solartracking
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="Applying engineering principles to solve real-world energy challenges.">
          Key Projects
        </SectionHeading>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="flex flex-col"
            >
              <Card className="flex-1 overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={proj.image}
                    alt={proj.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    {proj.tags.map(tag => (
                      <Badge key={tag} className="bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{proj.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-slate-600 leading-relaxed text-base">
                    {proj.description}
                  </CardDescription>
                  <div className="space-y-3 pt-2">
                    <div className="text-sm">
                      <strong className="text-slate-900 block mb-1">The Problem:</strong>
                      <span className="text-slate-600">{proj.problem}</span>
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900 block mb-1">The Solution:</strong>
                      <span className="text-slate-600">{proj.solution}</span>
                    </div>
                    <div className="text-sm">
                      <strong className="text-blue-600 block mb-1 uppercase tracking-wider text-xs font-bold italic">Impact:</strong>
                      <span className="text-slate-700 font-medium">{proj.impact}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceEducation = () => {
  const experiences = [
    {
      title: "Internship: Center of Excellence in Energy",
      org: "University of Rwanda",
      period: "2024 - Present",
      description: "Worked on energy-related research and gained exposure to practical system applications and data analysis.",
      icon: <Briefcase className="h-5 w-5" />
    },
    {
      title: "Technical Exposure & Field Analysis",
      org: "Multiple Power Plants",
      period: "2023 - 2024",
      description: "Visited and analyzed real systems at Shema Power Plant, Gihira Hydropower Plant, Gishoma Peat Power Plant, and Birembo Substation.",
      icon: <ExternalLink className="h-5 w-5" />
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Energy Engineering",
      org: "University of Rwanda",
      period: "2022 – 2026",
      description: "Specializing in electrical energy systems, sustainability, and system modeling.",
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      degree: "High School Diploma",
      org: "Lycee Notre Dame de Citeaux",
      period: "2015 – 2021",
      description: "Focused on Mathematics, Physics, and Chemistry.",
      icon: <GraduationCap className="h-5 w-5" />
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Experience</h2>
            </div>
            
            <div className="space-y-8 relative before:absolute before:left-[1.65rem] before:top-4 before:bottom-4 before:w-0.5 before:bg-blue-100">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={exp.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-14"
                >
                  <div className="absolute left-0 top-1 p-2 bg-white border-2 border-blue-600 rounded-full z-10 text-blue-600 shadow-sm">
                    {exp.icon}
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{exp.title}</h3>
                    <p className="text-blue-600 font-medium mb-3">{exp.org}</p>
                    <p className="text-slate-600">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-green-600 text-white rounded-xl shadow-lg shadow-green-200">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Education</h2>
            </div>
            
            <div className="space-y-8 relative before:absolute before:left-[1.65rem] before:top-4 before:bottom-4 before:w-0.5 before:bg-green-100">
              {education.map((edu, idx) => (
                <motion.div 
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-14"
                >
                  <div className="absolute left-0 top-1 p-2 bg-white border-2 border-green-600 rounded-full z-10 text-green-600 shadow-sm">
                    {edu.icon}
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                      {edu.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{edu.degree}</h3>
                    <p className="text-green-600 font-medium mb-3">{edu.org}</p>
                    <p className="text-slate-600">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-orange-500 text-white rounded-xl shadow-lg shadow-orange-200">
                <Award className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Certifications</h2>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
              {[
                "Certified SOLIDWORKS Associate (CSWA)",
                "GREATER Summer School 2025 (IoT in Energy Systems)",
                "Certificate – UR Center of Excellence Participation"
              ].map(cert => (
                <div key={cert} className="flex items-center gap-4 group">
                  <div className="h-2 w-2 rounded-full bg-orange-500 group-hover:scale-150 transition-transform" />
                  <span className="text-lg font-medium text-slate-700">{cert}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200">
                <Globe className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Languages</h2>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
              {[
                { name: "English", level: "Fluent", progress: 95, color: "bg-blue-600" },
                { name: "French", level: "Good", progress: 75, color: "bg-blue-400" },
                { name: "Kinyarwanda", level: "Native", progress: 100, color: "bg-green-600" }
              ].map(lang => (
                <div key={lang.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">{lang.name}</span>
                    <span className="text-slate-500 text-sm font-medium">{lang.level}</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full ${lang.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="Looking for collaboration or professional opportunities in energy engineering? Let's connect.">
            Get In Touch
          </SectionHeading>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">Contact Information</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  I'm currently looking for new opportunities in sustainable energy, smart grids, and electrification projects.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                    <p className="text-xl font-bold text-slate-800">+250 783 416 115</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="p-4 bg-green-50 text-green-600 rounded-2xl group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Email</p>
                    <p className="text-xl font-bold text-slate-800">umugwanezahalleluiah@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex gap-4">
                <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Wind className="h-10 w-10 animate-spin-slow" />
                </div>
                <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                  <Battery className="h-10 w-10" />
                </div>
                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                  <Sun className="h-10 w-10" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <Input 
                    required 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-14 bg-white border-slate-200 focus:ring-blue-600 rounded-xl px-6"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <Input 
                    required 
                    type="email" 
                    placeholder="your@email.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-14 bg-white border-slate-200 focus:ring-blue-600 rounded-xl px-6"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <Textarea 
                    required 
                    placeholder="How can I help you?" 
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-white border-slate-200 focus:ring-blue-600 rounded-xl px-6 py-4 resize-none"
                  />
                </div>
                <Button 
                  disabled={isSubmitting} 
                  className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-white py-16">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center text-center space-y-8">
        <div className="flex items-center gap-2">
          <Zap className="h-10 w-10 text-blue-400" />
          <span className="font-bold text-2xl tracking-tighter">CHERIA ALLELUA</span>
        </div>
        
        <p className="max-w-2xl text-slate-400 text-lg leading-relaxed italic">
          “Focused on electrification, sustainability, and engineering solutions for a world beyond petroleum.”
        </p>

        <div className="w-full max-w-4xl h-px bg-white/10" />

        <div className="flex flex-col md:flex-row justify-between w-full items-center gap-6 text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} UMUGWANEZA CHERIA ALLELUA. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceEducation />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}