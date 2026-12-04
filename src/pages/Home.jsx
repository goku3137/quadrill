import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import { Hammer, Factory, Anchor, Building2, HardHat, TriangleRight, Droplets, Zap, Download } from 'lucide-react';

import commercialDemoImg from '../assets/srv-commercial-demo.jpg';
import marineImg from '../assets/srv-marine-cutting.jpg';
import wireSawingImg from '../assets/wire-sawing-service-updated.jpg';
import hydroImg from '../assets/srv-hydro-demo.jpg';
import coreImg from '../assets/core-drilling-close-up.webp';
import controlledDemolitionImg from '../assets/controlled-demolition.jpg';
import wallSawingServiceImg from '../assets/wall-sawing-service.webp';
import floorSawingServiceImg from '../assets/floor-sawing-service.jpg';
import structuralDismantlingImg from '../assets/structural-dismantling-service.jpg';
import marineQuayWallServiceImg from '../assets/marine-quay-wall-service.jpg';
import concreteBreakingServiceImg from '../assets/concrete-breaking-service.webp';
import pileTrimmingServiceImg from '../assets/pile-trimming-service.webp';
import surfacePreparationServiceImg from '../assets/surface-preparation-service.jpg';
import chemicalAnchoringImg from '../assets/chemical-anchoring-rebar.webp';
import { galleryImages } from '../data/galleryImages';

// 3D Animated Abstract Debris/Structure for the Hero
const FloatingGeometry = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#C6AA7C"
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.85}
          roughness={0.2}
          distort={0.4}
          speed={2}
        />
      </mesh>
    </Float>
  );
};

const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const services = [
    { icon: Zap, title: "Concrete Core Drilling", desc: "Precise circular openings in concrete and asphalt for MEP installations, anchor placements, utility penetrations, and structural adjustments.", img: coreImg },
    { icon: Hammer, title: "Wall Sawing", desc: "Accurate cutting of reinforced concrete walls for doors, windows, shafts, and structural openings. Ensures clean, straight, and vibration-controlled cuts.", img: wallSawingServiceImg },
    { icon: Hammer, title: "Floor Sawing", desc: "Efficient cutting of concrete slabs, pavements, and industrial floors. Used for expansion joints, utility trenches, and controlled slab removal.", img: floorSawingServiceImg },
    { icon: TriangleRight, title: "Wire Sawing", desc: "Specialized cutting for large, thick, or heavily reinforced concrete and steel structures. Ideal for bridges, columns, beams, foundations, and marine structures.", img: wireSawingImg },
    { icon: Anchor, title: "Underwater Cutting and Drilling", desc: "Advanced underwater concrete cutting and drilling for marine and offshore structures. Suitable for quay walls, jetties, bridge foundations, port infrastructure, and underwater demolition works.", img: marineImg },
    { icon: Hammer, title: "Controlled Demolition", desc: "Safe and precise dismantling of structures using engineered methods. Ideal for industrial, commercial, and infrastructure projects requiring vibration-controlled and low-impact demolition.", img: controlledDemolitionImg },
    { icon: Factory, title: "Structural Dismantling", desc: "Systematic dismantling of steel, concrete, and composite structures using engineered sequencing. Ensures safe removal of beams, slabs, columns, and heavy structural components.", img: structuralDismantlingImg },
    { icon: Anchor, title: "Marine Quay Wall Cutting and Removal", desc: "Specialized cutting and removal solutions for marine infrastructure such as quay walls, breakwaters, jetties, and underwater structural components.", img: marineQuayWallServiceImg },
    { icon: Factory, title: "Industrial Demolition", desc: "Complete demolition solutions for factories, plants, warehouses, and industrial facilities. Includes machinery removal, foundation breaking, and structural dismantling with strict safety compliance.", img: commercialDemoImg },
    { icon: Building2, title: "Chemical Anchoring", desc: "High-strength epoxy and chemical rebar anchoring for structural extensions, heavy equipment mounting, and load-bearing concrete connections.", img: chemicalAnchoringImg },
    { icon: HardHat, title: "Pile Breaking/Trimming", desc: "Professional pile trimming and breaking for construction foundations. Ensures accurate leveling and preparation of piles using safe and efficient breaking methods.", img: pileTrimmingServiceImg },
    { icon: HardHat, title: "Concrete Breaking and Removal", desc: "Controlled breaking and removal using hydraulic breakers, robotic demolition machines, and cutting tools. Ideal for renovation, repair, and structural modification projects.", img: concreteBreakingServiceImg },
    { icon: Droplets, title: "Water Jetting/Hydro Demolition", desc: "High-pressure water jetting for precise and non-vibratory removal of damaged or deteriorated concrete. Hydro demolition protects structural integrity, avoids micro-cracks, and is ideal for bridges, tunnels, marine structures, and repair works requiring clean, controlled concrete removal.", img: hydroImg },
    { icon: Factory, title: "Surface Preparation and Grinding", desc: "Industrial-grade grinding and surface preparation for concrete floors and slabs. Provides smooth, level surfaces ready for coatings, flooring, or new installations.", img: surfacePreparationServiceImg }
  ];

  return (
    <div className="w-full bg-brand-dark overflow-hidden">
      
      {/* 3D Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} />
            <Environment preset="city" />
            <FloatingGeometry />
          </Canvas>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-brand-dark/60 to-brand-dark z-10" />

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-20 text-center max-w-5xl mx-auto px-6"
        >
          <motion.h1 
            variants={fadeInUp}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 leading-tight uppercase text-white"
          >
            ENGINEERED FOR <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#E2C799] to-brand-gold drop-shadow-[0_0_20px_rgba(198,170,124,0.45)]">
              DESTRUCTION
            </span>
          </motion.h1>
          <motion.h2
            variants={fadeInUp}
            className="text-sm md:text-base tracking-[0.2em] uppercase font-bold text-brand-blue mb-8"
          >
            Precision Demolition, Concrete & Underwater Cutting Specialists
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed font-sans"
          >
            Quadrill Demolition LLC is a UAE-based specialist contractor backed by an experienced team with 10+ years of industry experience.          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 justify-center items-center font-sans">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-brand-blue text-brand-dark font-black tracking-widest uppercase rounded shadow-[0_0_20px_rgba(198,170,124,0.35)] hover:shadow-[0_0_30px_rgba(198,170,124,0.6)] hover:bg-brand-gold-hover hover:-translate-y-1 transition-all duration-300"
            >
              Request a Quote
            </Link>
            <a 
              href="/Quadrill_Demolition_Brochure.pdf"
              download="Quadrill_Demolition_Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/10 border border-white/20 hover:border-brand-blue/60 hover:bg-white/15 text-white font-bold tracking-widest uppercase rounded flex items-center gap-3 transition-all duration-300 hover:-translate-y-1 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            >
              <Download size={18} className="text-brand-blue" />
              <span>Download Brochure</span>
            </a>
            <Link 
              to="/services" 
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold tracking-widest uppercase rounded hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              View Services
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="relative w-full py-32 px-6 bg-brand-dark">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-7xl mx-auto text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">Our Capabilities</h2>
          <p className="font-sans text-gray-400 text-lg max-w-2xl mx-auto">Engineered solutions for the most complex demolition and structural modification challenges.</p>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={fadeInUp}
              className="group relative bg-brand-card backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden hover:border-brand-blue/50 transition-colors duration-500 flex flex-col h-full"
            >
              {/* Image Header for Card */}
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20 w-12 h-12 bg-black/60 backdrop-blur-md rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-brand-dark group-hover:shadow-[0_0_20px_rgba(198,170,124,0.5)] transition-all duration-500">
                  <service.icon size={24} />
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow relative z-20">
                <h3 className="font-serif text-2xl font-bold mb-4 uppercase">{service.title}</h3>
                <p className="font-sans text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{service.desc}</p>
              </div>
              
              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Gallery Section */}
      <section className="relative w-full py-32 px-6 bg-brand-dark">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-7xl mx-auto text-center"
        >
          <h2 className="font-serif text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">OUR GALLERY</h2>
          <p className="font-sans text-gray-400 text-lg max-w-2xl mx-auto mb-12">Field execution across precision cutting, core drilling, and controlled demolition.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto text-left">
            {galleryImages.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group relative aspect-[4/5] bg-brand-card border border-white/10 overflow-hidden hover:border-brand-blue/60 transition-all duration-500 shadow-lg"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/gallery"
              className="inline-block px-8 py-4 bg-white/10 border border-white/20 hover:border-brand-blue/60 hover:bg-white/15 text-white font-bold tracking-widest uppercase rounded transition-all duration-300"
            >
              Open Full Gallery
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Trust / Stats Section */}
      <section className="relative w-full py-32 border-t border-b border-white/10 bg-black/30">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-24 font-sans"
        >
          {[
            { value: "Zero", label: "Safety Incidents" },
            { value: "10+", label: "Years Experience" },
            { value: "24/7", label: "Readiness" }
          ].map((stat, idx) => (
            <motion.div key={idx} variants={fadeInUp}>
              <h3 className="font-serif text-5xl md:text-7xl font-black text-white mb-2 tracking-tighter">{stat.value}</h3>
              <p className="text-brand-blue font-bold tracking-widest uppercase text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <div className="bg-brand-card backdrop-blur-xl border border-white/5 rounded-3xl p-10 md:p-16 hover:border-brand-blue/30 transition-colors duration-500">
            <h3 className="font-serif text-3xl md:text-5xl font-black text-white mb-6 uppercase">Need a safe and reliable demolition partner?</h3>
            <p className="font-sans text-gray-300 text-lg mb-8">Call us at +971 50 234 0364 or Email info@quadrilldemolition.com</p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-brand-blue text-brand-dark font-black tracking-widest uppercase rounded shadow-[0_0_20px_rgba(198,170,124,0.35)] hover:bg-brand-gold-hover transition-all duration-300">
                Request a Quote
              </Link>
              <a 
                href="/Quadrill_Demolition_Brochure.pdf"
                download="Quadrill_Demolition_Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 border border-white/20 hover:border-brand-blue/60 hover:bg-white/15 text-white font-bold tracking-widest uppercase rounded flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              >
                <Download size={18} className="text-brand-blue" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
