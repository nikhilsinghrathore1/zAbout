"use client"
import { useState, useEffect, useRef } from 'react';
import img1 from "../../public/founder1.jpeg"
import img2 from "../../public/IMG_20230129_015843.jpg"

import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Rocket, ShieldCheck, Users, Cpu, Twitter, Github, MessageCircle, ArrowRight, 
  Sparkles, Zap, Award, Calendar, MapPin, Linkedin, Globe, BookOpen, 
  TrendingUp, Target, Eye, Heart, Star, Code, Brain, Trophy
} from "lucide-react"

function Section({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return <section className={`relative mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 ${className}`}>{children}</section>
}

function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const heroRef = useRef(null);
  const cursorGlowRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
        
        // Update cursor glow position
        if (cursorGlowRef.current) {
          cursorGlowRef.current.style.transform = `translate(${e.clientX - rect.left - 150}px, ${e.clientY - rect.top - 150}px)`;
        }
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      heroElement.addEventListener('mouseenter', () => setIsHovered(true));
      heroElement.addEventListener('mouseleave', () => setIsHovered(false));
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove);
        heroElement.removeEventListener('mouseenter', () => setIsHovered(true));
        heroElement.removeEventListener('mouseleave', () => setIsHovered(false));
      }
    };
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative overflow-hidden min-h-[100vh] flex items-center bg-black"
      style={{
        background: `
          radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(147, 51, 234, 0.15), transparent 50%),
          radial-gradient(circle at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, rgba(168, 85, 247, 0.12), transparent 50%),
          black
        `
      }}
    >
      {/* Custom Cursor Glow */}
      <div 
        ref={cursorGlowRef}
        className={`fixed w-80 h-80 pointer-events-none z-50 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        style={{
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.1) 0%, rgba(168, 85, 247, 0.05) 30%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(20px)',
        }}
      />

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => {
          const size = 80 + (i * 50);
          const initialX = (i * 18) + 5;
          const initialY = (i * 15) + 10;
          
          return (
            <div
              key={`shape-${i}`}
              className="absolute opacity-5"
              style={{
                left: `${initialX}%`,
                top: `${initialY}%`,
                width: `${size}px`,
                height: `${size}px`,
                transform: `
                  translate(
                    ${(mousePosition.x - 50) * (0.1 + i * 0.02)}px, 
                    ${(mousePosition.y - 50) * (0.1 + i * 0.02)}px
                  ) 
                  rotate(${(mousePosition.x + mousePosition.y) * 0.3 + i * 30}deg)
                `,
                transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              }}
            >
              {i % 3 === 0 && (
                <div className="w-full h-full border border-purple-500/20 rounded-full" />
              )}
              {i % 3 === 1 && (
                <div className="w-full h-full border border-purple-400/15 rotate-45" />
              )}
              {i % 3 === 2 && (
                <div className="w-full h-full bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-full" />
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Gradient Orbs */}
      <div 
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl transition-all duration-1000"
        style={{
          left: `${mousePosition.x * 0.8}%`,
          top: `${mousePosition.y * 0.6}%`,
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.4), rgba(168, 85, 247, 0.2), transparent)',
          transform: `scale(${1 + (isHovered ? 0.2 : 0)})`,
        }}
      />
      
      <div 
        className="absolute w-80 h-80 rounded-full opacity-15 blur-3xl transition-all duration-1200"
        style={{
          right: `${(100 - mousePosition.x) * 0.7}%`,
          bottom: `${(100 - mousePosition.y) * 0.5}%`,
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3), rgba(147, 51, 234, 0.2), transparent)',
          transform: `scale(${1 + (isHovered ? 0.3 : 0)}) rotate(${mousePosition.x * 2}deg)`,
        }}
      />

      <Section className="relative z-10 text-center py-32">
        <div 
          className="mb-10 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/15 to-purple-600/15 border border-purple-500/30 backdrop-blur-lg shadow-2xl transition-all duration-500 hover:shadow-purple-500/40 hover:scale-105"
          style={{
            transform: `translateY(${Math.sin(mousePosition.x * 0.02) * 3}px)`,
          }}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <Users className="w-5 h-5 text-purple-400" />
          <span className="text-base font-semibold bg-gradient-to-r from-purple-300 to-purple-400 bg-clip-text text-transparent">
            Meet the Visionaries Behind ZeroLag
          </span>
        </div>
        
        <h1 
          className="font-display text-6xl sm:text-7xl md:text-8xl font-bold mb-8 leading-tight transition-transform duration-300"
          style={{
            transform: `
              perspective(1000px) 
              rotateX(${(mousePosition.y - 50) * -0.05}deg) 
              rotateY(${(mousePosition.x - 50) * 0.05}deg)
              translateZ(0)
            `,
          }}
        >
          <span 
            className="bg-gradient-to-r from-white via-purple-200 to-purple-300 bg-clip-text text-transparent drop-shadow-2xl"
            style={{
              backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 8s ease-in-out infinite',
            }}
          >
            About ZeroLag
          </span>
        </h1>
        
        <p 
          className="max-w-4xl mx-auto text-2xl text-gray-300 mb-12 leading-relaxed font-light transition-all duration-500"
          style={{
            transform: `translateY(${Math.cos(mousePosition.y * 0.01) * 5}px)`,
          }}
        >
          The revolutionary story behind the world's first{' '}
          <span 
            className="text-purple-400 font-semibold transition-colors duration-300 hover:text-purple-300"
            style={{
              textShadow: isHovered ? '0 0 20px rgba(147, 51, 234, 0.5)' : 'none',
            }}
          >
            decentralized AI Agent Marketplace
          </span>{' '}
          and the brilliant minds building the future of autonomous digital economies.
        </p>
        
        {/* Enhanced CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link href="#founders">
            <Button 
              className="group px-10 py-5 text-xl bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white shadow-2xl shadow-purple-500/25 transition-all duration-300 hover:shadow-purple-500/40 hover:scale-105 rounded-2xl"
              style={{
                transform: `translateY(${Math.sin((mousePosition.x + mousePosition.y) * 0.01) * 2}px)`,
                boxShadow: isHovered 
                  ? '0 20px 40px rgba(147, 51, 234, 0.4), 0 0 0 1px rgba(147, 51, 234, 0.2)'
                  : '0 10px 25px rgba(147, 51, 234, 0.25)',
              }}
            >
              Meet Our Founders
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
          <Link href="/marketplace">
            <Button 
              variant="outline" 
              className="px-10 py-5 text-xl border-2 border-gray-600 bg-gray-900/30 hover:bg-gray-800/50 text-white backdrop-blur-lg transition-all duration-300 hover:border-purple-400 rounded-2xl"
              style={{
                transform: `translateY(${Math.cos((mousePosition.x + mousePosition.y) * 0.01) * -2}px)`,
                borderColor: isHovered 
                  ? `rgba(147, 51, 234, ${0.6 + Math.sin(mousePosition.x * 0.02) * 0.2})`
                  : 'rgb(75, 85, 99)',
              }}
            >
              Explore Marketplace
            </Button>
          </Link>
        </div>
      </Section>

      {/* Interactive Border Glow */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `
            linear-gradient(
              ${mousePosition.x * 3.6}deg,
              transparent,
              rgba(147, 51, 234, 0.1) ${mousePosition.y * 0.5}%,
              transparent
            )
          `,
        }}
      />

      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          25% { background-position: 100% 50%; }
          50% { background-position: 100% 100%; }
          75% { background-position: 0% 100%; }
        }
      `}</style>
    </div>
  );
}


function FounderStory() {
  return (
    <Section className="py-32" id="founders">
      <div className="text-center mb-20">
        <h2 className="font-display text-5xl md:text-6xl mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
          Our Founding Team
        </h2>
        <p className="text-2xl text-slate-400 max-w-3xl mx-auto">
          Two visionaries united by a shared mission to democratize AI through blockchain technology
        </p>
      </div>

      {/* Co-Founders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        {/* Karan Hazra */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-10 backdrop-blur-sm border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-center">
              {/* Profile Image */}
              <div className="relative w-56 h-56 mx-auto mb-8">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border-4 border-cyan-400/30 flex items-center justify-center overflow-hidden">
                  <Image
                    src={img1}
                    alt="Karan Hazra - Co-Founder"
                    width={224}
                    height={224}
                    className="rounded-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full border-4 border-slate-800 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="font-display text-4xl font-bold mb-1 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
                Karan Hazra
              </h3>
              <p className="text-sm text-cyan-400/60 mb-4 font-medium">aka (showymato)</p>
              <p className="text-cyan-400 font-bold text-xl mb-6">Co-Founder & Chief Executive Officer</p>
              
              {/* Bio */}
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Former Flutter developer who transitioned into blockchain technology. Winner of multiple national Web3 hackathons and has collaborated with OpenXAI on cutting-edge AI projects.
              </p>
              
              {/* Social Links */}
              <div className="flex justify-center gap-4 mb-8">
                <Link href="https://twitter.com/showyamato11" target="_blank" className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-cyan-400 transition-all duration-200 hover:scale-110">
                  <Twitter className="w-6 h-6" />
                </Link>
                <Link href="https://t.me/showyamato11" target="_blank" className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-cyan-400 transition-all duration-200 hover:scale-110">
                  <MessageCircle className="w-6 h-6" />
                </Link>
                <Link href="https://github.com/showymato" target="_blank" className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-cyan-400 transition-all duration-200 hover:scale-110">
                  <Github className="w-6 h-6" />
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-slate-800/30 border border-cyan-500/20">
                  <div className="text-3xl font-bold text-cyan-400 mb-1">3+</div>
                  <div className="text-sm text-slate-400">Years in Tech</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/30 border border-blue-500/20">
                  <div className="text-3xl font-bold text-blue-400 mb-1">15+</div>
                  <div className="text-sm text-slate-400">Hackathons Won</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Nikhil Rathore */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-10 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-center">
              {/* Profile Image */}
              <div className="relative w-56 h-56 mx-auto mb-8">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400/20 to-pink-500/20 border-4 border-purple-400/30 flex items-center justify-center overflow-hidden">
                  <Image
                    src={img2}
                    alt="Nikhil Rathore - Co-Founder"
                    width={224}
                    height={224}
                    className="rounded-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-slate-800 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="font-display text-4xl font-bold mb-1 bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                Nikhil Rathore
              </h3>
              <p className="text-sm text-purple-400/60 mb-4 font-medium">aka (nikochan)</p>
              <p className="text-purple-400 font-bold text-xl mb-6">Co-Founder & Chief Technology Officer</p>
              
              {/* Bio */}
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Former designer who transitioned into Web3 and founded his first startup tryanon.ai International Web3 hackathon winner who have mentored others build and launch their Web3 startups.
              </p>
              
              {/* Social Links */}
              <div className="flex justify-center gap-4 mb-8">
                <Link href="https://twitter.com/NikoChan256" target="_blank" className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-purple-400 transition-all duration-200 hover:scale-110">
                  <Twitter className="w-6 h-6" />
                </Link>
                <Link href="https://t.me/nikoChan256" target="_blank" className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-purple-400 transition-all duration-200 hover:scale-110">
                  <MessageCircle className="w-6 h-6" />
                </Link>
                <Link href="https://github.com/nikhilsinghrathore1" target="_blank" className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-purple-400 transition-all duration-200 hover:scale-110">
                  <Github className="w-6 h-6" />
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-slate-800/30 border border-purple-500/20">
                  <div className="text-3xl font-bold text-purple-400 mb-1">2</div>
                  <div className="text-sm text-slate-400">Startups Founded</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/30 border border-pink-500/20">
                  <div className="text-3xl font-bold text-pink-400 mb-1">50+</div>
                  <div className="text-sm text-slate-400">Team Members Led</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Journey Story */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-12 backdrop-blur-sm border border-slate-700/50">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-blue-500/5" />
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h3 className="font-display text-4xl mb-6 bg-gradient-to-r from-white via-cyan-300 to-purple-300 bg-clip-text text-transparent">
              The Journey Begins
            </h3>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Karan and Nikhil's paths converged in 2023 when Karan conceived the revolutionary idea of combining AI with blockchain technology. While Karan brought the founding vision and business leadership, Nikhil stepped up as the technical lead, bringing his deep expertise in decentralized systems and AI implementation to make the vision a reality.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-cyan-400 mb-4">Technical Innovation</h4>
              <p className="text-lg text-slate-300 leading-relaxed">
                "I realized that while AI was advancing rapidly, it was becoming increasingly centralized. The future I envisioned was one where AI could work autonomously, transparently, and for everyone - not just tech giants," recalls Karan.
              </p>
              <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                <div className="flex items-center gap-3 mb-3">
                  <Brain className="w-6 h-6 text-cyan-400" />
                  <span className="font-semibold text-cyan-400">Technical Breakthrough</span>
                </div>
                <p className="text-slate-300">Pioneered the first on-chain AI Agentic protocols, enabling transparent and trustless AI agent execution.</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-purple-400 mb-4">Strategic Vision</h4>
              <p className="text-lg text-slate-300 leading-relaxed">
                "The marketplace approach was key. We needed to create an ecosystem where creators could monetize their AI innovations while users could access powerful agents without centralized control," explains Nikhil.
              </p>
              <div className="p-6 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                  <span className="font-semibold text-purple-400">Market Strategy</span>
                </div>
                <p className="text-slate-300">Designed the tokenomics and governance model that ensures sustainable growth and community ownership.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}


function Achievements() {
  return (
    <Section className="py-32">
      <div className="text-center mb-20">
        <h3 className="font-display text-5xl md:text-6xl mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
          Notable Achievements
        </h3>
        <p className="text-2xl text-slate-400 max-w-3xl mx-auto">
          Recognition and milestones that shaped our journey to revolutionize AI
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 hover:scale-105">
          <CardContent className="p-10">
            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30">
              <Trophy className="w-8 h-8 text-emerald-400" />
            </div>
            <h4 className="font-display text-2xl mb-4 text-white group-hover:text-emerald-100 transition-colors">NEO Chain Hackathon Winner</h4>
            <p className="text-slate-400 mb-6 text-lg leading-relaxed">Won the international NEO Chain hackathon for innovative blockchain solutions and smart contract development.</p>
            <div className="text-base text-emerald-400 font-bold">NEO Global Development</div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:scale-105">
          <CardContent className="p-10">
            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30">
              <Award className="w-8 h-8 text-blue-400" />
            </div>
            <h4 className="font-display text-2xl mb-4 text-white group-hover:text-blue-100 transition-colors">Arweave Hacker Winner</h4>
            <p className="text-slate-400 mb-6 text-lg leading-relaxed">Recognized as Arweave Hacker for building innovative decentralized storage solutions on the Arweave protocol.</p>
            <div className="text-base text-blue-400 font-bold">Arweave Ecosystem</div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 hover:scale-105">
          <CardContent className="p-10">
            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
              <Rocket className="w-8 h-8 text-purple-400" />
            </div>
            <h4 className="font-display text-2xl mb-4 text-white group-hover:text-purple-100 transition-colors">Founded ANON Startup</h4>
            <p className="text-slate-400 mb-6 text-lg leading-relaxed">Co-founded ANON, a pioneering Web3 startup focused on anonymous blockchain transactions and privacy solutions.</p>
            <div className="text-base text-purple-400 font-bold">Web3 Innovation</div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:scale-105">
          <CardContent className="p-10">
            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
              <Zap className="w-8 h-8 text-cyan-400" />
            </div>
            <h4 className="font-display text-2xl mb-4 text-white group-hover:text-cyan-100 transition-colors">Founded Tweeti Startup</h4>
            <p className="text-slate-400 mb-6 text-lg leading-relaxed">Founded Tweeti, an innovative social media platform leveraging blockchain technology for decentralized communication.</p>
            <div className="text-base text-cyan-400 font-bold">Social Innovation</div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10 hover:scale-105">
          <CardContent className="p-10">
            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30">
              <Brain className="w-8 h-8 text-amber-400" />
            </div>
            <h4 className="font-display text-2xl mb-4 text-white group-hover:text-amber-100 transition-colors">OpenXAI Collaboration</h4>
            <p className="text-slate-400 mb-6 text-lg leading-relaxed">Collaborated with OpenXAI on cutting-edge AI research projects and decentralized AI agent development.</p>
            <div className="text-base text-amber-400 font-bold">AI Research Partner</div>
          </CardContent>
        </Card>
        
        <Card className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10 hover:scale-105">
          <CardContent className="p-10">
            <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30">
              <Users className="w-8 h-8 text-green-400" />
            </div>
            <h4 className="font-display text-2xl mb-4 text-white group-hover:text-green-100 transition-colors">Multiple Startup Advisor</h4>
            <p className="text-slate-400 mb-6 text-lg leading-relaxed">Worked with and advised multiple Web3 startups, helping them scale their blockchain and AI solutions.</p>
            <div className="text-base text-green-400 font-bold">Strategic Advisor</div>
          </CardContent>
        </Card>
      </div>
    </Section>
  )
}

function VisionMission() {
  return (
    <Section className="py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Vision */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-12 backdrop-blur-sm border border-purple-500/30 hover:border-purple-400/50 transition-all duration-500 group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center">
                <Eye className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="font-display text-4xl bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                Our Vision
              </h3>
            </div>
            
            <blockquote className="text-3xl font-light mb-10 italic text-purple-100 leading-relaxed">
              "To create a world where AI agents work autonomously for humanity, operating transparently on blockchain networks without centralized control."
            </blockquote>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-slate-300 text-lg">Democratizing AI access through decentralized marketplaces</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-slate-300 text-lg">Enabling creators to monetize AI agents without intermediaries</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-slate-300 text-lg">Building trust through agentic on-chain AI execution</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mission */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-900/50 to-blue-900/50 p-12 backdrop-blur-sm border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-500 group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center">
                <Target className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="font-display text-4xl bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
                Our Mission
              </h3>
            </div>
            
            <p className="text-2xl mb-10 text-cyan-100 leading-relaxed">
              To build the world's first fully decentralized AI Agent Marketplace, empowering creators and users with autonomous, agentic AI that operates without borders or gatekeepers.
            </p>
            
            <div className="space-y-8">
              <div className="p-6 rounded-2xl bg-slate-800/30 border border-cyan-500/20">
                <h4 className="font-bold text-cyan-300 mb-3 text-xl">Phase 1: Foundation</h4>
                <p className="text-slate-300 leading-relaxed">Launch core marketplace with basic AI agent trading and execution capabilities.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/30 border border-blue-500/20">
                <h4 className="font-bold text-blue-300 mb-3 text-xl">Phase 2: Expansion</h4>
                <p className="text-slate-300 leading-relaxed">Implement advanced AI agentic, cross-chain compatibility, and governance mechanisms.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/30 border border-purple-500/20">
                <h4 className="font-bold text-purple-300 mb-3 text-xl">Phase 3: Ecosystem</h4>
                <p className="text-slate-300 leading-relaxed">Build comprehensive developer tools, AI training protocols, and community-driven features.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function TeamExpansion() {
  return (
    <Section className="py-20">
      <div className="text-center mb-20">
        <h3 className="font-display h-[10vh] text-5xl md:text-6xl mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
          Growing Team
        </h3>
        <p className="text-2xl text-slate-400 max-w-3xl mx-auto">
          Building with talented individuals who share our vision for decentralized AI
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Core Team */}
        <Card className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105">
          <CardContent className="p-10">
            <div className="text-center mb-8">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border-2 border-cyan-400/30 flex items-center justify-center mb-6">
                <Code className="w-12 h-12 text-cyan-400" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-white">Backend Developer</h4>
              <p className="text-cyan-400 text-base font-medium">@karan</p>
            </div>
            <p className="text-slate-300 text-center mb-6 text-lg leading-relaxed">
              Building robust server-side infrastructure, API development, and database management for the ZeroLag platform.
            </p>
            <div className="flex justify-center gap-3">
              <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium">Node.js</span>
              <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium">APIs</span>
              <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">Database</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105">
          <CardContent className="p-10">
            <div className="text-center mb-8">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-purple-400/20 to-pink-500/20 border-2 border-purple-400/30 flex items-center justify-center mb-6">
                <Brain className="w-12 h-12 text-purple-400" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-white">Smart Contract Developer</h4>
              <p className="text-purple-400 text-base font-medium">@mohit</p>
            </div>
            <p className="text-slate-300 text-center mb-6 text-lg leading-relaxed">
              Developing and deploying smart contracts for AI agent marketplace, token mechanics, and blockchain integrations.
            </p>
            <div className="flex justify-center gap-3">
              <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">Solidity</span>
              <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-sm font-medium">Web3</span>
              <span className="px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium">DeFi</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-500 hover:scale-105">
          <CardContent className="p-10">
            <div className="text-center mb-8">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400/20 to-green-500/20 border-2 border-emerald-400/30 flex items-center justify-center mb-6">
                <Users className="w-12 h-12 text-emerald-400" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-white">Frontend Developer</h4>
              <p className="text-emerald-400 text-base font-medium">@nikhil</p>
            </div>
            <p className="text-slate-300 text-center mb-6 text-lg leading-relaxed">
              Creating intuitive user interfaces and seamless user experiences for the ZeroLag marketplace and dashboard.
            </p>
            <div className="flex justify-center gap-3">
              <span className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium">React</span>
              <span className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-300 text-sm font-medium">Next.js</span>
              <span className="px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm font-medium">UI/UX</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-sm">
          <Sparkles className="w-6 h-6 text-cyan-400" />
          <span className="text-cyan-300 font-semibold text-lg">We're hiring! Join our mission to decentralize AI</span>
        </div>
      </div>
    </Section>
  )
}


function CompanyJourney() {
  return (
    <Section className="py-32">
      <div className="text-center mb-20">
        <h3 className="font-display h-[10vh]  text-5xl md:text-6xl mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
          The ZeroLag Story
        </h3>
        <p className="text-2xl text-slate-400 max-w-4xl mx-auto">
          From concept to reality - how we're building the future of decentralized AI
        </p>
      </div>
      
      <div className="relative max-w-5xl mx-auto">
        {/* Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>
        
        <div className="space-y-20">
          {/* 2025 Q1 */}
          <div className="relative flex items-center">
            <div className="flex-1 pr-12 text-right">
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-500">
                <h4 className="font-display text-2xl font-semibold text-white mb-3">Genesis & Research Phase</h4>
                <p className="text-cyan-400 mb-4 font-bold">Q1 2025</p>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Karan and Nikhil begin extensive research into AI-blockchain integration. First whitepaper drafts and proof-of-concept development for on-chain AI verification.
                </p>
              </div>
            </div>
            <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center relative z-10 flex-shrink-0 shadow-lg shadow-cyan-500/50">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 pl-12"></div>
          </div>
          
          {/* 2025 Q2 */}
          <div className="relative flex items-center">
            <div className="flex-1 pr-12"></div>
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center relative z-10 flex-shrink-0 shadow-lg shadow-blue-500/50">
              <Code className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 pl-12">
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-500">
                <h4 className="font-display text-2xl font-semibold text-white mb-3">Technical Foundation</h4>
                <p className="text-blue-400 mb-4 font-bold">Q2 2025</p>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Core team formation and initial protocol development. Smart contract architecture designed and first AI agent runtime prototypes created.
                </p>
              </div>
            </div>
          </div>
          
          {/* 2025 Q4 */}
          <div className="relative flex items-center">
            <div className="flex-1 pr-12 text-right">
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-sm hover:border-emerald-500/50 transition-all duration-500">
                <h4 className="font-display text-2xl font-semibold text-white mb-3">Public Launch Preparation</h4>
                <p className="text-emerald-400 mb-4 font-bold">Q4 2025</p>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Alpha version testing with select users. Security audits completed. Final preparations for mainnet launch and public marketplace opening.
                </p>
              </div>
            </div>
            <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center relative z-10 flex-shrink-0 shadow-lg shadow-emerald-500/50">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 pl-12"></div>
          </div>
          
          {/* 2026 Q1 */}
          <div className="relative flex items-center">
            <div className="flex-1 pr-12"></div>
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center relative z-10 flex-shrink-0 shadow-2xl shadow-cyan-500/50">
              <Star className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 pl-12">
              <div className="bg-gradient-to-br from-cyan-900/50 to-purple-900/50 p-8 rounded-3xl border border-cyan-500/30 backdrop-blur-sm shadow-2xl">
                <h4 className="font-display text-2xl font-semibold text-cyan-100 mb-3">Mainnet Launch</h4>
                <p className="text-cyan-400 mb-4 font-bold">Q1 2026 - Upcoming</p>
                <p className="text-cyan-200 text-lg leading-relaxed">
                  ZeroLag marketplace goes live! First AI agents deployed and trading begins. Community governance mechanisms activated.
                </p>
                <div className="mt-4 inline-flex items-center gap-3 text-cyan-400">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-base font-bold">COMING SOON</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}



function CallToAction() {
  return (
    <Section className="py-32">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-900/50 to-purple-900/50 p-16 md:p-20 backdrop-blur-sm border border-cyan-500/30">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />
        
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <h3 className="font-display text-5xl md:text-6xl mb-10 bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
            Ready to Join the Revolution?
          </h3>
          <p className="text-2xl text-slate-300 mb-12 leading-relaxed max-w-4xl mx-auto">
            Whether you're a developer, creator, investor, or simply curious about the future of AI, 
            there's a place for you in the ZeroLag community.
          </p>
          
          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-500 hover:scale-105">
              <MessageCircle className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
              <h4 className="font-semibold text-white mb-3 text-xl">Join Our Telegram</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">Connect with our community and get real-time updates</p>
              <Link href="https://t.me/thezerolag" target="_blank">
                <Button className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-300 py-3 text-lg">
                  Join Telegram
                </Button>
              </Link>
            </div>
            
            <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-500 hover:scale-105">
              <Twitter className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h4 className="font-semibold text-white mb-3 text-xl">Follow Updates</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">Stay updated with our latest developments and announcements</p>
              <Link href="https://x.com/zerolag_AI" target="_blank">
                <Button className="w-full bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-blue-300 py-3 text-lg">
                  Follow Twitter
                </Button>
              </Link>
            </div>
            
            <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-500 hover:scale-105">
              <BookOpen className="w-10 h-10 text-purple-400 mx-auto mb-4" />
              <h4 className="font-semibold text-white mb-3 text-xl">Read Whitepaper</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">Dive deep into our technical documentation and vision</p>
              <Link href="https://zerolag.gitbook.io/zerolag" target="_blank">
                <Button className="w-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-300 py-3 text-lg">
                  View Docs
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Main CTA */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link href="https://app.zerolag.space" target="_blank">
              <Button className="group px-12 py-6 text-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-2xl shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-105 rounded-2xl">
                Explore Marketplace
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            <Link href="https://zerolag.gitbook.io/zerolag" target="_blank">
              <Button variant="outline" className="px-12 py-6 text-xl border-2 border-slate-600 bg-slate-900/50 hover:bg-slate-800/80 text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan-400 rounded-2xl">
                Read Whitepaper
              </Button>
            </Link>
          </div>
          
          {/* Contact Info */}
          <div className="pt-12 border-t border-slate-700/50">
            <p className="text-slate-400 mb-6 text-lg">Want to get in touch directly?</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="mailto:zerolagai1@gmail.com" className="flex items-center gap-3 text-cyan-400 hover:text-cyan-300 transition-colors text-lg">
                <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                zerolagai1@gmail.com
              </a>
              <div className="hidden sm:block w-2 h-2 bg-slate-600 rounded-full"></div>
              <a href="https://t.me/thezerolag" className="flex items-center gap-3 text-blue-400 hover:text-blue-300 transition-colors text-lg" target="_blank">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                @thezerolag on Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="mt-32 border-t border-slate-800/60 bg-slate-950/50 backdrop-blur-sm">
      <Section className="py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center lg:items-start">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">
              ZeroLag
            </div>
            <p className="text-slate-400 text-center lg:text-left mb-6 text-lg">
              Pioneering the Decentralized AI Agent Economy
            </p>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-semibold">Building the Future</span>
            </div>
          </div>
          
          <nav className="flex flex-wrap items-center justify-center gap-8 text-slate-400">
            {[
              { href: "https://zerolag.space", label: "Home" },
              { href: "https://app.zerolag.space", label: "Marketplace" },
              { href: "https://zerolag.gitbook.io/zerolag", label: "Whitepaper" },
              { href: "https://zerolag.gitbook.io/zerolag", label: "Documentation" }
            ].map(({ href, label }) => (
              <Link 
                key={href}
                href={href} 
                target={href.startsWith('http') ? "_blank" : undefined}
                className="hover:text-cyan-400 transition-colors duration-200 font-medium text-lg"
              >
                {label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-6">
            {[
              { href: "https://x.com/zerolag_AI", icon: Twitter, label: "Twitter"},
              { href: "https://t.me/thezerolag", icon: MessageCircle, label: "Telegram"},
              { href: "https://github.com/showymato", icon: Github, label: "GitHub - Karan"},
              { href: "https://github.com/nikhilsinghrathore1", icon: Github, label: "GitHub - Nikhil"}
            ].map(({ href, icon: Icon, label }) => (
              <Link 
                key={href}
                href={href} 
                target="_blank" 
                aria-label={label}
                className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-cyan-400 transition-all duration-200 hover:scale-110"
              >
                <Icon className="w-6 h-6" />
              </Link>
            ))}
          </div>
        </div>
        
        <div className="mt-16 pt-12 border-t border-slate-800/60">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500">
            <p className="text-lg">© 2025 ZeroLag. All rights reserved. Building the decentralized future of AI.</p>
            <div className="flex gap-8">
              <Link href="/privacy" className="hover:text-slate-400 transition-colors text-lg">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-slate-400 transition-colors text-lg">Terms of Service</Link>
              <Link href="/security" className="hover:text-slate-400 transition-colors text-lg">Security</Link>
            </div>
          </div>
        </div>
      </Section>
    </footer>
  )
}


export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <Hero />
      <FounderStory />
      <Achievements />
      <VisionMission />
      <CompanyJourney />
      <TeamExpansion />
      <CallToAction />
      <Footer />
    </main>
  )
}