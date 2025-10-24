"use client"

import React, { useState } from 'react';
import { Linkedin, Mail, Menu, X, Shield, Lock, Terminal, MessageSquare, Award, Target, Briefcase, GraduationCap, Users, Phone } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.warn(`No element found with id: ${id}`);
    }
    setIsMenuOpen(false);
  };


  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur-md z-50 border-b border-cyan-500/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold flex items-center gap-2">
              <Shield className="text-cyan-400" size={24} />
              <span className="bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Junior Moremong
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('about')} className="hover:text-cyan-400 transition">About</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-cyan-400 transition">Projects</button>
              <button onClick={() => scrollToSection('experience')} className="hover:text-cyan-400 transition">Experience</button>
              <button onClick={() => scrollToSection('achievements')} className="hover:text-cyan-400 transition">Achievements</button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-cyan-400 transition">Skills</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-cyan-400 transition">Contact</button>
            </div>

            {/* Mobile menu button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 hover:text-cyan-400">About</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-cyan-400 transition">Projects</button>
              <button onClick={() => scrollToSection('experience')} className="block w-full text-left py-2 hover:text-cyan-400">Experience</button>
              <button onClick={() => scrollToSection('achievements')} className="block w-full text-left py-2 hover:text-cyan-400">Achievements</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left py-2 hover:text-cyan-400">Skills</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 hover:text-cyan-400">Contact</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-linear-to-r from-cyan-500 to-blue-500 flex items-center justify-center relative overflow-hidden">
              <Shield size={64} className="text-white z-10" />
              <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-blue-400 opacity-50 animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Junior Moremong
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-2">
            Cybersecurity Enthusiast
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            Cybersecurity professional with software engineering experience, passionate about secure development 
            and penetration testing. Currently implementing secure solutions at national scale with Kaelekae.
          </p>
          <div className="flex justify-center gap-4 mb-12">
            <a href="#contact" className="bg-cyan-600 hover:bg-cyan-700 px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 shadow-lg shadow-cyan-500/50">
              Get In Touch
            </a>
            <a href="#experience" className="border-2 border-cyan-500 hover:bg-cyan-500/10 px-8 py-3 rounded-lg font-semibold transition">
              View Experience
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a href="https://linkedin.com/in/juniormoremong" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition transform hover:scale-110">
              <Linkedin size={28} />
            </a>
            <a href="mailto:jmoremong@hotmail.com" className="hover:text-cyan-400 transition transform hover:scale-110">
              <Mail size={28} />
            </a>
            <a href="tel:+26776342984" className="hover:text-cyan-400 transition transform hover:scale-110">
              <Phone size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Target className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">About Me</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <GraduationCap className="text-cyan-400" />
                Education
              </h3>
              <div className="mb-4">
                <p className="text-xl font-semibold text-cyan-300">Bachelor of Science in Computer Science</p>
                <p className="text-gray-400">University of Botswana (2020-2024)</p>
                <p className="text-gray-300 mt-2">GPA: 4.3/5.0</p>
                <p className="text-gray-400 mt-2 text-sm">Capstone: Security components of educational web application</p>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Award className="text-cyan-400" />
                Certifications
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span><strong>CompTIA CySA+</strong> - October 2025</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span><strong>ISC2 Certified in Cybersecurity (CC)</strong> - February 2025</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span><strong>Oracle Certified Associate</strong>, WebLogic Server 12c - November 2024</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span><strong>Qualys Cloud Agent Certified</strong></span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 bg-slate-800/50 border border-cyan-500/20 rounded-lg p-8">
            <p className="text-lg text-gray-300 leading-relaxed">
              Beyond cybersecurity, I&apos;m passionate about building IT communities and mentoring young professionals. 
              I&apos;ve led initiatives like growing Google Developer Groups on Campus to 100+ members and served on the 
              Executive Council of the Botswana Information Technology Society. Outside of tech, I&apos;m an avid reader 
              with a love for classics. I approach challenges with curiosity and persistence, committed to seeing 
              things through.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section - OG */}
      {/* <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">Projects & Labs</h2>
          </div>

          <p className="text-gray-300 mb-12 text-lg max-w-3xl">
            A collection of cybersecurity projects, lab reports, and write-ups from platforms like TryHackMe and CTF challenges. 
            These projects reflect continuous learning and hands-on application of security principles.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {/* Home Lab Project /}
            <div className="relative bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500 transition">
              <span className="absolute top-4 right-4 text-xs bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded-full font-semibold">In Progress</span>
              <h3 className="text-xl font-bold text-cyan-300 mb-2">Home Lab Build</h3>
              <p className="text-gray-400 mb-4 text-sm">
                Documenting the setup of a personal cybersecurity lab using VirtualBox, Kali Linux, Splunk, and ELK Stack 
                for detection and response simulation. Includes configuration notes and incident response scenarios.
              </p>
              <a href="#" className="text-cyan-400 text-sm font-semibold hover:underline">Read Report →</a>
            </div>

            {/* TryHackMe Write-ups /}
            <div className="relative bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500 transition">
              <span className="absolute top-4 right-4 text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full font-semibold">New</span>
              <h3 className="text-xl font-bold text-cyan-300 mb-2">TryHackMe Room Write-ups</h3>
              <p className="text-gray-400 mb-4 text-sm">
                Step-by-step walkthroughs of completed TryHackMe rooms highlighting attack methodology, vulnerability 
                exploitation, and defensive countermeasures.
              </p>
              <a href="#" className="text-cyan-400 text-sm font-semibold hover:underline">View Write-ups →</a>
            </div>

            {/* Hackathon & CTF Challenges /}
            <div className="relative bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500 transition">
              <span className="absolute top-4 right-4 text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full font-semibold">Ongoing</span>
              <h3 className="text-xl font-bold text-cyan-300 mb-2">Hackathon & CTF Challenges</h3>
              <p className="text-gray-400 mb-4 text-sm">
                Reflections and summaries from cybersecurity hackathons and Capture-the-Flag competitions, covering 
                red team tactics, defensive strategies, and post-event analyses.
              </p>
              <a href="#" className="text-cyan-400 text-sm font-semibold hover:underline">Explore Challenges →</a>
            </div>
          </div>
        </div>
      </section> */}

      {/* Projects Section 2.0 */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">Projects & Labs</h2>
          </div>

          <p className="text-gray-300 mb-12 text-lg max-w-3xl">
            A collection of cybersecurity projects, lab reports, and write-ups from platforms like TryHackMe and CTF challenges. 
            Currently, these projects are being polished and will be available soon.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Home Lab Build",
                description: "Simulated enterprise network with AD, web apps, firewalls, and attack/defense exercises.",
                linkText: "Read Report →",
              },
              {
                title: "TryHackMe Room Write-ups",
                description: "Step-by-step walkthroughs of cybersecurity labs covering web, network, and system exploits.",
                linkText: "View Write-ups →",
              },
              {
                title: "Hackathon & CTF Challenges",
                description: "Summaries of competitions showing applied red team/blue team tactics and problem solving.",
                linkText: "Explore Challenges →",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="relative bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 group overflow-hidden cursor-not-allowed"
              >
                {/* Overlay for Coming Soon */}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 text-white text-lg font-bold animate-pulse">
                  Coming Soon ⏳
                </div>

                {/* Card content */}
                <div className="opacity-50 pointer-events-none">
                  <h3 className="text-xl font-bold text-cyan-300 mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                  <span className="text-cyan-400 text-sm font-semibold">{project.linkText}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">Professional Experience</h2>
          </div>

          {/* Current Role */}
          <div className="mb-8 bg-slate-900/50 border-l-4 border-cyan-500 rounded-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-cyan-300">Software Developer</h3>
                <p className="text-xl text-gray-300">Kaelekae</p>
              </div>
              <p className="text-gray-400 mt-2 md:mt-0">June 2024 – Present</p>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <Shield className="text-cyan-400 mt-1 shrink-0" size={20} />
                <span>Champion secure development practices and SSDLC implementation across national-scale projects</span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="text-cyan-400 mt-1 shrink-0" size={20} />
                <span>Harden web applications against OWASP Top 10 vulnerabilities</span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="text-cyan-400 mt-1 shrink-0" size={20} />
                <span>Secure API endpoints and configure TLS/HTTPS certificates</span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="text-cyan-400 mt-1 shrink-0" size={20} />
                <span>Deploy identity and access management platforms with role-based access control</span>
              </li>
            </ul>
          </div>

          {/* Leadership Roles */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Users className="text-cyan-400" />
              Leadership & Community
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
                <h4 className="text-xl font-bold text-cyan-300 mb-2">Cyber Security Auditor</h4>
                <p className="text-gray-400 mb-3">University Innovation Pod (UniPod) - UB</p>
                <p className="text-sm text-gray-500">Sept 2025 - Present</p>
              </div>
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
                <h4 className="text-xl font-bold text-cyan-300 mb-2">Executive Council Member</h4>
                <p className="text-gray-400 mb-3">Botswana Information Technology Society</p>
                <p className="text-sm text-gray-500">May 2025 - Present</p>
              </div>
            </div>
          </div>

          {/* Previous Experience */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Previous Experience</h3>
            <div className="space-y-4">
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-gray-300">Student Intern</h4>
                    <p className="text-gray-400">Debswana Diamond Company</p>
                  </div>
                  <p className="text-gray-500 text-sm mt-2 md:mt-0">2023</p>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-gray-300">Junior Software Developer</h4>
                    <p className="text-gray-400">HireMango - Remote (US)</p>
                  </div>
                  <p className="text-gray-500 text-sm mt-2 md:mt-0">2022</p>
                </div>
              </div>
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-gray-300">Executive Virtual Assistant</h4>
                    <p className="text-gray-400">HireMango - Remote (US)</p>
                  </div>
                  <p className="text-gray-500 text-sm mt-2 md:mt-0">2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Award className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">Key Achievements</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-linear-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg p-8 hover:border-cyan-500 transition">
              <div className="text-cyan-400 mb-4">
                <Award size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3">International Cybersecurity Challenge</h3>
              <p className="text-gray-300 mb-2">Team Africa - Athens, Greece (2022)</p>
              <p className="text-gray-400 text-sm">One of two Batswana selected for 15-member team representing Africa in international competition</p>
            </div>

            <div className="bg-linear-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg p-8 hover:border-cyan-500 transition">
              <div className="text-cyan-400 mb-4">
                <Users size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3">Vice Chair, Botswana Cyber Clash 2024</h3>
              <p className="text-gray-300 mb-2">National Competition Organizer</p>
              <p className="text-gray-400 text-sm">Organized Botswana&apos;s first national cybersecurity competition</p>
            </div>

            <div className="bg-linear-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg p-8 hover:border-cyan-500 transition">
              <div className="text-cyan-400 mb-4">
                <Target size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3">National Cyber Crisis Simulation</h3>
              <p className="text-gray-300 mb-2">Participant (2025)</p>
              <p className="text-gray-400 text-sm">Led scenario-based response activities in national cybersecurity exercise</p>
            </div>

            <div className="bg-linear-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg p-8 hover:border-cyan-500 transition">
              <div className="text-cyan-400 mb-4">
                <MessageSquare size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3">Cybersecurity Bill Stakeholder Engagement</h3>
              <p className="text-gray-300 mb-2">Discussion Chair (2025)</p>
              <p className="text-gray-400 text-sm">Chaired discussions with 20+ key stakeholders including CISO at ABSA, COO at BTC</p>
            </div>

            <div className="bg-linear-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-lg p-8 hover:border-cyan-500 transition md:col-span-2">
              <div className="text-cyan-400 mb-4">
                <Users size={40} />
              </div>
              <h3 className="text-xl font-bold mb-3">First Lead, Google Developer Groups on Campus</h3>
              <p className="text-gray-300 mb-2">University of Botswana (2023)</p>
              <p className="text-gray-400 text-sm">Founded and grew community to 100+ members, fostering tech education and collaboration</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Terminal className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">Technical Skills</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <Lock size={24} />
                Security Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Qualys', 'Splunk', 'Wireshark', 'Nmap', 'Burp Suite'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <Terminal size={24} />
                Programming
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Java', 'JavaScript', 'SQL', 'Bash', 'Go', 'PHP', 'C', 'Perl'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <Shield size={24} />
                Security Practices
              </h3>
              <div className="flex flex-wrap gap-2">
                {['SSDLC', 'Threat Modeling', 'Vulnerability Assessment', 'Incident Response', 'Access Control'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">Operating Systems</h3>
              <div className="flex flex-wrap gap-2">
                {['Kali Linux', 'Ubuntu', 'Parrot OS', 'Fedora', 'Red Hat', 'Windows'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {['OWASP Top 10', 'MITRE ATT&CK', 'GDPR', 'Data Protection Act'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">Networking</h3>
              <div className="flex flex-wrap gap-2">
                {['Wireshark', 'tcpdump', 'Netcat', 'IPTables', 'OpenVPN'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6 md:col-span-2 lg:col-span-3">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">Other Tools & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Docker', 'Power BI', 'VirtualBox', 'VMware', 'Agile/Scrum'].map((skill) => (
                  <span key={skill} className="bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded text-sm border border-cyan-500/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <MessageSquare className="text-cyan-400" size={32} />
            <h2 className="text-4xl font-bold">Get In Touch</h2>
          </div>
          <p className="text-lg text-gray-300 mb-8">
            Interested in collaborating on security projects, discussing opportunities, or connecting about 
            cybersecurity? I&apos;d love to hear from you.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <a href="mailto:jmoremong@hotmail.com" className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500 transition">
              <Mail className="text-cyan-400 mx-auto mb-3" size={32} />
              <p className="font-semibold mb-1">Email</p>
              <p className="text-sm text-gray-400 break-all">jmoremong@hotmail.com</p>
            </a>
            
            <a href="tel:+26776342984" className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500 transition">
              <Phone className="text-cyan-400 mx-auto mb-3" size={32} />
              <p className="font-semibold mb-1">Phone</p>
              <p className="text-sm text-gray-400">+267 76 342 984</p>
            </a>
            
            <a href="https://linkedin.com/in/juniormoremong" target="_blank" rel="noopener noreferrer" className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500 transition">
              <Linkedin className="text-cyan-400 mx-auto mb-3" size={32} />
              <p className="font-semibold mb-1">LinkedIn</p>
              <p className="text-sm text-gray-400">juniormoremong</p>
            </a>
          </div>

          <a href="mailto:jmoremong@hotmail.com" className="inline-block bg-cyan-600 hover:bg-cyan-700 px-8 py-4 rounded-lg font-semibold text-lg transition transform hover:scale-105 shadow-lg shadow-cyan-500/50">
            Send Me an Email
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-cyan-500/20 bg-slate-950/50">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p className="mb-2">© {new Date().getFullYear()} Junior Moremong. Securing the digital frontier.</p>
          <p className="text-sm">CompTIA CySA+ | ISC2 CC | Oracle Certified Associate</p>
        </div>
      </footer>
    </div>
  );
}