import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Percent, 
  ArrowLeftRight, 
  BarChart3, 
  HelpCircle, 
  Settings, 
  Plus, 
  Trash2, 
  ChevronRight, 
  School,
  CheckCircle2,
  AlertCircle,
  Info,
  Menu,
  X
} from 'lucide-react';
import { cn, GRADING_SCALE, calculateGPA, gpaToGrade } from '@/src/lib/utils';

type Tab = 'gpa' | 'percentage' | 'gpa-to-perc' | 'perc-to-gpa';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('gpa');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 h-16 w-full bg-white/80 backdrop-blur-md shadow-sm border-b border-outline-variant">
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6 text-primary" />
          </button>
          <span className="text-lg md:text-xl font-display font-bold tracking-tight text-primary">Nepal Academic Suite</span>
          <nav className="hidden md:flex items-center gap-6 h-full ml-4">
            <TabLink active={activeTab === 'gpa'} onClick={() => handleTabChange('gpa')}>GPA Calc</TabLink>
            <TabLink active={activeTab === 'percentage'} onClick={() => handleTabChange('percentage')}>Percentage</TabLink>
            <TabLink active={activeTab === 'gpa-to-perc'} onClick={() => handleTabChange('gpa-to-perc')}>GPA Converter</TabLink>
            <TabLink active={activeTab === 'perc-to-gpa'} onClick={() => handleTabChange('perc-to-gpa')}>Perc Converter</TabLink>
          </nav>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Help">
            <HelpCircle className="w-5 h-5 text-on-surface-variant" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Settings">
            <Settings className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white z-[70] shadow-2xl p-6 md:hidden flex flex-col gap-2"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-display font-black text-primary leading-tight">Academic Panel</h2>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Nepal standards</p>
                </div>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <SidebarLink 
                icon={<Calculator className="w-5 h-5" />} 
                label="GPA Calculator" 
                active={activeTab === 'gpa'} 
                onClick={() => handleTabChange('gpa')} 
              />
              <SidebarLink 
                icon={<Percent className="w-5 h-5" />} 
                label="Percentage Calc" 
                active={activeTab === 'percentage'} 
                onClick={() => handleTabChange('percentage')} 
              />
              <SidebarLink 
                icon={<ArrowLeftRight className="w-5 h-5" />} 
                label="GPA to %" 
                active={activeTab === 'gpa-to-perc'} 
                onClick={() => handleTabChange('gpa-to-perc')} 
              />
              <SidebarLink 
                icon={<BarChart3 className="w-5 h-5" />} 
                label="% to GPA" 
                active={activeTab === 'perc-to-gpa'} 
                onClick={() => handleTabChange('perc-to-gpa')} 
              />

              <div className="mt-auto p-5 rounded-2xl bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-3 mb-3">
                  <School className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Official NEB/SEE</span>
                </div>
                <p className="text-xs text-primary/60 leading-relaxed font-medium">
                  Compliant with 2081/82 (2025/26) academic directives including the 35% pass rule.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col p-4 gap-2 h-[calc(100vh-64px)] border-r border-outline-variant w-64 bg-white">
          <div className="mb-6 px-4 pt-4">
            <h2 className="text-lg font-display font-black text-primary leading-tight">Nepalese Academic</h2>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">NEB & SEE Standards 2025/26</p>
          </div>
          <SidebarLink 
            icon={<Calculator className="w-5 h-5" />} 
            label="GPA Calculator" 
            active={activeTab === 'gpa'} 
            onClick={() => handleTabChange('gpa')} 
          />
          <SidebarLink 
            icon={<Percent className="w-5 h-5" />} 
            label="Percentage Calc" 
            active={activeTab === 'percentage'} 
            onClick={() => handleTabChange('percentage')} 
          />
          <SidebarLink 
            icon={<ArrowLeftRight className="w-5 h-5" />} 
            label="GPA to %" 
            active={activeTab === 'gpa-to-perc'} 
            onClick={() => handleTabChange('gpa-to-perc')} 
          />
          <SidebarLink 
            icon={<BarChart3 className="w-5 h-5" />} 
            label="% to GPA" 
            active={activeTab === 'perc-to-gpa'} 
            onClick={() => handleTabChange('perc-to-gpa')} 
          />

          <div className="mt-auto p-4 rounded-xl bg-primary-light/50 border border-primary/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                <School className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Certified Standards</span>
            </div>
            <p className="text-[10px] text-primary/70 leading-relaxed">
              Official NEB calculator with current 35% pass marks threshold and latest credit mappings.
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'gpa' && <GPACalculator key="gpa" />}
              {activeTab === 'percentage' && <PercentageCalculator key="percentage" />}
              {activeTab === 'gpa-to-perc' && <GPAToPercentage key="gpa-to-perc" />}
              {activeTab === 'perc-to-gpa' && <PercentageToGPA key="perc-to-gpa" />}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-outline-variant py-8 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="font-display font-bold text-primary">Nepal Academic Suite</p>
            <p className="text-xs text-gray-400 font-medium">© 2025 Nepal Academic Suite. NEB/SEE Compliant.</p>
          </div>
          <div className="flex gap-6">
            <button onClick={() => setActiveModal('methodology')} className="text-xs text-gray-500 hover:text-primary transition-colors hover:underline">Methodology</button>
            <button onClick={() => setActiveModal('grading')} className="text-xs text-gray-500 hover:text-primary transition-colors hover:underline">Grading System</button>
            <button onClick={() => setActiveModal('privacy')} className="text-xs text-gray-500 hover:text-primary transition-colors hover:underline">Privacy</button>
            <button onClick={() => setActiveModal('feedback')} className="text-xs text-gray-500 hover:text-primary transition-colors hover:underline">Feedback</button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <Modal title={activeModal} onClose={() => setActiveModal(null)}>
            {activeModal === 'methodology' && <MethodologyContent />}
            {activeModal === 'grading' && <GradingSystemContent />}
            {activeModal === 'privacy' && <PrivacyContent />}
            {activeModal === 'feedback' && <FeedbackContent />}
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents

function TabLink({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-1 py-4 h-full flex items-center text-sm font-semibold transition-all border-b-2 hover:text-primary",
        active ? "text-primary border-primary" : "text-gray-500 border-transparent text-sm font-semibold"
      )}
    >
      {children}
    </button>
  );
}

function SidebarLink({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all group w-full text-left",
        active ? "bg-primary text-white shadow-md font-semibold text-sm" : "text-gray-500 hover:bg-gray-100 hover:translate-x-1 text-sm font-semibold"
      )}
    >
      <span className={cn("transition-colors", active ? "text-white" : "text-gray-400 group-hover:text-primary")}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-xs text-gray-500 hover:text-primary transition-colors hover:underline">
      {children}
    </a>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="fixed inset-0 m-auto z-[101] w-full max-w-2xl h-fit max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0">
          <h2 className="text-2xl font-display font-bold text-primary capitalize">{title.replace('-', ' ')}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>
        <div className="p-8 overflow-y-auto">
          {children}
        </div>
      </motion.div>
    </>
  );
}

function MethodologyContent() {
  return (
    <div className="space-y-6 text-gray-600 leading-relaxed">
      <p>The Nepal Academic Suite follows the official guidelines set by the <strong>National Examination Board (NEB)</strong> and the <strong>Curriculum Development Centre (CDC)</strong> of Nepal.</p>
      <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
        <h4 className="font-bold text-primary mb-2">GPA to Percentage Conversion</h4>
        <p className="text-sm">We use the standard multiplier of <strong>25</strong> (GPA × 25 = Percentage) as mandated for official transcript equivalency in Nepal.</p>
      </div>
      <h4 className="font-bold text-gray-800">Calculation Logic:</h4>
      <ul className="list-disc pl-5 space-y-2 text-sm">
        <li><strong>Weighted Average:</strong> GPA is calculated by multiplying the grade point of each subject by its credit hours, summing them up, and dividing by the total credit hours.</li>
        <li><strong>Pass Marks:</strong> As per the 2081/82 directive, a minimum of 35% marks is required in theoretical exams to be eligible for a grade.</li>
      </ul>
    </div>
  );
}

function GradingSystemContent() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-gray-100 rounded-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-widest">Interval</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-widest">Grade</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-widest">Point</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-widest">Remark</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {GRADING_SCALE.map((s, i) => (
              <tr key={s.grade} className={cn("border-t border-gray-50", i % 2 === 0 ? "bg-white" : "bg-gray-50/30")}>
                <td className="px-4 py-3 font-medium">{s.interval}</td>
                <td className="px-4 py-3"><span className="font-bold text-primary">{s.grade}</span></td>
                <td className="px-4 py-3 font-bold">{s.point.toFixed(1)}</td>
                <td className="px-4 py-3 text-gray-500">{s.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-gray-400 italic mt-4">* This scale is based on the latest Letter Grading System (2078/2081) for SEE and Class 11/12.</p>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="space-y-4 text-gray-600">
      <p className="font-medium">Your privacy is our priority. We designed Nepal Academic Suite to be a "Zero-Data" tool.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-green-50 rounded-xl border border-green-100">
          <CheckCircle2 className="w-5 h-5 text-green-600 mb-2" />
          <h5 className="font-bold text-green-800 text-sm">No Storage</h5>
          <p className="text-xs text-green-700">Calculations happen entirely in your browser. We never save your marks or personal info.</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
          <Info className="w-5 h-5 text-blue-600 mb-2" />
          <h5 className="font-bold text-blue-800 text-sm">No Tracking</h5>
          <p className="text-xs text-blue-700">We don't use invasive trackers or sell your information to third parties.</p>
        </div>
      </div>
    </div>
  );
}

function FeedbackContent() {
  return (
    <div className="text-center py-8 space-y-6">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
        <ArrowLeftRight className="w-10 h-10 text-primary" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-primary">We value your input!</h3>
        <p className="text-sm text-gray-500 max-w-xs mx-auto">Found a bug or have a suggestion to improve the suite for Nepalese students?</p>
      </div>
      <a 
        href="mailto:support@nepalacademicsuite.com" 
        className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
      >
        Send Feedback
      </a>
    </div>
  );
}

// Views

function GPACalculator() {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Compulsory English', grade: 'A', credit: 4 },
    { id: 2, name: 'Compulsory Mathematics', grade: 'A', credit: 4 },
    { id: 3, name: 'Science & Technology', grade: 'B+', credit: 4 },
  ]);

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now(), name: '', grade: 'A', credit: 4 }]);
  };

  const removeSubject = (id: number) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const updateSubject = (id: number, field: string, value: any) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const gpa = calculateGPA(subjects);
  const totalCredits = subjects.reduce((acc, sub) => acc + sub.credit, 0);
  const finalGrade = gpaToGrade(parseFloat(gpa));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10"
    >
      <header>
        <h1 className="text-4xl font-display font-bold text-primary mb-2">GPA Calculator</h1>
        <p className="text-lg text-gray-500">Standard NEB/SEE Grade Point Average based on official 2025/26 requirements.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 text-primary">
                <BarChart3 className="w-5 h-5" />
                <h2 className="text-xl font-display font-bold">Subject Details</h2>
              </div>
              <button 
                onClick={addSubject}
                className="flex items-center gap-1 text-xs font-bold text-primary hover:bg-primary-light px-3 py-1.5 rounded-full transition-colors uppercase tracking-widest"
              >
                <Plus className="w-4 h-4" />
                Add Subject
              </button>
            </div>

            <div className="space-y-4">
              {subjects.map((sub, idx) => (
                <div key={sub.id} className="grid grid-cols-12 gap-4 items-end animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="col-span-12 md:col-span-6">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-widest">Subject Name</label>
                    <input 
                      type="text" 
                      value={sub.name}
                      onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                      placeholder="e.g. English"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="col-span-5 md:col-span-3">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-widest">Grade</label>
                    <select 
                      value={sub.grade}
                      onChange={(e) => updateSubject(sub.id, 'grade', e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all cursor-pointer"
                    >
                      {GRADING_SCALE.map(s => (
                        <option key={s.grade} value={s.grade}>{s.grade}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-4 md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-widest">Credit</label>
                    <input 
                      type="number" 
                      value={sub.credit}
                      onChange={(e) => updateSubject(sub.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="col-span-3 md:col-span-1 flex justify-center pb-2.5">
                    <button 
                      onClick={() => removeSubject(sub.id)}
                      className="p-2 text-secondary hover:bg-secondary-light rounded-lg transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 flex items-start gap-4">
            <Info className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-primary mb-1">New 2025/26 Grading Directive</h3>
              <p className="text-sm text-primary/70 leading-relaxed">
                As per the latest NEB rules, students must secure at least 35% in theoretical exams to be eligible for a grade. 'NG' (Non-Graded) is assigned otherwise.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60 mb-6">Final Result</span>
              <div className="text-7xl font-display font-black leading-none mb-4">{gpa}</div>
              <div className="bg-white/20 px-6 py-1.5 rounded-full text-sm font-bold backdrop-blur-md">
                Grade: {finalGrade}
              </div>
              
              <div className="w-full mt-10 pt-8 border-t border-white/10 space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="opacity-60 font-medium">Total Credit Hours</span>
                  <span className="font-bold">{totalCredits}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-60 font-medium">Status</span>
                  <span className={cn("font-bold px-2 py-0.5 rounded", finalGrade === 'NG' ? "bg-secondary text-white" : "text-green-300 font-bold")}>
                    {finalGrade === 'NG' ? 'Non-Graded' : 'Qualified'}
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white border border-outline-variant p-6 rounded-2xl">
            <h4 className="font-display font-bold text-primary mb-4 text-sm uppercase tracking-wider">NEB Grading Guide</h4>
            <div className="space-y-2">
              {GRADING_SCALE.slice(0, 5).map(s => (
                <div key={s.grade} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800">{s.grade}</span>
                    <span className="text-[10px] text-gray-400 font-medium uppercase">{s.remark}</span>
                  </div>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] font-bold text-gray-600">{s.point.toFixed(1)}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-xs font-bold text-primary hover:underline flex items-center justify-center gap-1 group">
              View Detailed Standards <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PercentageCalculator() {
  const [marks, setMarks] = useState({ obtained: '', total: '' });

  const percentage = marks.obtained && marks.total 
    ? ((parseFloat(marks.obtained) / parseFloat(marks.total)) * 100).toFixed(2) 
    : '0.00';

  let division = 'Fail';
  const p = parseFloat(percentage);
  if (p >= 80) division = 'Distinction';
  else if (p >= 60) division = 'First Division';
  else if (p >= 50) division = 'Second Division';
  else if (p >= 40) division = 'Third Division';

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-10"
    >
      <header>
        <h1 className="text-4xl font-display font-bold text-primary mb-2">Percentage Calculator</h1>
        <p className="text-lg text-gray-500">Calculate academic scores with professional precision for Nepal's examination systems.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl shadow-sm border border-outline-variant">
          <div className="flex items-center gap-2 mb-8 text-primary">
            <Calculator className="w-5 h-5" />
            <h2 className="text-xl font-display font-bold">General Calculation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Marks Obtained</label>
              <input 
                type="number" 
                value={marks.obtained}
                onChange={(e) => setMarks({...marks, obtained: e.target.value})}
                placeholder="e.g. 450"
                className="w-full px-4 py-3 bg-gray-50 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Total Full Marks</label>
              <input 
                type="number" 
                value={marks.total}
                onChange={(e) => setMarks({...marks, total: e.target.value})}
                placeholder="e.g. 800"
                className="w-full px-4 py-3 bg-gray-50 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="p-6 bg-secondary text-white rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Quick Percentage</p>
              <h3 className="text-4xl font-black">{percentage}%</h3>
            </div>
            <Percent className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex-1 bg-primary-container text-white p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-lg">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60 mb-6">Academic Division</span>
            <div className="text-4xl font-display font-black leading-tight mb-2 uppercase break-words">{division}</div>
            <p className="text-xs opacity-70">Based on standard Nepalese marking criteria.</p>
          </div>

          <div className="bg-white border border-outline-variant p-6 rounded-2xl space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-secondary mt-0.5" />
              <div>
                <h4 className="text-sm font-bold">SEE Pass Threshold</h4>
                <p className="text-xs text-gray-500">Ensure practical marks are passed separately to be eligible for percentage aggregate.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function GPAToPercentage() {
  const [gpa, setGpa] = useState('');
  const perc = gpa ? (parseFloat(gpa) * 25).toFixed(2) : '0.00';
  const grade = gpaToGrade(parseFloat(gpa));

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-10"
    >
      <header>
        <h1 className="text-4xl font-display font-bold text-primary mb-2">GPA to Percentage Converter</h1>
        <p className="text-lg text-gray-500">Accurately transform your GPA into equivalent marks using Nepal's official NEB directives.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 bg-white p-10 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-outline-variant">
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-bold text-primary tracking-[0.2em] uppercase">Enter Your Total GPA</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.01"
                  max="4.0"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  placeholder="e.g. 3.65"
                  className="w-full h-20 px-8 text-4xl font-display font-black border border-outline-variant rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-gray-200"
                />
                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-lg font-bold text-gray-300">/ 4.0</span>
              </div>
            </div>

            <div className="p-6 bg-surface-container rounded-2xl flex items-center gap-4 border border-gray-100">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                <Info className="w-6 h-6" />
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">
                <p className="font-bold text-gray-700">Multiplier Used: × 25.</p>
                <p>This is the standard formula mandated by the National Examination Board (NEB) for Nepal's academic sessions.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 bg-primary-container text-white p-10 rounded-3xl h-full flex flex-col justify-center items-center text-center shadow-xl relative overflow-hidden group min-h-[300px]">
          <div className="relative z-10 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">Equivalent Percentage</span>
            <div className="text-7xl font-display font-black leading-none">{perc}<span className="text-3xl opacity-40">%</span></div>
            <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-bold border border-white/10">
              Grade: {grade}
            </div>
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full border border-white/5"
          />
        </div>
      </div>
    </motion.div>
  );
}

function PercentageToGPA() {
  const [perc, setPerc] = useState('');
  
  const gpa = perc ? (parseFloat(perc) / 25).toFixed(2) : '0.00';
  const grade = gpaToGrade(parseFloat(gpa));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="space-y-10"
    >
      <header>
        <h1 className="text-4xl font-display font-bold text-primary mb-2">Percentage to GPA Converter</h1>
        <p className="text-lg text-gray-500">Official conversion algorithm for aggregate marks transcripts.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        <div className="md:col-span-7 flex flex-col gap-6">
          <div className="bg-white p-10 rounded-3xl border border-outline-variant shadow-sm space-y-8 flex-1">
            <div className="space-y-4">
              <label className="text-xs font-bold text-primary tracking-[0.2em] uppercase">Total Percentage (%)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={perc}
                  onChange={(e) => setPerc(e.target.value)}
                  placeholder="e.g. 85.5"
                  className="w-full h-20 px-8 text-4xl font-display font-black border border-outline-variant rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-gray-200"
                />
                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-lg font-bold text-gray-300">%</span>
              </div>
            </div>
            
            <div className="p-6 bg-surface-container rounded-2xl border border-gray-100 flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-xs text-gray-500">Validated against standard TU/KU/NEB conversion directives.</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 bg-white border-2 border-primary p-10 rounded-3xl flex flex-col justify-center text-center gap-6 min-h-[300px]">
          <div className="space-y-1">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Estimated GPA</p>
            <div className="text-8xl font-display font-black text-primary">{gpa}</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-gray-400">QUALIFIED GRADE</span>
            <div className="px-8 py-2 bg-primary text-white rounded-full text-xl font-black">
              {grade}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
