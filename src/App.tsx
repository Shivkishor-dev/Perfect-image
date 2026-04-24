import { useState } from 'react';
import { 
  Instagram, 
  MessageSquare, 
  Sparkles, 
  Calendar, 
  Star, 
  Send, 
  Copy, 
  Check, 
  MapPin, 
  Phone,
  LayoutDashboard,
  Menu,
  X,
  Loader2,
  Image as ImageIcon,
  Home as HomeIcon,
  PenTool,
  ChevronRight,
  Heart,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { generateMarketingContent, ContentTask } from './services/marketingService';

type ViewType = 'dashboard' | 'marketing_studio' | 'website_home' | 'website_gallery' | 'booking';

interface TaskOption {
  id: ContentTask;
  label: string;
  icon: any;
  placeholder: string;
}

interface BookingDetails {
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
}

const TASK_OPTIONS: TaskOption[] = [
  { 
    id: 'instagram_caption', 
    label: 'Instagram Caption', 
    icon: Instagram, 
    placeholder: 'e.g., A post about our new keratin treatment and a 20% discount this week.' 
  },
  { 
    id: 'whatsapp_promo', 
    label: 'WhatsApp Message', 
    icon: MessageSquare, 
    placeholder: 'e.g., Invite regular clients to our pre-eid special. Complimentary gold facial with any hair service.' 
  },
  { 
    id: 'service_description', 
    label: 'Service Page', 
    icon: Sparkles, 
    placeholder: 'e.g., Detail our new HydraFacial treatment for our website. Focus on glow and hydration.' 
  },
  { 
    id: 'festive_offer', 
    label: 'Festive Offer', 
    icon: Calendar, 
    placeholder: 'e.g., Ramadan Kareem special: 25% off all bridal packages.' 
  },
  { 
    id: 'google_reply', 
    label: 'Review Reply', 
    icon: Star, 
    placeholder: 'e.g., Reply to Sarah who left a 5-star review about her haircut with stylist Sam.' 
  },
  { 
    id: 'sms_blast', 
    label: 'SMS Blast', 
    icon: Send, 
    placeholder: 'e.g., Flash sale: Only 48 hours for 30% off all waxing services. Book now!' 
  },
];

const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600', title: 'Luxury Interior', category: 'Interior' },
  { url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600', title: 'Hair Styling', category: 'Hair' },
  { url: 'https://images.unsplash.com/photo-1604654894610-df490c6ca73c?auto=format&fit=crop&q=80&w=600', title: 'Nail Artistry', category: 'Nails' },
  { url: 'https://images.unsplash.com/photo-1570172619246-0b1a030f9702?auto=format&fit=crop&q=80&w=600', title: 'Advanced Facial', category: 'Skin' },
  { url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600', title: 'Professional Makeup', category: 'Makeup' },
  { url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600', title: 'Self Care', category: 'Wellness' },
];

const SERVICES = ['Signature Facial', 'Hair Styling', 'Nail Artistry', 'Bridal Makeup', 'HydraFacial', 'Massage Therapy'];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedTask, setSelectedTask] = useState<ContentTask>('instagram_caption');
  const [userInput, setUserInput] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [galleryFilter, setGalleryFilter] = useState('All');
  
  // Booking State
  const [booking, setBooking] = useState<BookingDetails>({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);
  const [showBookingPreview, setShowBookingPreview] = useState(false);

  const activeTask = TASK_OPTIONS.find(t => t.id === selectedTask)!;

  const handleGenerate = async () => {
    if (!userInput.trim()) return;
    setIsGenerating(true);
    setGeneratedContent('');
    try {
      const result = await generateMarketingContent({
        task: selectedTask,
        description: userInput
      });
      setGeneratedContent(result);
    } catch (error) {
      setGeneratedContent("### Error\nFailed to generate content. Please ensure your API key is correctly configured.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendGeneratedToWhatsApp = () => {
    const encodedText = encodeURIComponent(generatedContent);
    window.open(`https://wa.me/97142286899?text=${encodedText}`, '_blank');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowBookingPreview(true);
  };

  const confirmBooking = () => {
    setShowBookingPreview(false);
    setIsBookingConfirmed(true);
  };

  const shareBookingOnWhatsApp = () => {
    const text = `Hi Perfect Image Salon,\n\nI'd like to book an appointment:\n- Service: ${booking.service}\n- Date: ${booking.date}\n- Time: ${booking.time}\n- Name: ${booking.name}\n- Phone: ${booking.phone}\n\nPlease confirm if this's available. Thanks!`;
    window.open(`https://wa.me/97142286899?text=${encodeURIComponent(text)}`, '_blank');
  };

  const NavButton = ({ id, icon: Icon, label, active }: { id: ViewType, icon: any, label: string, active: boolean }) => (
    <button
      onClick={() => {
        setCurrentView(id);
        if (window.innerWidth < 768) setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-4 px-6 py-3 rounded-2xl transition-all text-xs tracking-wider uppercase font-medium ${
        active 
          ? 'bg-amber-900 text-white shadow-lg' 
          : 'text-gray-500 hover:text-amber-900 hover:bg-white/40 border border-transparent hover:border-white/50'
      }`}
    >
      <Icon size={16} className={active ? 'text-white/80' : 'text-amber-700/40'} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row text-gray-800 font-sans selection:bg-amber-100">
      {/* Mobile Toggle */}
      <AnimatePresence>
        {!isSidebarOpen && (
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="fixed top-6 left-6 z-50 p-3 bg-white/80 backdrop-blur-md border border-white/40 rounded-full shadow-lg md:hidden hover:scale-105 transition-transform"
          >
            <Menu size={20} className="text-amber-900" />
          </button>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside 
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            className="w-80 glass-nav h-screen fixed md:sticky top-0 z-40 overflow-y-auto"
          >
            <div className="p-10 flex flex-col h-full">
              <div className="flex flex-col mb-12 relative">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-2xl font-light tracking-[0.2em] uppercase text-amber-900 leading-none">Perfect Image</span>
                    <span className="text-[10px] tracking-[0.4em] uppercase text-amber-700/60 mt-1">Beauty Salon • Dubai</span>
                  </div>
                  <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 text-amber-900 hover:bg-white/30 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-10">
                <h3 className="px-4 text-[10px] uppercase tracking-[0.3em] text-amber-800/50 font-bold mb-4">Main Menu</h3>
                <NavButton id="dashboard" icon={LayoutDashboard} label="Dashboard" active={currentView === 'dashboard'} />
                <NavButton id="website_home" icon={HomeIcon} label="Website Preview" active={currentView === 'website_home'} />
                <NavButton id="website_gallery" icon={ImageIcon} label="Salon Gallery" active={currentView === 'website_gallery'} />
                <NavButton id="booking" icon={Calendar} label="Book Appointment" active={currentView === 'booking'} />
                <NavButton id="marketing_studio" icon={PenTool} label="Marketing Studio" active={currentView === 'marketing_studio'} />
              </div>

              {currentView === 'marketing_studio' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1 mb-10 pt-4 border-t border-white/20">
                  <h3 className="px-4 text-[10px] uppercase tracking-[0.3em] text-amber-800/50 font-bold mb-4">Tools</h3>
                  {TASK_OPTIONS.map((task) => (
                    <button
                      key={task.id}
                      onClick={() => setSelectedTask(task.id)}
                      className={`w-full flex items-center gap-3 px-6 py-2 rounded-xl transition-all text-[11px] uppercase tracking-wide ${
                        selectedTask === task.id ? 'text-amber-900 font-bold bg-white/20' : 'text-gray-400 hover:text-amber-800'
                      }`}
                    >
                      <task.icon size={14} />
                      {task.label}
                    </button>
                  ))}
                </motion.div>
              )}

              <div className="mt-auto pt-10 border-t border-white/40 space-y-6">
                <div className="flex gap-4 items-start group">
                  <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center shrink-0 border border-white/50">
                    <MapPin size={14} className="text-amber-900" />
                  </div>
                  <p className="text-[10px] tracking-wide uppercase text-gray-500 leading-relaxed font-bold">
                    Sheikh Zayed Rd, Dubai
                  </p>
                </div>
                <div className="flex gap-4 items-center group">
                  <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center shrink-0 border border-white/50">
                    <Phone size={14} className="text-amber-900" />
                  </div>
                  <p className="text-[10px] tracking-widest text-gray-700 font-bold uppercase">+971 4 228 6899</p>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 px-6 md:px-16 lg:px-24 py-12 md:py-20 max-w-6xl">
        <AnimatePresence mode="wait">
          {currentView === 'dashboard' && (
            <motion.div key="db" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="mb-12">
                <h2 className="text-5xl font-serif text-gray-900 mb-4">Welcome Home</h2>
                <p className="text-gray-500 text-lg font-light">Your creative content and salon portfolio are now centralized in one elegant dashboard. Select an option below to begin.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div 
                  onClick={() => setCurrentView('website_home')}
                  className="glass-card p-10 rounded-[2.5rem] group cursor-pointer hover:translate-y-[-5px] transition-all"
                >
                  <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-900 group-hover:text-white transition-all">
                    <HomeIcon size={24} />
                  </div>
                  <h3 className="text-2xl font-serif mb-4">Website Preview</h3>
                  <p className="text-sm text-gray-500 font-light mb-6">See how your salon looks to the world. Luxury home page layout for your clients.</p>
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-widest">
                    View Website <ChevronRight size={14} />
                  </div>
                </div>

                <div 
                  onClick={() => setCurrentView('website_gallery')}
                  className="glass-card p-10 rounded-[2.5rem] group cursor-pointer hover:translate-y-[-5px] transition-all"
                >
                  <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-900 group-hover:text-white transition-all">
                    <ImageIcon size={24} />
                  </div>
                  <h3 className="text-2xl font-serif mb-4">Salon Gallery</h3>
                  <p className="text-sm text-gray-500 font-light mb-6">Showcase your best work. Photos of hair, nails, and facials to inspire clients.</p>
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-widest">
                    Open Gallery <ChevronRight size={14} />
                  </div>
                </div>

                <div 
                  onClick={() => setCurrentView('marketing_studio')}
                  className="glass-card p-10 rounded-[2.5rem] group cursor-pointer hover:translate-y-[-5px] transition-all md:col-span-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-900 group-hover:text-white transition-all">
                        <PenTool size={24} />
                      </div>
                      <h3 className="text-2xl font-serif mb-4">Marketing Content Studio</h3>
                      <p className="text-sm text-gray-500 font-light mb-6 leading-relaxed max-w-xl">
                        AI-powered tools to write Instagram captions, WhatsApp offers, and more for Perfect Image. 
                        Luxury copy at your fingertips.
                      </p>
                      <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-widest">
                        Start Creating <ChevronRight size={14} />
                      </div>
                    </div>
                    <div className="hidden lg:block">
                      <div className="grid grid-cols-2 gap-2 opacity-20">
                         {TASK_OPTIONS.slice(0, 4).map((t, i) => <t.icon key={i} size={40} />)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'website_home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-32">
              {/* Hero Section */}
              <header className="animate-fade-in text-center md:text-left">
                <div className="inline-block px-4 py-1.5 bg-white/50 backdrop-blur-sm border border-white/60 rounded-full text-[10px] tracking-[0.25em] uppercase text-amber-800 mb-8">
                  Dubai's Iconic Sheikh Zayed Road
                </div>
                <h2 className="text-6xl md:text-9xl font-serif text-gray-900 leading-[1] mb-10 tracking-tighter">
                  The Art of <br/>
                  <span className="italic text-amber-800">Couture Beauty</span>
                </h2>
                <div className="flex flex-col md:flex-row items-center gap-12">
                  <p className="text-gray-600 text-xl md:text-2xl max-w-xl leading-relaxed font-light">
                    Every face is a canvas, every hair a masterpiece. Welcome to the pinnacle of luxury grooming on Sheikh Zayed Road. 
                  </p>
                  <div className="hidden lg:block h-[1px] w-32 bg-amber-200"></div>
                  <button 
                    onClick={() => setCurrentView('booking')}
                    className="bg-amber-900 text-white px-12 py-6 rounded-full font-bold tracking-[0.3em] text-[10px] uppercase shadow-2xl hover:scale-105 transition-transform shrink-0"
                  >
                    SECURE YOUR APPOINTMENT
                  </button>
                </div>
              </header>

              {/* Experience Gallery Placeholder / Visual Break */}
              <section className="relative h-[400px] md:h-[600px] rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600" 
                  className="w-full h-full object-cover" 
                  alt="Salon Interior" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent flex items-end p-12">
                   <div className="text-white max-w-xl">
                      <h3 className="text-3xl font-serif mb-2">Our Sanctuary</h3>
                      <p className="text-sm font-light text-white/80 uppercase tracking-widest leading-loose">Designed for peace. Crafted for perfection. Experience our premium Sheikh Zayed Road location.</p>
                   </div>
                </div>
              </section>

              {/* Our Philosophy */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-8">
                  <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-800">Our Essence</h3>
                  <h2 className="text-5xl font-serif leading-tight">Where tradition meets <span className="italic">modern innovation</span>.</h2>
                  <p className="text-gray-600 leading-loose font-light text-lg">
                    At Perfect Image, we believe beauty is not a one-size-fits-all concept. Our specialists are trained in the latest global trends while maintaining a personal touch that considers your unique features and lifestyle.
                  </p>
                  <div className="grid grid-cols-2 gap-8 pt-8">
                    <div>
                      <div className="text-4xl font-serif text-amber-900 mb-2">154</div>
                      <div className="text-[9px] uppercase tracking-widest font-bold text-gray-400">Iconic Location</div>
                    </div>
                    <div>
                      <div className="text-4xl font-serif text-amber-900 mb-2">15+</div>
                      <div className="text-[9px] uppercase tracking-widest font-bold text-gray-400">Expert Stylists</div>
                    </div>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-[4rem]">
                  <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" className="rounded-[3.5rem] w-full h-[500px] object-cover" alt="Stylist working" />
                </div>
              </section>

              {/* Service Grid - Refined */}
              <section className="space-y-16">
                <div className="text-center">
                  <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-800 mb-4">Our Services</h3>
                  <h2 className="text-5xl font-serif">Luxury At Every Level</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: 'Hair Masterclass', icon: Palette, desc: 'From Balayage to Keratin, our colorists are world-renowned.', price: 'Starts AED 150' },
                    { title: 'Bridal Artistry', icon: Heart, desc: 'Bespoke packages including makeup, hair, and henna.', price: 'Custom Quote' },
                    { title: 'Advanced Skin', icon: Sparkles, desc: 'HydraFacials and deep cleansing for a Dubai glow.', price: 'Starts AED 350' }
                  ].map((s, i) => (
                    <div key={i} className="glass-card p-12 rounded-[3.5rem] hover:translate-y-[-8px] transition-all group">
                      <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-amber-900 group-hover:text-white transition-all">
                        <s.icon size={32} />
                      </div>
                      <h4 className="text-3xl font-serif mb-4 tracking-tight">{s.title}</h4>
                      <p className="text-gray-500 font-light leading-relaxed mb-10">{s.desc}</p>
                      <div className="pt-6 border-t border-amber-900/10 flex justify-between items-center">
                         <span className="text-[10px] uppercase tracking-widest font-bold text-amber-800/40">{s.price}</span>
                         <ChevronRight className="text-amber-800" size={18} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Testimonials */}
              <section className="bg-white/40 backdrop-blur-xl p-16 md:p-24 rounded-[5rem] border border-white/60">
                 <div className="max-w-3xl mx-auto text-center space-y-12">
                   <div className="flex justify-center gap-1">
                     {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" className="text-amber-500" />)}
                   </div>
                   <h3 className="text-4xl md:text-5xl font-serif leading-tight italic">
                     "The absolute best experience I've had in Dubai. The attention to detail at Perfect Image is simply unmatched. My stylist understood exactly what I wanted."
                   </h3>
                   <div>
                     <p className="font-bold text-[10px] uppercase tracking-[0.3em] mb-1">Sarah Al-Maktoum</p>
                     <p className="text-gray-400 text-xs italic">Loyal Client for 3 Years</p>
                   </div>
                 </div>
              </section>

              {/* Offer section */}
              <div className="bg-amber-900 p-12 md:p-24 rounded-[5rem] flex flex-col md:flex-row items-center gap-20 overflow-hidden relative shadow-2xl">
                <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
                  <Sparkles size={300} className="text-white" />
                </div>
                <div className="flex-1 relative z-10">
                   <h3 className="text-white/60 text-[10px] uppercase tracking-[0.4em] font-bold mb-6">Exclusive Offer</h3>
                   <h2 className="text-white text-5xl md:text-7xl font-serif mb-8 leading-none">Your First Journey, <br/><span className="text-amber-400 italic">Redefined.</span></h2>
                   <p className="text-white/70 font-light text-xl max-w-xl mb-12">Experience the Perfect Image difference with a special 20% discount on your primary service.</p>
                   <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                     <div className="px-8 py-4 border-2 border-dashed border-white/20 rounded-2xl">
                       <span className="text-white text-2xl font-serif tracking-[0.2em]">PERFECT20</span>
                     </div>
                     <button onClick={() => setCurrentView('booking')} className="text-amber-400 font-bold uppercase tracking-widest text-[10px] underline underline-offset-8">Book with discount</button>
                   </div>
                </div>
              </div>
            </motion.div>
          )}          {currentView === 'website_gallery' && (
            <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
               <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div>
                  <h2 className="text-5xl font-serif text-gray-900 mb-4 tracking-tighter">Salon Portfolio</h2>
                  <p className="text-gray-500 text-lg font-light">Visual inspiration from Dubai's finest transformations.</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                   {['All', 'Interior', 'Hair', 'Nails', 'Skin', 'Makeup'].map(cat => (
                     <button
                       key={cat}
                       onClick={() => setGalleryFilter(cat)}
                       className={`px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${
                         galleryFilter === cat ? 'bg-amber-900 text-white shadow-md' : 'bg-white/40 text-gray-500 hover:bg-white/60'
                       }`}
                     >
                       {cat}
                     </button>
                   ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {GALLERY_IMAGES.filter(img => galleryFilter === 'All' || img.category === galleryFilter).map((img, i) => (
                  <motion.div 
                    key={img.url} 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="group relative overflow-hidden rounded-[2rem] aspect-[4/5] shadow-lg border-2 border-white"
                  >
                    <img 
                      src={img.url} 
                      alt={img.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                       <span className="text-[10px] uppercase tracking-widest text-amber-200 mb-1">{img.category}</span>
                       <h4 className="text-white text-xl font-serif">{img.title}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-16 glass-card p-12 text-center rounded-[3rem]">
                 <h3 className="text-2xl font-serif mb-4">Want something similar?</h3>
                 <p className="text-gray-500 font-light mb-8">Our stylists are ready to create your perfect image.</p>
                 <button 
                  onClick={() => setCurrentView('booking')}
                  className="bg-amber-900 text-white px-8 py-4 rounded-full font-bold tracking-widest text-xs uppercase shadow-lg hover:scale-105 transition-transform"
                >
                   Book Appointment
                 </button>
              </div>
            </motion.div>
          )}

          {currentView === 'booking' && (
            <motion.div key="booking" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
              {!isBookingConfirmed ? (
                <>
                  {!showBookingPreview ? (
                    <div className="glass-card p-10 md:p-14 rounded-[3rem]">
                      <header className="mb-10 text-center">
                        <h2 className="text-4xl font-serif text-gray-900 mb-4">Book Your Session</h2>
                        <p className="text-gray-500 font-light uppercase tracking-widest text-[10px]">Excellence on Sheikh Zayed Road</p>
                      </header>
                      
                      <form onSubmit={handleBookingSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-amber-800 tracking-widest">Select Service</label>
                            <select 
                              required
                              value={booking.service}
                              onChange={e => setBooking({...booking, service: e.target.value})}
                              className="w-full glass-input rounded-2xl p-4 text-sm focus:outline-none"
                            >
                              <option value="">Choose a service...</option>
                              {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-amber-800 tracking-widest">Appointment Date</label>
                            <input 
                              type="date"
                              required
                              value={booking.date}
                              onChange={e => setBooking({...booking, date: e.target.value})}
                              className="w-full glass-input rounded-2xl p-4 text-sm focus:outline-none"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-amber-800 tracking-widest">Preferred Time</label>
                            <input 
                              type="time"
                              required
                              value={booking.time}
                              onChange={e => setBooking({...booking, time: e.target.value})}
                              className="w-full glass-input rounded-2xl p-4 text-sm focus:outline-none"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-amber-800 tracking-widest">Your Full Name</label>
                            <input 
                              type="text"
                              required
                              placeholder="Ex: Sarah Johnson"
                              value={booking.name}
                              onChange={e => setBooking({...booking, name: e.target.value})}
                              className="w-full glass-input rounded-2xl p-4 text-sm focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-amber-800 tracking-widest">Phone Number</label>
                          <input 
                            type="tel"
                            required
                            placeholder="+971 50 123 4567"
                            value={booking.phone}
                            onChange={e => setBooking({...booking, phone: e.target.value})}
                            className="w-full glass-input rounded-2xl p-4 text-sm focus:outline-none"
                          />
                        </div>
                        
                        <button 
                          type="submit"
                          className="w-full bg-amber-900 text-white py-5 rounded-full font-bold tracking-[0.2em] text-[10px] uppercase mt-8 shadow-xl hover:bg-amber-800 transition-all font-sans"
                        >
                          PREVIEW BOOKING
                        </button>
                      </form>
                    </div>
                  ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-10 md:p-14 rounded-[3rem]">
                      <header className="mb-10 text-center">
                        <h2 className="text-4xl font-serif text-gray-900 mb-4">Confirm Details</h2>
                        <p className="text-gray-500 font-light uppercase tracking-widest text-[10px]">Please verify your information</p>
                      </header>

                      <div className="bg-amber-50/50 rounded-3xl p-8 mb-10 border border-amber-100">
                        <div className="space-y-6">
                          <div className="flex justify-between items-center pb-4 border-b border-amber-200/30">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-amber-800/60">Service</span>
                            <span className="font-serif text-xl text-amber-900">{booking.service}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-8">
                            <div>
                              <p className="text-[10px] uppercase tracking-widest font-bold text-amber-800/60 mb-1">Date</p>
                              <p className="font-medium">{booking.date}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-widest font-bold text-amber-800/60 mb-1">Time</p>
                              <p className="font-medium">{booking.time}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-8 pt-4 border-t border-amber-200/30">
                            <div>
                              <p className="text-[10px] uppercase tracking-widest font-bold text-amber-800/60 mb-1">Name</p>
                              <p className="font-medium">{booking.name}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-widest font-bold text-amber-800/60 mb-1">Phone</p>
                              <p className="font-medium font-mono">{booking.phone}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <button 
                          onClick={confirmBooking}
                          className="w-full bg-amber-900 text-white py-5 rounded-full font-bold tracking-[0.2em] text-[10px] uppercase shadow-xl hover:bg-amber-800 transition-all font-sans"
                        >
                          CONFIRM & BOOK
                        </button>
                        <button 
                          onClick={() => setShowBookingPreview(false)}
                          className="w-full py-4 text-gray-400 font-bold tracking-[0.2em] text-[10px] uppercase hover:text-amber-900 transition-all font-sans"
                        >
                          GO BACK & EDIT
                        </button>
                      </div>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-12 md:p-16 rounded-[3rem] text-center">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600 border border-green-100">
                    <Check size={40} />
                  </div>
                  <h2 className="text-4xl font-serif text-gray-900 mb-4">Request Sent</h2>
                  <p className="text-gray-500 font-light mb-12">Thank you, {booking.name}. We've received your request and will confirm shortly via WhatsApp.</p>
                  
                  <div className="bg-amber-50/50 rounded-3xl p-8 mb-12 text-left border border-amber-100">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-amber-800 mb-6 pb-4 border-b border-amber-200/40">Booking Summary</h4>
                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                       <span className="text-gray-400">Service:</span> <span className="font-medium">{booking.service}</span>
                       <span className="text-gray-400">Date:</span> <span className="font-medium">{booking.date}</span>
                       <span className="text-gray-400">Time:</span> <span className="font-medium">{booking.time}</span>
                       <span className="text-gray-400">Phone:</span> <span className="font-medium">{booking.phone}</span>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button 
                      onClick={shareBookingOnWhatsApp}
                      className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-[10px] tracking-widest uppercase shadow-lg shadow-green-200/50"
                    >
                      <MessageSquare size={16} /> SEND TO WHATSAPP
                    </button>
                    <button 
                      onClick={() => {
                        setIsBookingConfirmed(false);
                        setCurrentView('dashboard');
                      }}
                      className="px-8 py-4 text-gray-400 font-bold text-[10px] tracking-widest uppercase hover:text-amber-900 transition-colors"
                    >
                      BACK TO HOME
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {currentView === 'marketing_studio' && (
            <motion.div key="marketing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
              <header className="animate-fade-in">
                <div className="inline-block px-4 py-1.5 bg-white/50 backdrop-blur-sm border border-white/60 rounded-full text-[10px] tracking-[0.25em] uppercase text-amber-800 mb-8 shadow-sm">
                  Excellence on Sheikh Zayed Road
                </div>
                <h2 className="text-5xl md:text-7xl font-serif text-gray-900 leading-[1.1] mb-8">
                  Crafting <br/>
                  <span className="italic text-amber-800">Dubai\'s Narrative</span>
                </h2>
                <p className="text-gray-600 text-lg md:text-xl max-w-2xl leading-relaxed font-light">
                  AI tools to help you write amazing captions and messages for your clients.
                </p>
              </header>

              <div className="glass-card p-10 md:p-14 rounded-[3rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                   <activeTask.icon size={120} className="text-amber-900" />
                </div>

                <div className="relative z-10">
                  <label className="block text-[10px] uppercase tracking-[0.3em] font-bold text-amber-800/60 mb-6">Enter Details</label>
                  <textarea
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder={activeTask.placeholder}
                    className="w-full h-40 md:h-52 glass-input rounded-3xl p-8 text-gray-800 focus:outline-none focus:ring-4 focus:ring-amber-900/5 transition-all resize-none text-lg font-light placeholder:text-gray-400/60 shadow-inner"
                  />
                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleGenerate}
                      disabled={isGenerating || !userInput.trim()}
                      className="group flex items-center gap-4 bg-amber-900 hover:bg-amber-800 text-white px-10 py-5 rounded-full font-medium tracking-widest text-xs uppercase transition-all shadow-xl hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isGenerating ? (
                        <Loader2 className="animate-spin text-amber-200" size={18} />
                      ) : (
                        <>
                          <span>GENERATE NOW</span>
                          <Sparkles size={16} className="text-amber-400 group-hover:scale-110 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {generatedContent && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="glass-card p-12 md:p-16 rounded-[3rem] relative"
                  >
                    <div className="flex justify-between items-center mb-12">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-amber-800 rounded-full"></div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-amber-800">Curation Complete</h4>
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={sendGeneratedToWhatsApp}
                          className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-green-600 hover:text-green-700 underline underline-offset-4"
                        >
                          <MessageSquare size={14} /> Send to WhatsApp
                        </button>
                        <button 
                          onClick={copyToClipboard}
                          className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-amber-900 transition-colors"
                        >
                          {copied ? (
                            <>
                              <Check size={14} className="text-amber-600" />
                              <span className="text-amber-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div className="markdown-body prose prose-lg prose-amber max-w-none prose-headings:font-serif prose-headings:font-light overflow-auto max-h-[600px] pr-6 custom-scrollbar font-light italic-serif-support">
                      <ReactMarkdown>{generatedContent}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {currentView === 'dashboard' && (
          <div className="mt-32 text-center select-none animate-fade-in delay-200">
             <div className="font-serif text-8xl md:text-[140px] leading-none mb-6 italic text-amber-900/5 tracking-tighter">Perfect Image</div>
          </div>
        )}
      </main>
    </div>
  );
}
