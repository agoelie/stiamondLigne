import { useState, useEffect } from 'react';
import { Building, Send, Shield, CheckCircle2, Loader2, ArrowRight, ArrowLeft, Wallet } from 'lucide-react';

type Step = 'details' | 'otp' | 'success';

export default function TransferPage() {
  const [step, setStep] = useState<Step>('details');
  const [iban, setIban] = useState('');
  const [amount, setAmount] = useState('');
  const [bankName, setBankName] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableBalance = 24562.00;

  // Mock Bank Detection based on IBAN prefix
  useEffect(() => {
    const detectBank = (inputIban: string) => {
      const prefix = inputIban.substring(0, 2).toUpperCase();
      if (prefix === 'GB') return 'Barclays Bank PLC';
      if (prefix === 'US') return 'JPMorgan Chase';
      if (prefix === 'DE') return 'Deutsche Bank';
      if (prefix === 'FR') return 'BNP Paribas';
      if (prefix === 'CH') return 'UBS Group AG';
      return 'Global International Bank';
    };

    if (iban.replace(/\s/g, '').length >= 8) {
      setIsDetecting(true);
      const timer = setTimeout(() => {
        setBankName(detectBank(iban.replace(/\s/g, '')));
        setIsDetecting(false);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setBankName(null);
    }
  }, [iban]);

  const handleIbanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Basic IBAN formatting (add space every 4 chars)
    const val = e.target.value.replace(/\s/g, '').toUpperCase();
    const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setIban(formatted);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || /^\d*\.?\d{0,2}$/.test(val)) {
      setAmount(val);
    }
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!iban || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > availableBalance) return;
    setStep('otp');
  };

  const handleSubmitTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setStep('success');
  };

  const resetForm = () => {
    setIban('');
    setAmount('');
    setOtp('');
    setBankName(null);
    setStep('details');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Send Money</h1>
        <p className="text-sm text-slate-500 mt-1">Transfer funds securely to any bank account worldwide.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Progress Bar */}
        <div className="flex h-1 bg-slate-100">
          <div className={`h-full bg-indigo-600 transition-all duration-500 ${step === 'details' ? 'w-1/3' : step === 'otp' ? 'w-2/3' : 'w-full'}`}></div>
        </div>

        <div className="p-6 sm:p-10">
          {step === 'details' && (
            <form onSubmit={handleReview} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Recipient Section */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Building className="w-5 h-5 text-indigo-600" />
                  Recipient Details
                </h2>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="iban">
                    IBAN or Account Number
                  </label>
                  <input
                    id="iban"
                    type="text"
                    value={iban}
                    onChange={handleIbanChange}
                    placeholder="GB00 ABCD 1234 5678 9012 34"
                    className="block w-full px-4 py-3 border border-slate-200 rounded-xl text-base transition-colors bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none font-mono tracking-wider"
                    required
                  />
                </div>

                {/* Bank Detection Feedback */}
                <div className={`h-14 rounded-xl flex items-center px-4 transition-all ${
                  isDetecting ? 'bg-slate-50 border border-slate-100' : 
                  bankName ? 'bg-emerald-50 border border-emerald-100' : 'hidden'
                }`}>
                  {isDetecting ? (
                    <div className="flex items-center gap-3 text-slate-500">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm font-medium">Detecting bank...</span>
                    </div>
                  ) : bankName ? (
                    <div className="flex items-center gap-3 text-emerald-700">
                      <Building className="w-5 h-5" />
                      <div>
                        <p className="text-sm font-semibold">{bankName}</p>
                        <p className="text-xs text-emerald-600/80">Verified Institution</p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Amount Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-indigo-600" />
                    Amount
                  </h2>
                  <span className="text-sm font-medium text-slate-500">
                    Available: <span className="text-slate-900">${availableBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </span>
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-2xl font-semibold text-slate-400">$</span>
                  </div>
                  <input
                    type="text"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="0.00"
                    className={`block w-full pl-10 pr-4 py-4 border ${
                      amount && parseFloat(amount) > availableBalance ? 'border-red-300 focus:ring-red-500 focus:border-red-500 bg-red-50' : 'border-slate-200 focus:ring-indigo-600 focus:border-indigo-600 bg-slate-50 focus:bg-white'
                    } rounded-xl text-3xl font-bold transition-colors outline-none`}
                    required
                  />
                </div>
                {amount && parseFloat(amount) > availableBalance && (
                  <p className="text-sm text-red-600 font-medium">Insufficient funds for this transfer.</p>
                )}
              </div>

              <button
                type="submit"
                disabled={!iban || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > availableBalance || isDetecting}
                className="w-full flex items-center justify-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Review Transfer <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleSubmitTransfer} className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Security Verification</h2>
                <p className="text-slate-500 max-w-sm mx-auto">
                  To authorize this transfer of <span className="font-semibold text-slate-900">${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span> to <span className="font-semibold text-slate-900">{bankName || 'Unknown Bank'}</span>, please enter the 6-digit code sent to your phone.
                </p>
              </div>

              <div className="max-w-xs mx-auto">
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="block w-full px-4 py-4 border border-slate-200 rounded-xl text-center text-3xl tracking-[0.5em] font-mono transition-colors bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none"
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="w-full sm:w-1/3 flex items-center justify-center gap-2 py-4 px-4 border border-slate-200 rounded-xl text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" /> Back
                </button>
                <button
                  type="submit"
                  disabled={otp.length < 6 || isSubmitting}
                  className="w-full sm:w-2/3 flex items-center justify-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Confirm Transfer <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center space-y-6 py-8 animate-in zoom-in-95 duration-500">
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Transfer Successful!</h2>
              <p className="text-slate-500 max-w-md mx-auto text-lg">
                Your transfer of <span className="font-semibold text-slate-900">${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span> to <span className="font-semibold text-slate-900">{iban}</span> has been processed.
              </p>
              
              <div className="bg-slate-50 rounded-2xl p-6 max-w-sm mx-auto text-left border border-slate-100 mt-8">
                <div className="flex justify-between py-2 border-b border-slate-200/60">
                  <span className="text-slate-500 text-sm">Reference ID</span>
                  <span className="font-mono text-sm font-medium text-slate-900">TRX-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200/60">
                  <span className="text-slate-500 text-sm">Date & Time</span>
                  <span className="text-sm font-medium text-slate-900">{new Date().toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500 text-sm">Fee</span>
                  <span className="text-sm font-medium text-emerald-600">$0.00</span>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={resetForm}
                  className="inline-flex items-center justify-center gap-2 py-3 px-8 border border-transparent rounded-full shadow-sm text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all"
                >
                  Make another transfer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
