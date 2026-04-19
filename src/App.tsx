import React, { useState, useEffect, useCallback } from 'react';
import { 
  Search, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  Info, 
  User, 
  Calendar,
  ShieldCheck,
  Building2,
  Map as MapIcon,
  Globe,
  Settings,
  Zap,
  Bookmark,
  BookmarkCheck,
  Download,
  Upload,
  X,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Interfaces ---

interface Official {
  name: string;
  title: string;
  party: string;
  photoUrl?: string;
  urls?: string[];
  phones?: string[];
  emails?: string[];
  level: 'Federal' | 'State' | 'Local';
  role?: string;
  votes?: { bill: string; action: string; date: string }[];
}

interface RepresentationData {
  address: string;
  officials: Official[];
  registrationUrl: string;
}

// --- Mock Database (Multi-Region) ---

const CIVIC_DIRECTORY: Record<string, RepresentationData> = {
  "Mountain View, CA": {
    address: "Mountain View, CA",
    registrationUrl: "https://registertovote.ca.gov/",
    officials: [
      {
        name: "Joseph R. Biden",
        title: "President of the United States",
        party: "Democratic Party",
        level: "Federal",
        photoUrl: "https://picsum.photos/seed/biden/200/200",
        role: "Head of State and Head of Government of the United States of America.",
        votes: [{ bill: "Infrastructure Act", action: "Signed", date: "2021-11-15" }]
      },
      {
        name: "Alex Padilla",
        title: "U.S. Senator",
        party: "Democratic Party",
        level: "Federal",
        photoUrl: "https://picsum.photos/seed/padilla/200/200",
        role: "California's senior senator in the United States Senate."
      },
      {
        name: "Gavin Newsom",
        title: "Governor of California",
        party: "Democratic Party",
        level: "State",
        photoUrl: "https://picsum.photos/seed/newsom/200/200",
        role: "Chief executive of the state of California."
      },
      {
        name: "Margaret Abe-Koga",
        title: "Mayor of Mountain View",
        party: "Non-partisan",
        level: "Local",
        photoUrl: "https://picsum.photos/seed/abekoga/200/200",
        role: "Ceremonial head of city government."
      }
    ]
  },
  "Austin, TX": {
    address: "Austin, TX",
    registrationUrl: "https://www.votetexas.gov/register-to-vote/",
    officials: [
      {
        name: "Joseph R. Biden",
        title: "President of the United States",
        party: "Democratic Party",
        level: "Federal",
        photoUrl: "https://picsum.photos/seed/biden/200/200"
      },
      {
        name: "Ted Cruz",
        title: "U.S. Senator",
        party: "Republican Party",
        level: "Federal",
        photoUrl: "https://picsum.photos/seed/cruz/200/200"
      },
      {
        name: "Greg Abbott",
        title: "Governor of Texas",
        party: "Republican Party",
        level: "State",
        photoUrl: "https://picsum.photos/seed/abbott/200/200"
      },
      {
        name: "Kirk Watson",
        title: "Mayor of Austin",
        party: "Non-partisan",
        level: "Local",
        photoUrl: "https://picsum.photos/seed/watson/200/200"
      }
    ]
  },
  "New York, NY": {
    address: "New York, NY",
    registrationUrl: "https://www.ny.gov/services/register-vote",
    officials: [
      {
        name: "Joseph R. Biden",
        title: "President of the United States",
        party: "Democratic Party",
        level: "Federal",
        photoUrl: "https://picsum.photos/seed/biden/200/200"
      },
      {
        name: "Chuck Schumer",
        title: "U.S. Senator",
        party: "Democratic Party",
        level: "Federal",
        photoUrl: "https://picsum.photos/seed/schumer/200/200"
      },
      {
        name: "Kathy Hochul",
        title: "Governor of New York",
        party: "Democratic Party",
        level: "State",
        photoUrl: "https://picsum.photos/seed/hochul/200/200"
      },
      {
        name: "Eric Adams",
        title: "Mayor of New York City",
        party: "Democratic Party",
        level: "Local",
        photoUrl: "https://picsum.photos/seed/adams/200/200"
      }
    ]
  }
};

const DEFAULT_ENTRY = CIVIC_DIRECTORY["Mountain View, CA"];

// --- Components ---

interface OfficialCardProps {
  official: Official;
  trackedBills: string[];
  toggleTrackBill: (bill: string) => void;
  key?: React.Key;
}

const OfficialCard = ({ official, trackedBills, toggleTrackBill }: OfficialCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const accentClass = official.level === 'Federal' ? 'fed-accent' : 
                    official.level === 'State' ? 'state-accent' : 'local-accent';
  
  const levelIcon = official.level === 'Federal' ? <Globe size={14} className="text-fed-blue" /> :
                    official.level === 'State' ? <Building2 size={14} className="text-state-green" /> :
                    <MapPin size={14} className="text-local-purple" />;

  return (
    <motion.div 
      layout
      className={`gov-card ${accentClass} mb-4`}
    >
      <div className="p-4 flex items-start space-x-4">
        <img 
          src={official.photoUrl || "https://picsum.photos/seed/placeholder/200/200"} 
          alt={official.name}
          className="w-16 h-16 rounded-lg object-cover bg-gray-100 flex-shrink-0 grayscale hover:grayscale-0 transition-all cursor-zoom-in"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            {levelIcon}
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{official.level} Official</span>
          </div>
          <h3 className="text-lg font-bold leading-tight">{official.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{official.title}</p>
          <div className="inline-block px-2 py-0.5 rounded bg-gray-100 text-[10px] font-bold text-gray-500 uppercase">
            {official.party}
          </div>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 hover:bg-gray-50 rounded-full transition-colors"
        >
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-gray-50/50"
          >
            <div className="p-4 space-y-4">
              {official.role && (
                <div>
                  <h4 className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                    <Info size={12} />
                    <span>The Role</span>
                  </h4>
                  <p className="text-sm leading-relaxed text-gray-700">{official.role}</p>
                </div>
              )}
              
              {official.votes && (
                <div>
                  <h4 className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    <Calendar size={12} />
                    <span>Recent Activity</span>
                  </h4>
                  <div className="space-y-2">
                    {official.votes.map((vote, i) => {
                      const isTracked = trackedBills.includes(vote.bill);
                      return (
                        <div key={i} className="flex justify-between items-center text-xs p-2 bg-white rounded border border-gray-100 shadow-sm group">
                          <div className="flex-1">
                            <span className="font-semibold">{vote.bill}</span>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-[10px] font-bold text-blue-600">{vote.action}</span>
                              <span className="text-[10px] text-gray-400">{vote.date}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <button 
                              onClick={() => {
                                // Mock Calendar Sync
                                const msg = `Reminder: ${vote.bill} activity for ${official.name} on ${vote.date}. Added to your local calendar.`;
                                alert(msg);
                              }}
                              className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-fed-blue transition-colors"
                              title="Sync to Calendar"
                            >
                              <Calendar size={14} />
                            </button>
                            <button 
                              onClick={() => toggleTrackBill(vote.bill)}
                              className={`p-1.5 rounded transition-colors ${isTracked ? 'bg-fed-blue/10 text-fed-blue' : 'hover:bg-gray-100 text-gray-400'}`}
                              title={isTracked ? "Untrack Bill" : "Track Bill"}
                            >
                              {isTracked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-2">
                <button className="flex-1 flex items-center justify-center space-x-2 py-2 bg-white border border-gray-200 rounded text-xs font-bold hover:bg-gray-50 transition-colors">
                  <User size={14} />
                  <span>View Bio</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 py-2 bg-white border border-gray-200 rounded text-xs font-bold hover:bg-gray-50 transition-colors">
                  <ExternalLink size={14} />
                  <span>Contact</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  const [address, setAddress] = useState('');
  const [data, setData] = useState<RepresentationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trackedBills, setTrackedBills] = useState<string[]>([]);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'officials' | 'ballot' | 'alerts'>('officials');

  // Persistence: Load tracked bills
  useEffect(() => {
    const stored = localStorage.getItem('civic_tracked_bills');
    if (stored) {
      try {
        setTrackedBills(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load tracked bills");
      }
    }
  }, []);

  // Persistence: Save tracked bills
  useEffect(() => {
    localStorage.setItem('civic_tracked_bills', JSON.stringify(trackedBills));
  }, [trackedBills]);

  const toggleTrackBill = (bill: string) => {
    setTrackedBills(prev => 
      prev.includes(bill) ? prev.filter(b => b !== bill) : [...prev, bill]
    );
  };

  const exportCivicKey = () => {
    const exportData = {
      trackedBills,
      exportDate: new Date().toISOString(),
      version: '1.0.4-MVP'
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CivicLens_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importCivicKey = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported.trackedBills) {
          setTrackedBills(imported.trackedBills);
          alert("Backup successfully restored from Civic Key.");
        }
      } catch (e) {
        alert("Invalid Civic Key file.");
      }
    };
    reader.readAsText(file);
  };

  const fetchRepresentatives = useCallback(async (searchAddress: string) => {
    setLoading(true);
    setError(null);
    
    // Simulate lookup delay
    setTimeout(() => {
      const query = searchAddress.toLowerCase();
      let match = CIVIC_DIRECTORY["Mountain View, CA"];

      if (query.includes("austin") || query.includes("tx") || query.includes("texas")) {
        match = CIVIC_DIRECTORY["Austin, TX"];
      } else if (query.includes("new york") || query.includes("ny")) {
        match = CIVIC_DIRECTORY["New York, NY"];
      }

      setData(match);
      setLoading(false);
    }, 800);
  }, []);

  const handleUseMyLocation = () => {
    if ("geolocation" in navigator) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(async (position) => {
        // In a real app, we'd reverse geocode here.
        // For now, we simulate the fetch for a default location.
        await fetchRepresentatives("Current Location");
      }, (err) => {
        setError("Location access denied.");
        setLoading(false);
      });
    }
  };

  useEffect(() => {
    // Initial load for demo
    fetchRepresentatives("Default");
  }, [fetchRepresentatives]);

  return (
    <div className="min-h-screen flex flex-col max-w-lg mx-auto bg-gray-50 border-x border-gray-200 shadow-xl">
      {/* Header */}
      <header className="sticky-header p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-fed-blue flex items-center justify-center shadow-lg">
              <ShieldCheck className="text-white" size={18} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">CivicLens</h1>
          </div>
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <Settings size={20} />
          </button>
        </div>

        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchRepresentatives(address)}
            placeholder="Enter home address..." 
            className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-12 text-sm focus:ring-2 ring-fed-blue/20 outline-none transition-all shadow-sm"
          />
          <button 
            onClick={handleUseMyLocation}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-fed-blue hover:bg-blue-50 rounded-lg transition-colors"
          >
            <MapPin size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 space-y-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4 pt-4"
            >
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-gray-200 animate-pulse rounded-lg" />
              ))}
            </motion.div>
          ) : data ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Voter Registration Hub */}
              <section>
                <h2 className="section-label mb-3">Voter Registration</h2>
                <div className="bg-gradient-to-br from-fed-blue to-blue-900 p-6 rounded-xl text-white shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold mb-2">Are you registered?</h3>
                    <p className="text-sm text-blue-100 mb-4 leading-relaxed">Ensure your voice is heard in the upcoming elections. Check your status or register today.</p>
                    <a 
                      href={data.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-white text-fed-blue font-bold px-4 py-2 rounded-lg text-sm hover:bg-blue-50 transition-all"
                    >
                      <span>Register to Vote</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-10">
                    <ShieldCheck size={128} />
                  </div>
                </div>
              </section>

              {/* Rep Sections */}
              {(['Federal', 'State', 'Local'] as const).map(level => {
                const officials = data.officials.filter(o => o.level === level);
                if (officials.length === 0) return null;

                return (
                  <section key={level}>
                    <h2 className="section-label mb-4">{level} Government</h2>
                    <div className="space-y-4">
                      {officials.map((official, i) => (
                        <OfficialCard 
                          key={i} 
                          official={official} 
                          trackedBills={trackedBills}
                          toggleTrackBill={toggleTrackBill}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </motion.div>
          ) : error ? (
            <div className="text-center py-12">
              <Info className="mx-auto text-red-400 mb-4" size={48} />
              <p className="text-gray-600 px-8">{error}</p>
            </div>
          ) : null}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-6 bg-white border-t border-gray-100">
        <div className="flex items-center justify-between opacity-50 mb-4">
          <div className="flex items-center space-x-2">
            <Building2 size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Election Data 2026</span>
          </div>
          <p className="text-[9px] font-mono">v1.0.4-MVP</p>
        </div>
        <p className="text-[10px] leading-relaxed text-gray-500">
          CivicLens uses the Google Civic Information API to retrieve public data. Bio images and roles may be sourced from Wikipedia.
        </p>
      </footer>

      {/* Navigation - Bottom Bar */}
      <nav className="sticky bottom-0 bg-white border-t border-gray-200 flex justify-around p-3 pb-6 safe-area-inset-bottom">
        <button 
          onClick={() => setActiveTab('officials')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'officials' ? 'text-fed-blue' : 'text-gray-400'}`}
        >
          <MapIcon size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Officials</span>
        </button>
        <button 
          onClick={() => setActiveTab('ballot')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'ballot' ? 'text-fed-blue' : 'text-gray-400'}`}
        >
          <Building2 size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Ballot</span>
        </button>
        <button 
          onClick={() => setActiveTab('alerts')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'alerts' ? 'text-fed-blue' : 'text-gray-400'}`}
        >
          <Zap size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Alerts</span>
        </button>
      </nav>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-2">
                    <Settings className="text-fed-blue" size={20} />
                    <h2 className="text-lg font-bold">Preferences</h2>
                  </div>
                  <button 
                    onClick={() => setIsSettingsOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Privacy Policy */}
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start space-x-3">
                    <Lock className="text-fed-blue flex-shrink-0 mt-0.5" size={18} />
                    <div>
                      <h3 className="text-sm font-bold text-fed-blue mb-1">Local-First Privacy</h3>
                      <p className="text-xs text-blue-800 leading-relaxed">
                        CivicLens stores all data locally on this device. We have no servers, no accounts, and no tracking. Your data stays yours.
                      </p>
                    </div>
                  </div>

                  {/* Civic Key Section */}
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Civic Key Backup</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={exportCivicKey}
                        className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:border-fed-blue hover:bg-blue-50/10 transition-all group"
                      >
                        <Download className="text-gray-400 group-hover:text-fed-blue mb-2" size={20} />
                        <span className="text-[10px] font-bold uppercase tracking-tight text-gray-600">Export Key</span>
                      </button>
                      <label className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl hover:border-fed-blue hover:bg-blue-50/10 transition-all group cursor-pointer">
                        <Upload className="text-gray-400 group-hover:text-fed-blue mb-2" size={20} />
                        <span className="text-[10px] font-bold uppercase tracking-tight text-gray-600">Import Key</span>
                        <input type="file" accept=".json" onChange={importCivicKey} className="hidden" />
                      </label>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2 italic text-center">
                      Use your Civic Key to transfer data between devices without an account.
                    </p>
                  </div>

                  {/* Settings Items */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Calendar size={18} className="text-gray-400" />
                        <span className="text-sm font-medium">Calendar Connection</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active</span>
                    </div>
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <MapPin size={18} className="text-gray-400" />
                        <span className="text-sm font-medium">Clear Location Cache</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center opacity-40">
                  <span className="text-[9px] font-bold uppercase tracking-tighter">Digital Jurist Protocol v1</span>
                  <ShieldCheck size={16} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
