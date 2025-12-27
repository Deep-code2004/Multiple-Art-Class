
import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Menu,
  X,
  Instagram,
  Facebook,
  Loader2,
  PenTool,
  Brush,
  Scissors
} from 'lucide-react';
import { REVIEWS, COURSES, CONTACT_INFO } from './constants';
import { generateArtIdea } from './services/geminiService';
import { ArtIdea } from './types';

// Components
const NavIcon = ({ name, className }: { name: string, className?: string }) => {
  switch (name) {
    case 'Palette': return <Palette className={className} />;
    case 'PenTool': return <PenTool className={className} />;
    case 'Brush': return <Brush className={className} />;
    case 'Scissors': return <Scissors className={className} />;
    default: return <Palette className={className} />;
  }
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <Palette size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Multiple Art Class</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {['About', 'Courses', 'Reviews', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-indigo-600 transition-colors">
              {item}
            </a>
          ))}
          <a href="#join" className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            Join Class
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl p-6 border-t animate-in slide-in-from-top">
          <div className="flex flex-col gap-4">
            {['About', 'Courses', 'Reviews', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">
                {item}
              </a>
            ))}
            <a href="#join" onClick={() => setIsMenuOpen(false)} className="bg-indigo-600 text-white px-5 py-3 rounded-xl text-center font-semibold">
              Join Class
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const ArtIdeaGenerator = () => {
  const [idea, setIdea] = useState<ArtIdea | null>(null);
  const [loading, setLoading] = useState(false);
  const [level, setLevel] = useState('Beginner');

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateArtIdea(level);
      setIdea(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-indigo-50 text-slate-900">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
          <Sparkles size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold">Creative Spark Generator</h3>
          <p className="text-slate-500 text-sm">Need an idea? Let our AI suggest a project.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {['Beginner', 'Intermediate', 'Advanced'].map(l => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${level === l ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            {l}
          </button>
        ))}
      </div>

      <button 
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2 mb-6"
      >
        {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
        {loading ? 'Thinking...' : 'Generate Art Idea'}
      </button>

      {idea && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500 text-left">
          <div className="p-4 bg-indigo-50 rounded-xl">
            <h4 className="font-bold text-indigo-900 mb-1">{idea.title}</h4>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-white px-2 py-0.5 rounded border border-indigo-100">{idea.difficulty}</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Materials</p>
            <div className="flex flex-wrap gap-2">
              {idea.materials.map((m, i) => (
                <span key={i} className="text-sm bg-slate-100 px-3 py-1 rounded-full">{m}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Steps</p>
            <ol className="text-sm text-slate-600 space-y-2">
              {idea.steps.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-bold text-indigo-600">{i + 1}.</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-amber-100/50 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold mb-6">
                <Star size={16} fill="currentColor" />
                <span>5.0 Rating • 22+ Satisfied Students</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Nurture Your <span className="text-indigo-600 italic">Creative</span> Potential.
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
                Unlock your inner artist with Mona Mam. Personalized attention for students of all ages, from basic drawing to advanced sketching.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a href="#join" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 group">
                  Start Your Art Journey
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#courses" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-sm">
                  View Classes
                </a>
              </div>
            </div>
            <div className="flex-1 w-full max-w-xl">
              <div className="relative">
                <div className="absolute -inset-4 bg-indigo-600/5 rounded-3xl -rotate-2" />
                <img 
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Student Painting" 
                  className="relative rounded-3xl shadow-2xl z-10 w-full aspect-square object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <CheckCircle2 />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Expert Mentorship</p>
                      <p className="text-sm text-slate-500">By Mona Mam</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Mona Mam */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-6">Meet Mona Mam</h2>
              <p className="text-lg text-slate-600 mb-6 italic leading-relaxed">
                "I am happy that I can fulfill the crave of my creative students!"
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Personalized attention to every student",
                  "Over 10 years of creative experience",
                  "Structured curriculum for all levels",
                  "Focus on technique and expression",
                  "Safe and inspiring environment"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-indigo-600 rounded-full p-1 text-white">
                      <CheckCircle2 size={14} />
                    </div>
                    <span className="font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-slate-600">
                At Multiple Art Class, we believe art is a journey. Whether you are picking up a brush for the first time or looking to refine your professional sketching skills, our studio provides the tools and guidance you need.
              </p>
            </div>
            <div className="flex-1 w-full">
              <img 
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=1000" 
                alt="Teacher with Art" 
                className="rounded-3xl shadow-lg w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Classes We Offer</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Explore a variety of artwork styles tailored to your skill level and creative interests.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {COURSES.map(course => (
              <div key={course.id} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:border-indigo-200 transition-all group">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <NavIcon name={course.icon} className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                  {course.level}
                </span>
                <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{course.description}</p>
                <a href="#join" className="text-sm font-bold text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all">
                  Enroll Now <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Generator In-between */}
      <section className="py-20 bg-indigo-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white rounded-full blur-[100px]" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-400 rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-white">Feeling Stuck?</h2>
              <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
                Sometimes the hardest part is getting started. Use our AI-powered inspiration tool to find a project that matches your skill level.
              </p>
              <div className="flex items-center gap-6 p-6 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                <div className="text-3xl font-bold text-indigo-300 italic">22+</div>
                <div className="text-sm text-indigo-100 uppercase tracking-widest font-semibold text-left">Project types taught manually in class every month</div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <ArtIdeaGenerator />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4 text-amber-400">
              {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={20} />)}
            </div>
            <h2 className="text-4xl font-bold mb-4">What Our Students Say</h2>
            <p className="text-slate-600">Pure 5.0 rating on Google Maps based on student experiences.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map(review => (
              <div key={review.id} className="bg-slate-50 p-8 rounded-3xl relative">
                <div className="absolute top-0 right-8 -translate-y-1/2 text-indigo-600 bg-white p-2 rounded-full shadow-md">
                  <Star fill="currentColor" size={20} />
                </div>
                <p className="text-slate-600 mb-8 italic leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center font-bold text-indigo-700">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{review.author}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">{review.authorRole} • {review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-white">Get In Touch</h2>
              <p className="text-slate-400 mb-10 text-lg">Have questions about our schedule or fees? Reach out to Mona Mam directly or visit us at our Ahmedabad studio.</p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-white">Our Location</h4>
                    <p className="text-slate-400">{CONTACT_INFO.address}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-white">Call Us</h4>
                    <p className="text-slate-400 text-xl font-bold">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                    <Clock />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-white">Class Hours</h4>
                    <p className="text-slate-400">Sun: Opens 9:30 AM</p>
                    <p className="text-slate-400">Mon - Sat: Inquire via phone</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <a href={CONTACT_INFO.mapsLink} target="_blank" className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all">
                  Get Directions
                </a>
              </div>
            </div>

            <div id="join" className="bg-white text-slate-900 rounded-3xl p-8 lg:p-12 shadow-2xl">
              <h3 className="text-2xl font-bold mb-2 text-center text-slate-900">Join Multiple Art Class</h3>
              <p className="text-slate-500 text-center mb-8">Fill the form below and we'll contact you for a trial class!</p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Student Name</label>
                  <input type="text" placeholder="Enter name" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Age / Level</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Beginner (Kids)</option>
                    <option>Beginner (Adults)</option>
                    <option>Intermediate</option>
                    <option>Advanced Sketching</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Phone Number</label>
                  <input type="tel" placeholder="Contact number" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 mt-4">
                  Submit Interest
                </button>
                <p className="text-xs text-center text-slate-400 mt-4 italic">
                  * Mona Mam usually responds within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 border-t border-white/5 text-slate-500">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
                <Palette size={18} />
              </div>
              <span className="text-white font-bold">Multiple Art Class</span>
            </div>
            
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="https://www.instagram.com" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="https://www.facebook.com" className="hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>

            <p className="text-sm text-slate-500">© {new Date().getFullYear()} Multiple Art Class. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
