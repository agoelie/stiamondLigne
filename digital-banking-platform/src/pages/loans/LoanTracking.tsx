import { useState } from 'react';
import { 
  Search, 
  FileText, 
  UserCheck, 
  CheckCircle2, 
  Settings, 
  Send, 
  Loader2, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';

const LOAN_STEPS = [
  { id: 1, title: 'Request received', description: 'Your application has been successfully submitted.', icon: FileText },
  { id: 2, title: 'Application review', description: 'Our credit team is reviewing your financial profile.', icon: UserCheck },
  { id: 3, title: 'Loan approved', description: 'Congratulations! Your loan has been approved.', icon: CheckCircle2 },
  { id: 4, title: 'Transfer preparation', description: 'We are setting up the transfer to your account.', icon: Settings },
  { id: 5, title: 'Transfer sent', description: 'The funds have been dispatched to your bank.', icon: Send },
];

// Mock database response
interface LoanDetails {
  code: string;
  amount: number;
  currentStep: number; // 1 to 5
  dateApplied: string;
  estimatedCompletion: string;
}

export default function LoanTracking() {
  const [trackingCode, setTrackingCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;

    setIsSearching(true);
    setError(null);
    setLoanDetails(null);

    // Simulate API network request
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock logic: If code is 'INVALID', show error. Otherwise, show a mock status.
    if (trackingCode.toUpperCase() === 'INVALID') {
      setError('No loan application found with this tracking code. Please check and try again.');
    } else {
      // Deterministically pick a step based on the length of the code for demo purposes
      // Default to step 4 (Transfer preparation) for a good visual demo
      const step = trackingCode.length % 2 === 0 ? 4 : 3; 
      
      setLoanDetails({
        code: trackingCode.toUpperCase(),
        amount: 15000.00,
        currentStep: step,
        dateApplied: 'Oct 24, 2026',
        estimatedCompletion: 'Oct 26, 2026',
      });
    }
    
    setIsSearching(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Loan Tracking</h1>
        <p className="text-sm text-slate-500 mt-1">Enter your application code to check the real-time status of your loan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Search & Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Track Application</h2>
            <form onSubmit={handleTrack} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="trackingCode">
                  Tracking Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    id="trackingCode"
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                    placeholder="e.g. LN-84729"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-sm transition-colors bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none font-mono tracking-wide"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={!trackingCode.trim() || isSearching}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isSearching ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    Track Loan <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-600 animate-in fade-in duration-300">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Loan Summary Card (Visible only when tracked) */}
          {loanDetails && (
            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg text-white animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-sm font-medium text-slate-400 mb-4">Application Summary</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Requested Amount</p>
                  <p className="text-2xl font-bold text-white">
                    ${loanDetails.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Date Applied</p>
                    <p className="text-sm font-medium">{loanDetails.dateApplied}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 mb-1">Est. Completion</p>
                    <p className="text-sm font-medium text-emerald-400">{loanDetails.estimatedCompletion}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Status Timeline */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm min-h-[500px] flex flex-col">
            <h2 className="text-lg font-semibold text-slate-900 mb-8">Application Status</h2>
            
            {!loanDetails && !isSearching && (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-sm">Enter a tracking code to view the status.</p>
                <p className="text-xs text-slate-500">Try entering any code (e.g., "LN-123")</p>
              </div>
            )}

            {isSearching && (
              <div className="flex-1 flex flex-col items-center justify-center text-indigo-600 space-y-4">
                <Loader2 className="w-10 h-10 animate-spin" />
                <p className="text-sm font-medium text-slate-600">Retrieving application data...</p>
              </div>
            )}

            {loanDetails && (
              <div className="relative flex-1 animate-in fade-in duration-500">
                {/* Vertical Line */}
                <div className="absolute left-[27px] top-4 bottom-8 w-0.5 bg-slate-100"></div>
                
                {/* Active Line Fill */}
                <div 
                  className="absolute left-[27px] top-4 w-0.5 bg-indigo-600 transition-all duration-1000 ease-out"
                  style={{ 
                    height: `${Math.max(0, ((loanDetails.currentStep - 1) / (LOAN_STEPS.length - 1)) * 100)}%`,
                    maxHeight: 'calc(100% - 2rem)'
                  }}
                ></div>

                <div className="space-y-8 relative z-10">
                  {LOAN_STEPS.map((step, index) => {
                    const isCompleted = step.id < loanDetails.currentStep;
                    const isCurrent = step.id === loanDetails.currentStep;
                    const isPending = step.id > loanDetails.currentStep;
                    const Icon = step.icon;

                    return (
                      <div key={step.id} className={`flex gap-6 ${isPending ? 'opacity-50' : ''}`}>
                        {/* Status Icon / Node */}
                        <div className="relative flex-shrink-0">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-white transition-colors duration-500 ${
                            isCompleted ? 'bg-indigo-600 text-white' : 
                            isCurrent ? 'bg-indigo-100 text-indigo-600 ring-2 ring-indigo-600 ring-offset-2' : 
                            'bg-slate-100 text-slate-400'
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          {/* Pulse effect for current step */}
                          {isCurrent && (
                            <div className="absolute inset-0 rounded-full border-2 border-indigo-600 animate-ping opacity-20"></div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="pt-3 pb-4">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className={`text-base font-bold ${isCurrent ? 'text-indigo-600' : 'text-slate-900'}`}>
                              {step.title}
                            </h3>
                            {isCompleted && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
                                Done
                              </span>
                            )}
                            {isCurrent && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800 animate-pulse">
                                In Progress
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed max-w-md">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
