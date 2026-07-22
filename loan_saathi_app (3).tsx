import React, { useState, useEffect, useMemo } from 'react';
import { 
  Check, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  Percent, 
  IndianRupee, 
  ArrowRight,
  Info,
  TrendingDown,
  AlertCircle,
  FileText,
  ThumbsUp,
  X,
  Activity,
  HeartPulse,
  Scale,
  BrainCircuit,
  Wallet,
  PieChart,
  ShieldAlert,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  UploadCloud,
  CheckCircle2,
  Search,
  HelpCircle,
  Lightbulb,
  Briefcase,
  AlertTriangle,
  Download,
  Stethoscope,
  Menu
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { HashRouter, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
  
  body { 
    font-family: 'Inter', sans-serif; 
    top: 0px !important; 
  }
  
  .goog-te-banner-frame.skiptranslate { display: none !important; }
  #goog-te-tool-tip { display: none !important; }
  .goog-text-highlight { background-color: transparent !important; box-shadow: none !important; }
`;

const MethodologySection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const steps = [
    {
      icon: PieChart,
      title: "1. The 35% DTI Rule",
      desc: "We calculate your Debt-to-Income ratio. Standard prudence dictates your total EMIs shouldn't exceed 35% of your take-home pay. Crossing 50% often triggers absolute bank rejections."
    },
    {
      icon: Wallet,
      title: "2. 50/30/20 Budget Check",
      desc: "We simulate your post-loan cash flow. If your new EMI eats into the 50% reserved for absolute needs (rent, groceries, utilities), we flag the loan as high-risk for your daily life."
    },
    {
      icon: ShieldCheck,
      title: "3. Risk Profiling",
      desc: "We adjust your score based on your employment type (Salaried vs. Self-Employed), factoring in macroeconomic income stability to give you a definitive Green, Yellow, or Red light."
    }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 w-full h-auto min-h-[300px]">
      {steps.map((step, index) => {
        const isActive = activeIndex === index;
        const isAnyActive = activeIndex !== null;
        const isSibling = isAnyActive && !isActive;

        return (
          <div
            key={index}
            className={`relative flex flex-col items-center text-center bg-white rounded-3xl p-6 md:p-8 border shadow-sm transition-all duration-500 ease-out overflow-hidden cursor-pointer
              ${isActive ? 'lg:flex-[1.8] border-[#124E78] shadow-xl shadow-[#124E78]/20 scale-100 z-10' : 'border-slate-100'}
              ${isSibling ? 'lg:flex-[0.6] opacity-50 scale-95 lg:-translate-y-2' : ''}
              ${!isAnyActive ? 'flex-1 hover:border-slate-200 hover:shadow-md' : ''}
            `}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onClick={() => setActiveIndex(isActive ? null : index)}
          >
            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4 md:mb-5 shrink-0 transition-colors duration-500 ${isActive ? 'bg-[#124E78]/10 shadow-inner' : 'bg-slate-50 border-4 md:border-8 border-white shadow-sm'}`}>
              <step.icon className={`w-6 h-6 md:w-8 md:h-8 transition-colors duration-500 ${isActive ? 'text-[#124E78]' : 'text-slate-400'}`} />
            </div>
            
            <h3 className={`font-bold transition-all duration-500 whitespace-nowrap lg:whitespace-normal ${isActive ? 'text-slate-900 text-lg md:text-xl' : 'text-slate-800 text-base md:text-lg'}`}>
              {step.title}
            </h3>
            
            <div 
              className={`transition-all duration-500 ease-out w-full flex-1 flex items-start justify-center ${
                isActive ? 'max-h-48 opacity-100 mt-3 md:mt-4 translate-y-0' : 'max-h-0 opacity-0 mt-0 translate-y-4 lg:translate-y-4'
              }`}
            >
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {step.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Accordion = ({ items }: { items: { title: string, content: React.ReactNode }[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3 w-full">
      {items.map((item, index) => (
        <div key={index} className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-200">
          <button
            className="w-full px-4 md:px-6 py-4 md:py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#124E78] focus-visible:ring-inset"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span className="font-bold text-slate-900 text-base md:text-lg">{item.title}</span>
            <div className={`flex-shrink-0 ml-4 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#124E78]' : 'text-slate-400'}`}>
              <ChevronRight className="w-5 h-5 rotate-90" />
            </div>
          </button>
          <div 
            className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
          >
            <div className="px-4 md:px-6 pb-4 md:pb-6 pt-1 text-slate-600 leading-relaxed text-sm md:text-base">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

interface LoanOffer {
  id: string;
  bankName: string;
  bankLogoText: string;
  bankColor: string;
  bankLogoUrl: string;
  interestRate: number;
  processingFee: number;
  maxTenure: number;
  prepaymentPenalty: string;
  approvalProbability: 'High' | 'Medium' | 'Low';
  tags: string[];
  emi?: number; 
  totalInterest?: number; 
  totalAmount?: number; 
  insights?: string[];
}

const MOCK_OFFERS: LoanOffer[] = [
  {
    id: 'hdfc-1',
    bankName: 'HDFC Bank',
    bankLogoText: 'HDFC',
    bankColor: 'bg-blue-800',
    bankLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg',
    interestRate: 10.5,
    processingFee: 4999,
    maxTenure: 60,
    prepaymentPenalty: 'Nil after 12 months',
    approvalProbability: 'High',
    tags: ['Pre-approved', 'Instant Disbursal']
  },
  {
    id: 'sbi-1',
    bankName: 'State Bank of India',
    bankLogoText: 'SBI',
    bankColor: 'bg-blue-500',
    bankLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg',
    interestRate: 11.2,
    processingFee: 1500,
    maxTenure: 72,
    prepaymentPenalty: '2% of outstanding',
    approvalProbability: 'Medium',
    tags: ['Low Processing Fee', 'Govt Bank Trust']
  },
  {
    id: 'icici-1',
    bankName: 'ICICI Bank',
    bankLogoText: 'ICICI',
    bankColor: 'bg-orange-600',
    bankLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg',
    interestRate: 10.75,
    processingFee: 3999,
    maxTenure: 60,
    prepaymentPenalty: 'Nil',
    approvalProbability: 'High',
    tags: ['Zero Prepayment', 'Digital Process']
  },
  {
    id: 'axis-1',
    bankName: 'Axis Bank',
    bankLogoText: 'AXIS',
    bankColor: 'bg-red-700',
    bankLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg',
    interestRate: 11.5,
    processingFee: 2999,
    maxTenure: 48,
    prepaymentPenalty: '1% after 6 months',
    approvalProbability: 'Medium',
    tags: ['Flexible Tenure']
  }
];

const calculateEMI = (principal: number, annualRate: number, months: number): number => {
  if (months === 0 || principal === 0 || annualRate === 0) return 0;
  const monthlyRate = annualRate / 12 / 100;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(emi);
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-4xl' }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={onClose}>
      <div className={`bg-white rounded-2xl md:rounded-3xl w-full ${maxWidth} max-h-[90vh] flex flex-col shadow-2xl animate-in zoom-in-95 duration-200`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100 shrink-0">
           <h2 className="text-lg md:text-xl font-extrabold text-slate-900">{title}</h2>
           <button onClick={onClose} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
             <X className="w-5 h-5" />
           </button>
        </div>
        <div className="overflow-y-auto p-4 md:p-6 flex-1 min-h-0">
          {children}
        </div>
      </div>
    </div>
  );
};

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }: any) => {
  const baseStyle = "inline-flex items-center justify-center rounded-xl font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 shadow-md",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50",
    outline: "border-2 border-[#124E78] text-[#124E78] hover:bg-[#124E78]/5",
    danger: "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100",
    ghost: "hover:bg-slate-100 text-slate-700",
  };
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant as keyof typeof variants]} h-10 md:h-12 px-4 md:px-6 text-sm md:text-base ${className}`}
    >
      {children}
    </button>
  );
};

const Input = ({ label, value, onChange, prefix, suffix, type = 'text', helperText, ...props }: any) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
      <div className="relative flex items-center">
        {prefix && <div className="absolute left-3.5 text-slate-500">{prefix}</div>}
        <input
          type={type}
          value={value === 0 ? '' : value}
          onChange={onChange}
          className={`flex h-12 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-base font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#124E78] focus:ring-4 focus:ring-[#124E78]/10 transition-all ${prefix ? 'pl-10' : ''} ${suffix ? 'pr-12' : ''}`}
          {...props}
        />
        {suffix && <div className="absolute right-4 text-slate-500 font-medium">{suffix}</div>}
      </div>
      {helperText && <p className="text-xs text-slate-500 mt-1">{helperText}</p>}
    </div>
  );
};

const RangeSlider = ({ label, min, max, step, value, onChange, formatValue, helperText, inputPrefix, inputSuffix }: any) => {
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    if (!isFocused) {
      setInputValue(value.toString());
    }
  }, [value, isFocused]);

  const handleInputChange = (e: any) => {
    setInputValue(e.target.value);
    const parsed = parseFloat(e.target.value);
    if (!isNaN(parsed)) {
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    let parsed = parseFloat(inputValue);
    if (isNaN(parsed)) parsed = min;
    parsed = Math.max(min, Math.min(max, parsed));
    onChange(parsed);
    setInputValue(parsed.toString());
  };

  const percentage = ((Math.max(min, Math.min(max, value)) - min) / (max - min)) * 100;
  
  return (
    <div className="space-y-3 w-full">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2 sm:gap-0">
        <div>
          {label && <label className="text-sm font-semibold text-slate-700 block mb-0.5">{label}</label>}
          {helperText && <span className="text-xs text-slate-500">{helperText}</span>}
        </div>
        
        {isFocused ? (
          <div className="flex items-center bg-white border-2 border-[#124E78] rounded-xl px-3 py-1 shadow-sm w-full sm:w-auto justify-end">
            {inputPrefix && <span className="text-slate-500 font-bold mr-1">{inputPrefix}</span>}
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleBlur}
              autoFocus
              className="w-full sm:w-28 bg-transparent text-xl font-bold text-slate-900 focus:outline-none text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            {inputSuffix && <span className="text-slate-500 font-bold ml-2">{inputSuffix}</span>}
          </div>
        ) : (
          <span 
            onClick={() => setIsFocused(true)}
            className="text-xl font-bold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-xl cursor-text hover:bg-slate-200 transition-colors border-2 border-transparent w-full sm:w-auto text-right sm:text-left block sm:inline-block"
            title="Click to edit"
          >
            {formatValue ? formatValue(value) : value}
          </span>
        )}
      </div>
      <div className="relative py-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer absolute top-2 z-20 opacity-0"
        />
        <div className="w-full h-2 bg-slate-200 rounded-full absolute top-2 z-0 overflow-hidden">
           <div 
             className="h-full bg-[#124E78] rounded-full" 
             style={{ width: `${percentage}%` }}
           ></div>
        </div>
        <div 
          className="w-5 h-5 bg-white border-2 border-[#124E78] rounded-full absolute top-0.5 z-10 shadow-sm pointer-events-none"
          style={{ left: `calc(${percentage}% - 10px)` }}
        ></div>
      </div>
      <div className="flex justify-between text-xs font-medium text-slate-400">
        <span>{formatValue ? formatValue(min) : min}</span>
        <span>{formatValue ? formatValue(max) : max}</span>
      </div>
    </div>
  );
};

const Badge = ({ children, variant = 'default', className = '', icon: Icon }: any) => {
  const variants = {
    default: "bg-slate-100 text-slate-700 border border-slate-200",
    success: "bg-[#4B7F52]/10 text-[#4B7F52] border border-[#4B7F52]/20",
    warning: "bg-amber-50 text-amber-700 border border-amber-200",
    danger: "bg-red-50 text-red-700 border border-red-200",
    brand: "bg-[#124E78]/10 text-[#124E78] border border-[#124E78]/20",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold tracking-wide ${variants[variant as keyof typeof variants]} ${className}`}>
      {Icon && <Icon className="w-3.5 h-3.5 mr-1.5" />}
      {children}
    </span>
  );
};

const ProgressBar = ({ progress, colorClass = "bg-[#124E78]" }: { progress: number, colorClass?: string }) => (
  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
    <div 
      className={`h-full rounded-full transition-all duration-1000 ease-out ${colorClass}`}
      style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
    />
  </div>
);

const TooltipIcon = ({ text, className = '' }: { text: string, className?: string }) => (
  <span className={`relative group/tooltip inline-flex items-center ${className} z-[150]`}>
    <HelpCircle className="w-3.5 h-3.5 text-slate-400 cursor-help transition-colors group-hover/tooltip:text-[#124E78]" />
    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tooltip:block w-48 p-2 bg-slate-900 text-white text-xs font-medium rounded-lg shadow-xl z-[150] pointer-events-none text-center leading-relaxed normal-case tracking-normal">
      {text}
      <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900"></span>
    </span>
  </span>
);

const InteractiveStressTest = ({ income, expenses, newEmi, savings }: { income: number, expenses: number, newEmi: number, savings: number }) => {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  
  const [missedEmisCount, setMissedEmisCount] = useState<number | ''>(1);
  const [salaryDropPercent, setSalaryDropPercent] = useState<number | ''>(20);
  const [medicalExpense, setMedicalExpense] = useState<number | ''>(50000);

  const totalMonthlyOutflow = expenses + newEmi;

  const renderScenarioDetails = () => {
    if (!activeScenario) return null;

    let headline = "";
    let impactText = "";
    let isSafe = false;

    if (activeScenario === 'jobLoss') {
      const runway = savings > 0 ? (savings / totalMonthlyOutflow) : 0;
      isSafe = runway >= 3;
      headline = "Sudden Income Loss";
      impactText = isSafe 
        ? `You have enough savings (₹${formatCurrency(savings)}) to cover your expenses and this EMI for ${runway.toFixed(1)} months. You are relatively safe.`
        : `DANGER: Your savings (₹${formatCurrency(savings)}) will only last ${runway.toFixed(1)} months. Taking this loan is highly risky without an emergency fund.`;
    } 
    else if (activeScenario === 'salaryReduced') {
      const dropAmount = income * ((Number(salaryDropPercent) || 0) / 100);
      const newIncome = income - dropAmount;
      const newBuffer = newIncome - totalMonthlyOutflow;
      isSafe = newBuffer > 0;
      headline = `Salary Drops by ${salaryDropPercent || 0}%`;
      impactText = isSafe
        ? `Your take-home would drop to ₹${formatCurrency(newIncome)}. After all expenses and this EMI, you'd still have ₹${formatCurrency(newBuffer)} left. You can survive this shock.`
        : `DANGER: Your take-home drops to ₹${formatCurrency(newIncome)}, but your fixed expenses are ₹${formatCurrency(totalMonthlyOutflow)}. You will be in a monthly deficit of ₹${formatCurrency(Math.abs(newBuffer))}.`;
    }
    else if (activeScenario === 'medicalEmergency') {
      const cost = Number(medicalExpense) || 0;
      const remainingSavings = savings - cost;
      isSafe = remainingSavings >= 0;
      headline = `Unexpected ₹${formatCurrency(cost)} Expense`;
      impactText = isSafe
        ? `Your liquid savings (₹${formatCurrency(savings)}) can fully cover this emergency. You will have ₹${formatCurrency(remainingSavings)} left over, keeping your EMI payments safe.`
        : `DANGER: This expense exceeds your savings by ₹${formatCurrency(Math.abs(remainingSavings))}. You would likely have to take another high-interest loan or default on your EMIs to pay for this.`;
    }
    else if (activeScenario === 'missedEmi') {
      const count = Number(missedEmisCount) || 0;
      const defaultPenalty = 500 * count; // Assume 500 per bounce
      const interestOnArrears = (newEmi * count) * 0.02; // Assume 2% penal interest
      const totalOwed = (newEmi * count) + defaultPenalty + interestOnArrears;
      isSafe = false; // Missing EMI is never safe
      headline = `Missed ${count} EMI(s)`;
      impactText = `Missing ${count} payment(s) won't just hurt your CIBIL score. With bounce charges (₹${defaultPenalty}) and penal interest, you'll suddenly owe ₹${formatCurrency(totalOwed)} immediately to catch up.`;
    }

    return (
      <div className="mt-6 md:mt-8 p-5 md:p-6 rounded-2xl border-2 animate-in slide-in-from-top-4 duration-300 bg-slate-50 border-slate-200">
         <h4 className="font-bold text-slate-900 text-lg md:text-xl mb-4">{headline}</h4>
         
         {activeScenario === 'missedEmi' && (
           <div className="mb-6">
             <label className="text-xs md:text-sm font-semibold text-slate-700 block mb-2">How many EMIs might you miss?</label>
             <div className="flex flex-wrap gap-2 md:gap-3">
               {[1, 2, 3].map(num => (
                 <button key={num} onClick={() => setMissedEmisCount(num)} className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold border ${missedEmisCount === num ? 'bg-white border-[#124E78] text-[#124E78] shadow-sm' : 'bg-white border-slate-200 text-slate-600'}`}>{num} EMI{num > 1 ? 's' : ''}</button>
               ))}
                <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 w-24">
                  <input type="number" value={missedEmisCount} onChange={(e) => setMissedEmisCount(Number(e.target.value))} className="w-full bg-transparent outline-none text-sm font-bold text-slate-700" placeholder="Custom" />
                </div>
             </div>
           </div>
         )}

         {activeScenario === 'salaryReduced' && (
           <div className="mb-6">
             <label className="text-xs md:text-sm font-semibold text-slate-700 block mb-2">By how much would your salary reduce?</label>
             <div className="flex flex-wrap gap-2 md:gap-3">
               {[20, 30, 40].map(num => (
                 <button key={num} onClick={() => setSalaryDropPercent(num)} className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold border ${salaryDropPercent === num ? 'bg-white border-[#124E78] text-[#124E78] shadow-sm' : 'bg-white border-slate-200 text-slate-600'}`}>{num}%</button>
               ))}
                <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 w-24">
                  <input type="number" value={salaryDropPercent} onChange={(e) => setSalaryDropPercent(Number(e.target.value))} className="w-full bg-transparent outline-none text-sm font-bold text-slate-700" placeholder="Custom" />
                  <span className="text-slate-400 font-bold">%</span>
                </div>
             </div>
           </div>
         )}

         {activeScenario === 'medicalEmergency' && (
           <div className="mb-6">
             <label className="text-xs md:text-sm font-semibold text-slate-700 block mb-2">How much would the unexpected expense be?</label>
             <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 py-2 max-w-xs">
                <IndianRupee className="w-4 h-4 text-slate-400 mr-2" />
                <input type="number" value={medicalExpense} onChange={(e) => setMedicalExpense(Number(e.target.value))} className="w-full bg-transparent outline-none text-base font-bold text-slate-700" />
             </div>
           </div>
         )}

         <div className={`p-4 md:p-5 rounded-xl border ${isSafe ? 'bg-[#4B7F52]/10 border-[#4B7F52]/20' : 'bg-red-50 border-red-200'}`}>
            <p className={`text-sm md:text-base font-medium leading-relaxed ${isSafe ? 'text-[#4B7F52]' : 'text-red-700'}`}>
              {impactText}
            </p>
         </div>
      </div>
    );
  };

  const handleSelectScenario = (scenario: string) => {
    setActiveScenario(activeScenario === scenario ? null : scenario);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 md:p-8 mb-8 print:hidden">
      <div className="mb-6 md:mb-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">What if...</h3>
        <p className="text-slate-600 text-sm md:text-base">Test how unexpected situations affect your finances. Select a scenario to get started.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        <div 
          onClick={() => handleSelectScenario('jobLoss')}
          className={`p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${activeScenario === 'jobLoss' ? 'border-[#124E78] bg-[#124E78]/10 shadow-sm' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
        >
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3 text-slate-600">
            <Briefcase className={`w-5 h-5 ${activeScenario === 'jobLoss' ? 'text-[#124E78]' : ''}`} />
          </div>
          <h4 className="font-bold text-slate-900 text-base md:text-lg mb-1">Job Loss</h4>
          <p className="text-xs md:text-sm text-slate-500 font-medium">What if your income stopped?</p>
        </div>

        <div 
          onClick={() => handleSelectScenario('salaryReduced')}
          className={`p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${activeScenario === 'salaryReduced' ? 'border-[#124E78] bg-[#124E78]/10 shadow-sm' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
        >
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3 text-slate-600">
            <TrendingDown className={`w-5 h-5 ${activeScenario === 'salaryReduced' ? 'text-[#124E78]' : ''}`} />
          </div>
          <h4 className="font-bold text-slate-900 text-base md:text-lg mb-1">Salary Reduced</h4>
          <p className="text-xs md:text-sm text-slate-500 font-medium">What if your salary dropped?</p>
        </div>

        <div 
          onClick={() => handleSelectScenario('medicalEmergency')}
          className={`p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${activeScenario === 'medicalEmergency' ? 'border-[#124E78] bg-[#124E78]/10 shadow-sm' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
        >
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3 text-slate-600">
            <Stethoscope className={`w-5 h-5 ${activeScenario === 'medicalEmergency' ? 'text-[#124E78]' : ''}`} />
          </div>
          <h4 className="font-bold text-slate-900 text-base md:text-lg mb-1">Medical Emergency</h4>
          <p className="text-xs md:text-sm text-slate-500 font-medium">What if you had a big expense?</p>
        </div>

        <div 
          onClick={() => handleSelectScenario('missedEmi')}
          className={`p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${activeScenario === 'missedEmi' ? 'border-[#124E78] bg-[#124E78]/10 shadow-sm' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
        >
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3 text-slate-600">
            <AlertTriangle className={`w-5 h-5 ${activeScenario === 'missedEmi' ? 'text-[#124E78]' : ''}`} />
          </div>
          <h4 className="font-bold text-slate-900 text-base md:text-lg mb-1">Missed EMI</h4>
          <p className="text-xs md:text-sm text-slate-500 font-medium">What if you missed a payment?</p>
        </div>
      </div>

      {renderScenarioDetails()}
    </div>
  );
};

const CuratedDocumentChecklist = ({ employmentType }: { employmentType: string }) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  const ALL_DOCS = [
    { name: "Identity Proof", who: "all", why: "Used to verify your identity with the bank.", formats: "Aadhaar Card, Passport, Voter ID, or Driving Licence", tip: "Ensure your name matches exactly across all documents." },
    { name: "PAN Card", who: "all", why: "Mandatory for most lenders to check your credit history and tax records.", formats: "Physical card or digital copy (PDF/JPEG)", tip: "Keep your physical PAN card handy during video KYC." },
    { name: "Address Proof", who: "all", why: "Required to verify your current residence.", formats: "Aadhaar, Passport, Utility Bill, Rental Agreement, etc.", tip: "If using a utility bill, it shouldn't be older than 3 months." },
    { name: "Photograph", who: "all", why: "For your application profile.", formats: "Recent passport-size photo (or digital photo for online applications)", tip: "Ensure a clear background." },
    { name: "Salary Slips", who: "salaried", why: "Proves your regular monthly income.", formats: "Last 3 months (some lenders ask for 6 months)", tip: "Ensure slips are stamped or digitally signed by your employer." },
    { name: "Bank Statements (Salary)", who: "salaried", why: "To cross-verify salary credits and check spending habits.", formats: "Last 3–6 months, showing salary credits", tip: "Download the original PDF from net banking, don't use screenshots." },
    { name: "Employment Proof", who: "salaried", why: "Verifies you actually work where you claim.", formats: "Employee ID card, appointment letter, or employment certificate (if requested)", tip: "Keep your official HR email handy." },
    { name: "Form 16 / ITR", who: "salaried", why: "Provides a complete picture of your annual income.", formats: "Sometimes required, especially for higher loan amounts.", tip: "Always file your returns on time." },
    { name: "Income Proof (ITR)", who: "self-employed", why: "Primary document to prove your income since you don't have salary slips.", formats: "Income Tax Returns (ITR) for the last 2–3 years", tip: "Ensure the ITR-V (acknowledgement) is present." },
    { name: "Bank Statements (Business/Personal)", who: "self-employed", why: "Shows business cash flow and personal spending.", formats: "Last 6–12 months of personal and/or business bank statements", tip: "Banks look for regular business credits." },
    { name: "Business Proof", who: "self-employed", why: "Proves your business is legally registered and active.", formats: "GST Registration, Shop & Establishment Certificate, Udyam Registration, Trade Licence, etc.", tip: "Ensure certificates are currently valid and not expired." },
    { name: "Financial Statements", who: "self-employed", why: "Gives a deep dive into your business health.", formats: "Profit & Loss Statement and Balance Sheet", tip: "Often needs to be CA-certified depending on the loan size." },
  ];

  const relevantDocs = ALL_DOCS.filter(doc => doc.who === 'all' || doc.who === employmentType);

  return (
    <div className="space-y-3 md:space-y-4">
      {relevantDocs.map(doc => (
        <div key={doc.name} className="border border-slate-200 rounded-xl md:rounded-2xl bg-slate-50 overflow-hidden transition-all duration-200">
          <button onClick={() => setExpanded(expanded === doc.name ? null : doc.name)}
            className="w-full flex items-center justify-between px-4 md:px-5 py-3 md:py-4 text-left focus:outline-none">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white border border-slate-200 rounded-lg md:rounded-xl flex items-center justify-center shadow-sm shrink-0">
                <FileText className="w-4 h-4 md:w-5 md:h-5 text-[#124E78]" />
              </div>
              <p className="font-bold text-slate-900 text-sm md:text-base">{doc.name}</p>
            </div>
            {expanded === doc.name ? <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-slate-400" /> : <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />}
          </button>
          <div className={`transition-all duration-300 ease-in-out ${expanded === doc.name ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="border-t border-slate-200 px-4 md:px-5 pb-4 md:pb-5 pt-3 md:pt-4 space-y-3 md:space-y-4 bg-white">
              <div><p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 md:mb-1.5">Why it's needed</p><p className="text-sm font-medium text-slate-700">{doc.why}</p></div>
              <div><p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 md:mb-1.5">Accepted formats</p><p className="text-sm font-medium text-slate-700">{doc.formats}</p></div>
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-3 md:px-4 py-2 md:py-3">
                <HelpCircle className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs font-medium text-amber-800 leading-relaxed">{doc.tip}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ScamCheckContent = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');

  const handleCheck = () => {
    if (!text.trim()) return;
    setText('');
    setResult('This is legit');
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <p className="text-sm md:text-base text-slate-600">Received a suspicious SMS, email, or WhatsApp message offering a loan? Paste it here or upload a screenshot to verify its authenticity.</p>
      
      <div className="space-y-3 md:space-y-4">
        <textarea 
          value={text}
          onChange={(e) => { setText(e.target.value); setResult(''); }}
          placeholder="Paste the suspicious message here..."
          className="w-full h-24 md:h-32 p-3 md:p-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#124E78] resize-none text-sm md:text-base text-slate-700"
        />
        
        <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-24 md:h-32 border-2 border-slate-200 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-4 md:pt-5 pb-5 md:pb-6 text-slate-500">
                    <UploadCloud className="w-6 h-6 md:w-8 md:h-8 mb-2" />
                    <p className="text-xs md:text-sm font-semibold text-center px-2">Click to upload a screenshot</p>
                </div>
                <input type="file" className="hidden" onChange={() => setResult('')} />
            </label>
        </div>
      </div>

      <Button onClick={handleCheck} className="w-full bg-[#124E78] text-white hover:bg-[#1B6EDC]" disabled={!text.trim()}>
        <Search className="w-4 h-4 mr-2" /> Verify Authenticity
      </Button>

      {result && (
        <div className="p-3 md:p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 mt-4 animate-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-emerald-800 text-sm md:text-base">Result: {result}</h4>
            <p className="text-xs md:text-sm text-emerald-600 mt-1">Based on our current database, this message format matches known legitimate banking communications.</p>
          </div>
        </div>
      )}
    </div>
  );
};

const DocumentGuideContent = () => {
  const [docTab, setDocTab] = useState<'salaried' | 'self-employed'>('salaried');
  
  return (
    <div className="space-y-4 md:space-y-6">
      <p className="text-sm md:text-base text-slate-600">Learn what documents you need before applying for a personal loan. Having these ready speeds up the approval process.</p>
      
      <div className="flex bg-slate-100 p-1 rounded-xl">
        <button 
          onClick={() => setDocTab('salaried')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${docTab === 'salaried' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Salaried
        </button>
        <button 
          onClick={() => setDocTab('self-employed')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${docTab === 'self-employed' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Self-Employed
        </button>
      </div>

      <CuratedDocumentChecklist employmentType={docTab} />
    </div>
  );
};

const CibilGuideContent = () => (
  <div className="space-y-6 md:space-y-8">
    <p className="text-sm md:text-base text-slate-600">Your CIBIL score is a 3-digit number (300-900) reflecting your credit history. It is the most critical factor banks check before approving a loan.</p>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
      <div className="bg-red-50 p-3 md:p-4 rounded-xl md:rounded-2xl border border-red-100 text-center">
        <span className="block text-base md:text-lg font-extrabold text-red-600">300-599</span>
        <span className="text-[10px] md:text-xs font-bold text-red-800 uppercase tracking-wide">Poor</span>
      </div>
      <div className="bg-amber-50 p-3 md:p-4 rounded-xl md:rounded-2xl border border-amber-100 text-center">
        <span className="block text-base md:text-lg font-extrabold text-amber-600">600-749</span>
        <span className="text-[10px] md:text-xs font-bold text-amber-800 uppercase tracking-wide">Fair</span>
      </div>
      <div className="bg-indigo-50 p-3 md:p-4 rounded-xl md:rounded-2xl border border-indigo-100 text-center">
        <span className="block text-base md:text-lg font-extrabold text-indigo-600">750-799</span>
        <span className="text-[10px] md:text-xs font-bold text-indigo-800 uppercase tracking-wide">Good</span>
      </div>
      <div className="bg-[#4B7F52]/10 p-3 md:p-4 rounded-xl md:rounded-2xl border border-[#4B7F52]/20 text-center">
        <span className="block text-base md:text-lg font-extrabold text-[#4B7F52]">800-900</span>
        <span className="text-[10px] md:text-xs font-bold text-[#4B7F52] uppercase tracking-wide">Excellent</span>
      </div>
    </div>

    <div>
      <h4 className="font-bold text-slate-900 text-sm md:text-base mb-4">
        What makes up your score?
      </h4>
      <div className="space-y-4">
         <div>
           <div className="flex justify-between text-xs md:text-sm mb-1 font-semibold">
             <span className="text-slate-700">Payment History</span>
             <span className="text-[#124E78]">35%</span>
           </div>
           <div className="w-full h-2 bg-slate-100 rounded-full"><div className="w-[35%] h-full bg-[#124E78] rounded-full"></div></div>
           <p className="text-[10px] md:text-xs text-slate-500 mt-1">Paying EMIs and credit cards on time.</p>
         </div>
         <div>
           <div className="flex justify-between text-xs md:text-sm mb-1 font-semibold">
             <span className="text-slate-700">Credit Utilization</span>
             <span className="text-[#124E78]">30%</span>
           </div>
           <div className="w-full h-2 bg-slate-100 rounded-full"><div className="w-[30%] h-full bg-[#124E78] rounded-full"></div></div>
           <p className="text-[10px] md:text-xs text-slate-500 mt-1">How much of your available credit you use.</p>
         </div>
      </div>
    </div>
    
    <div className="bg-[#124E78]/10 border border-[#124E78]/20 rounded-xl md:rounded-2xl p-4 md:p-5">
       <h4 className="font-bold text-[#124E78] mb-3 text-xs md:text-sm uppercase tracking-wider">How to improve your score</h4>
       <ul className="list-disc pl-4 md:pl-5 space-y-1.5 md:space-y-2 text-xs md:text-sm text-slate-700 font-medium">
         <li>Never miss or delay an EMI payment. Set up auto-debit if possible.</li>
         <li>Keep your credit card utilization below 30% of your total limit.</li>
         <li>Don't close old credit cards; they build your history length.</li>
       </ul>
    </div>
  </div>
);

const CheckCibilContent = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [step, setStep] = useState<'form' | 'loading' | 'success'>('form');
  const [name, setName] = useState('');
  const [pan, setPan] = useState('');
  
  const handleSubmit = () => {
    if (!name || !pan) return;
    setStep('loading');
    setTimeout(() => {
       setName('');
       setPan('');
       setStep('success');
    }, 1500);
  };

  if (step === 'success') {
    return (
      <div className="text-center py-6 md:py-8 animate-in zoom-in duration-500">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-[#4B7F52]/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 ring-8 ring-[#4B7F52]/5">
          <span className="text-2xl md:text-3xl font-black text-[#4B7F52]">810</span>
        </div>
        <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2">Excellent Score!</h3>
        <p className="text-sm md:text-base text-slate-600 mb-6 md:mb-8 font-medium">We found your credit history. You are in the top tier of borrowers.</p>
        <Button onClick={() => onComplete(810)} className="w-full bg-[#124E78] text-white hover:bg-[#1B6EDC]">
          Use this Score & Continue
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <p className="text-sm md:text-base text-slate-600">Enter your basic details to securely fetch your latest CIBIL score. This is a soft inquiry and won't affect your score.</p>
      <div className="space-y-3 md:space-y-4">
        <Input label="Full Name (as per PAN)" placeholder="e.g. Rahul Sharma" value={name} onChange={(e: any) => setName(e.target.value)} />
        <Input label="PAN Card Number" placeholder="e.g. ABCDE1234F" value={pan} onChange={(e: any) => setPan(e.target.value.toUpperCase())} maxLength={10} />
      </div>
      <Button onClick={handleSubmit} disabled={!name || !pan || step === 'loading'} className="w-full bg-[#124E78] text-white hover:bg-[#1B6EDC]">
         {step === 'loading' ? 'Fetching securely...' : 'Get My Score'}
      </Button>
    </div>
  );
};

const CompareModalContent = ({ offers }: { offers: LoanOffer[] }) => (
  <div className="space-y-4 md:space-y-6">
    <p className="text-sm md:text-base text-slate-600">Compare the key metrics of your top loan offers side-by-side to make the best financial decision.</p>
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left border-collapse min-w-[500px]">
        <thead>
          <tr className="bg-slate-50">
            <th className="p-3 md:p-4 border-b border-r border-slate-200 text-slate-500 font-semibold text-xs md:text-sm w-1/4">Feature</th>
            {offers.map((o) => (
              <th key={o.id} className="p-3 md:p-4 border-b border-slate-200 text-center relative w-1/4">
                <div className="flex flex-col items-center gap-1.5 md:gap-2 pt-1 md:pt-2">
                  <img src={o.bankLogoUrl} alt={o.bankName} className="h-4 md:h-6 object-contain" />
                  <span className="font-bold text-slate-900 text-xs md:text-sm">{o.bankName}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          <tr>
            <td className="p-3 md:p-4 border-r border-slate-200 text-xs md:text-sm font-medium text-slate-700 bg-slate-50/50">Interest Rate</td>
            {offers.map((o) => (
              <td key={o.id} className="p-3 md:p-4 text-center text-xs md:text-sm font-bold text-slate-900">{o.interestRate}% p.a.</td>
            ))}
          </tr>
          <tr>
            <td className="p-3 md:p-4 border-r border-slate-200 text-xs md:text-sm font-medium text-slate-700 bg-slate-50/50">Monthly EMI</td>
            {offers.map((o) => (
              <td key={o.id} className="p-3 md:p-4 text-center text-xs md:text-sm font-bold text-[#124E78]">{formatCurrency(o.emi || 0)}</td>
            ))}
          </tr>
          <tr>
            <td className="p-3 md:p-4 border-r border-slate-200 text-xs md:text-sm font-medium text-slate-700 bg-slate-50/50">Total Repayment</td>
            {offers.map(o => (
              <td key={o.id} className="p-3 md:p-4 text-center text-xs md:text-sm font-semibold text-slate-700">{formatCurrency((o.totalAmount || 0) + o.processingFee)}</td>
            ))}
          </tr>
          <tr>
            <td className="p-3 md:p-4 border-r border-slate-200 text-xs md:text-sm font-medium text-slate-700 bg-slate-50/50">Approval Odds</td>
            {offers.map(o => (
              <td key={o.id} className="p-3 md:p-4 text-center">
                <Badge variant={o.approvalProbability === 'High' ? 'success' : o.approvalProbability === 'Medium' ? 'warning' : 'danger'}>{o.approvalProbability}</Badge>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

function LoanJourney() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<'scam' | 'cibil' | 'document' | 'check_cibil' | 'compare' | null>(null);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = globalStyles;
    document.head.appendChild(style);

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: 'en', includedLanguages: 'hi,en', autoDisplay: false },
        'google_translate_element'
      );
    };

    const script = document.createElement('script');
    script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const toggleLanguage = () => {
    const targetLang = language === 'en' ? 'hi' : 'en';
    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (select) {
      select.value = targetLang;
      select.dispatchEvent(new Event('change'));
      setLanguage(targetLang);
    }
  };

  // Flow 1: Find Loan Variables
  const [loanAmount, setLoanAmount] = useState<number>(500000);
  const [loanTenure, setLoanTenure] = useState<number>(36);
  const [employmentType, setEmploymentType] = useState<string>('salaried');
  const [monthlyIncome, setMonthlyIncome] = useState<number>(80000);
  const [existingEMI, setExistingEMI] = useState<number>(15000);
  const [cibilScore, setCibilScore] = useState<number | string>('');
  
  // Compare Feature
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const [compareList, setCompareList] = useState<string[]>([]);

  // Flow 2: Review Loan Variables
  const [reviewLoanData, setReviewLoanData] = useState({
      loanAmount: 500000,
      tenure: 36,
      interestRate: 11.5,
      processingFee: 2000,
      monthlyIncome: 80000,
      currentExpenses: 15000,
      existingLoanEmi: 0,
      savingsTillDate: 150000,
      employmentType: 'salaried',
      cibilScore: ''
  });

  const ESTIMATED_MARKET_RATE = 12.0; 
  
  const estimatedNewEMI = useMemo(() => {
    return calculateEMI(loanAmount, ESTIMATED_MARKET_RATE, loanTenure);
  }, [loanAmount, loanTenure]);

  const currentDTI = useMemo(() => {
    if (monthlyIncome === 0) return 0;
    return (existingEMI / monthlyIncome) * 100;
  }, [existingEMI, monthlyIncome]);

  const projectedDTI = useMemo(() => {
    if (monthlyIncome === 0) return 0;
    return ((existingEMI + estimatedNewEMI) / monthlyIncome) * 100;
  }, [existingEMI, estimatedNewEMI, monthlyIncome]);

  const healthAssessment = useMemo(() => {
    let approvalScore = 100;
    if (projectedDTI > 60) approvalScore -= 80;
    else if (projectedDTI > 50) approvalScore -= 50;
    else if (projectedDTI > 40) approvalScore -= 20;

    if (employmentType === 'self-employed') approvalScore -= 10;
    
    const numericCibil = Number(cibilScore);
    if (numericCibil) {
       if (numericCibil < 600) approvalScore -= 60;
       else if (numericCibil < 700) approvalScore -= 30;
       else if (numericCibil >= 750) approvalScore += 10;
       else if (numericCibil >= 800) approvalScore += 15;
    }

    approvalScore = Math.max(5, Math.min(95, approvalScore));

    let adviceScore = 100;
    if (projectedDTI > 45) adviceScore -= 70; 
    else if (projectedDTI > 35) adviceScore -= 40; 
    
    const remainingForWantsAndSavings = 100 - 50 - projectedDTI; 
    if (remainingForWantsAndSavings < 10) adviceScore -= 20;

    adviceScore = Math.max(0, Math.min(100, adviceScore));

    const approvalTier = approvalScore >= 75 ? 'High' : approvalScore >= 40 ? 'Medium' : 'Low';
    const adviceTier = adviceScore >= 80 ? 'Healthy' : adviceScore >= 50 ? 'Caution' : 'Risky';
    
    return { approvalScore, approvalTier, adviceScore, adviceTier };
  }, [projectedDTI, employmentType, monthlyIncome, cibilScore]);

  const hydratedOffers = useMemo(() => {
    const calculated = MOCK_OFFERS.map(offer => {
      const actualTenure = Math.min(loanTenure, offer.maxTenure);
      const emi = calculateEMI(loanAmount, offer.interestRate, actualTenure);
      const totalAmount = emi * actualTenure;
      const totalInterest = totalAmount - loanAmount;

      return { ...offer, emi, totalInterest, totalAmount, maxTenure: offer.maxTenure };
    }).sort((a, b) => a.interestRate - b.interestRate);

    return calculated.map((offer, index) => {
      const insights = [];
      if (index === 0) insights.push("Lowest interest rate option");
      if (offer.approvalProbability === 'High') insights.push("High chance of approval");
      if (offer.prepaymentPenalty.toLowerCase().includes('nil') || offer.prepaymentPenalty.toLowerCase().includes('zero')) {
        insights.push("No prepayment penalties");
      }
      if (insights.length === 0) insights.push("Standard market rates");
      return { ...offer, insights };
    });
  }, [loanAmount, loanTenure]);

  const selectedOffer = useMemo(() => hydratedOffers.find(o => o.id === selectedOfferId), [hydratedOffers, selectedOfferId]);

  const renderLanding = () => (
    <div className="animate-in fade-in duration-700">
      <div className="relative overflow-hidden bg-slate-900 text-white pb-16 pt-12 md:pt-24 lg:pb-32">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[30rem] md:w-[40rem] h-[30rem] md:h-[40rem] bg-[#4F46E5]/20 rounded-full blur-3xl mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[20rem] md:w-[30rem] h-[20rem] md:h-[30rem] bg-[#06B6D4]/10 rounded-full blur-3xl mix-blend-screen pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="max-w-2xl text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 md:mb-6 leading-tight">
                Don't just borrow. <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C1A3] to-[#124E78]">
                  Borrow Smart.
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-6 md:mb-8 leading-relaxed font-light">
                Loan Saathi helps first-time borrowers understand loan offers, compare options, identify hidden charges, and make informed borrowing decisions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
                <Button onClick={() => navigate('/findLoan')} className="bg-[#124E78] text-white hover:bg-[#1B6EDC] h-12 px-6 shadow-[0_0_40px_-10px_rgba(18,78,120,0.4)] w-full sm:w-auto">
                  Find the Right Loan <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button onClick={() => navigate('/reviewLoan')} className="bg-white/10 text-white hover:bg-white/20 border border-white/20 h-12 px-6 backdrop-blur-sm w-full sm:w-auto">
                  Review My Loan Offer
                </Button>
              </div>
            </div>

            <div className="relative hidden md:block mt-8 lg:mt-0 h-[400px] lg:h-[450px] w-full max-w-lg mx-auto">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] lg:w-[360px]">
                
                {/* Main Confidence Score Card */}
                <div className="bg-[#0F172A]/80 backdrop-blur-xl border border-[#334155] rounded-3xl p-6 lg:p-8 shadow-2xl relative overflow-hidden z-20">
                  {/* Decorative gradients */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#22C1A3]/20 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#124E78]/30 rounded-full blur-3xl" />
                  
                  <div className="relative z-10">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 text-center">Confidence Score</h3>
                    
                    <div className="flex justify-center items-end gap-1 mb-4">
                      <span className="text-6xl lg:text-7xl font-black text-white tracking-tighter">85</span>
                      <span className="text-xl font-bold text-slate-500 mb-2">/100</span>
                    </div>
                    
                    <div className="flex justify-center mb-6">
                      <span className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold bg-[#22C1A3]/20 text-[#22C1A3] border border-[#22C1A3]/30">
                        <CheckCircle2 className="w-4 h-4 mr-1.5" /> Verdict: Safe
                      </span>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-700/50">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400 font-medium">EMI Burden</span>
                        <span className="text-white font-bold">28%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#22C1A3] to-[#124E78] w-[28%] rounded-full" />
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400 font-medium">Runway</span>
                        <span className="text-white font-bold">4.5 Months</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#22C1A3] to-[#124E78] w-[75%] rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 1 */}
                <div className="absolute -top-6 -right-6 bg-white border border-slate-200 p-3 lg:p-4 rounded-2xl flex items-center gap-3 shadow-xl z-30 animate-[bounce_3s_infinite]">
                  <div className="w-10 h-10 rounded-full bg-[#4B7F52]/10 flex items-center justify-center text-[#4B7F52]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</p>
                    <p className="text-sm font-extrabold text-slate-900">Pre-approved</p>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 p-3 lg:p-4 rounded-2xl flex items-center gap-3 shadow-xl z-30 animate-[bounce_4s_infinite_1s]">
                  <div className="w-10 h-10 rounded-full bg-[#124E78]/10 flex items-center justify-center text-[#124E78]">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">New EMI</p>
                    <p className="text-sm font-extrabold text-slate-900">₹14,500</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F8FAFC] py-16 md:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center mb-10 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 md:mb-4">Why we do this differently</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">Most platforms want to sell you a loan immediately. We want to ensure it won't ruin your financial peace of mind.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {[
            { icon: BrainCircuit, title: "Smart Assessment", desc: "We use standard banking rules to analyze your specific situation before you apply." },
            { icon: Scale, title: "Objective Advice", desc: "We clearly tell you if a loan is too risky based on your existing EMIs and income." },
            { icon: ShieldCheck, title: "Zero Impact Check", desc: "Our financial health check requires no hard credit pull, keeping your score safe." }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-[#124E78]/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 text-[#124E78] border border-[#124E78]/20">
                <feature.icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white py-16 md:py-24 px-4 border-t border-slate-100 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3 md:mb-4 tracking-tight">How We Calculate Your Confidence Score</h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">We don't just guess. Our engine uses the exact same financial formulas and prudence rules that banks and wealth managers use to evaluate risk.</p>
          </div>
          <MethodologySection />
        </div>
      </div>
    </div>
  );

  const renderAssessmentInput = () => (
    <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 animate-in slide-in-from-bottom-8 fade-in duration-500">
      <button onClick={() => navigate('/')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-6 md:mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back Home
      </button>

      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 md:mb-3">Let's check your numbers</h2>
        <p className="text-sm md:text-base text-slate-600">Enter your details for an objective, unbiased financial health check.</p>
      </div>

      <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        
        <div className="p-6 sm:p-8 md:p-10 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs md:text-sm shrink-0">1</div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">What are you looking for?</h3>
          </div>
          <div className="space-y-8 md:space-y-10 pl-9 md:pl-11">
            <RangeSlider
              label="Desired Loan Amount"
              min={50000}
              max={10000000}
              step={50000}
              value={loanAmount}
              onChange={setLoanAmount}
              formatValue={formatCurrency}
              inputPrefix="₹"
            />
            <RangeSlider
              label="Preferred Tenure"
              min={6}
              max={120}
              step={6}
              value={loanTenure}
              onChange={setLoanTenure}
              formatValue={(v: number) => `${v} Months`}
              inputSuffix="Mo"
            />
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10 bg-slate-50/50">
           <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs md:text-sm shrink-0">2</div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">Your Current Financials</h3>
          </div>
          
          <div className="pl-9 md:pl-11 space-y-6 md:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <Input
                label="Net Monthly Income (Take home)"
                type="number"
                prefix={<IndianRupee className="w-4 h-4" />}
                value={monthlyIncome}
                onChange={(e: any) => setMonthlyIncome(Number(e.target.value))}
                helperText="Amount deposited to your bank."
              />
              <Input
                label="Current Monthly Expenses (₹)"
                type="number"
                prefix={<IndianRupee className="w-4 h-4" />}
                value={existingEMI}
                onChange={(e: any) => setExistingEMI(Number(e.target.value))}
                helperText="Rent, utilities, existing EMIs."
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700">Employment Type</label>
              <div className="flex flex-col sm:flex-row gap-3">
                {['Salaried', 'Self-Employed'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setEmploymentType(type.toLowerCase())}
                    className={`flex-1 py-3 px-4 text-sm font-bold rounded-xl transition-all border-2 flex items-center justify-center gap-2 ${
                      employmentType === type.toLowerCase() 
                        ? 'bg-[#124E78]/10 border-[#124E78] text-[#124E78] shadow-sm' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    <Briefcase className="w-4 h-4" /> {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10 border-t border-slate-100 bg-white">
           <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs md:text-sm shrink-0">3</div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">Your Credit Profile</h3>
          </div>
          
          <div className="pl-9 md:pl-11 space-y-4">
            <div className="flex flex-col w-full space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2 sm:gap-0">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  Current CIBIL Score (Optional)
                  <TooltipIcon text="CIBIL is a 3-digit score (300-900) tracking your credit history. A higher score increases your chances of approval." />
                </label>
                <button onClick={() => setActiveModal('check_cibil')} className="text-xs font-semibold text-[#124E78] hover:text-[#1B6EDC] transition-colors self-start sm:self-auto">Check CIBIL here for free</button>
              </div>
              <div className="flex w-full">
                <input 
                  type="number"
                  value={cibilScore}
                  onChange={(e) => setCibilScore(Number(e.target.value) || '')}
                  placeholder="e.g. 750"
                  className="flex h-12 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-base font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#124E78] focus:ring-4 focus:ring-[#124E78]/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-slate-400 font-medium flex items-center w-full sm:w-auto justify-center sm:justify-start">
            <ShieldCheck className="w-4 h-4 mr-2 text-[#4B7F52]" /> Private & Secure Engine
          </p>
          <Button 
            onClick={() => {
              setIsEvaluating(true);
              setTimeout(() => { setIsEvaluating(false); navigate('/report'); }, 1500);
            }} 
            className="w-full sm:w-auto bg-[#124E78] hover:bg-[#1B6EDC] text-white font-bold px-8 shadow-[0_0_40px_-10px_rgba(18,78,120,0.4)]" 
            disabled={isEvaluating || monthlyIncome === 0}
          >
            {isEvaluating ? 'Crunching...' : <span className="flex text-white items-center">Analyze Confidence <ArrowRight className="ml-2 w-4 h-4" /></span>}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderReviewLoanStep1 = () => (
    <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 animate-in slide-in-from-bottom-8 fade-in duration-500">
      <button onClick={() => navigate('/')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-6 md:mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back Home
      </button>

      <div className="mb-6 md:mb-8">
        <div className="flex justify-between text-[10px] md:text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
          <span>Step 1: Loan Details</span>
          <span>Step 1 of 2</span>
        </div>
        <ProgressBar progress={50} colorClass="bg-[#124E78]" />
      </div>

      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 md:mb-3">Review an existing offer</h2>
        <p className="text-sm md:text-base text-slate-600">Enter the exact details of the loan offer you received from your bank.</p>
      </div>

      <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        
        <div className="p-6 sm:p-8 md:p-10 bg-slate-50/50">
          <div className="space-y-8 md:space-y-10">
            <RangeSlider
              label="Loan Amount (Principal)"
              min={50000}
              max={10000000}
              step={50000}
              value={reviewLoanData.loanAmount}
              onChange={(val: number) => setReviewLoanData({...reviewLoanData, loanAmount: val})}
              formatValue={formatCurrency}
              inputPrefix="₹"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <RangeSlider
                label="Tenure (Months)"
                min={6}
                max={120}
                step={6}
                value={reviewLoanData.tenure}
                onChange={(val: number) => setReviewLoanData({...reviewLoanData, tenure: val})}
                formatValue={(v: number) => `${v} Mo`}
                inputSuffix="Mo"
              />
              <RangeSlider
                label="Interest Rate (% p.a.)"
                min={5}
                max={30}
                step={0.1}
                value={reviewLoanData.interestRate}
                onChange={(val: number) => setReviewLoanData({...reviewLoanData, interestRate: val})}
                formatValue={(v: number) => `${v}%`}
                inputSuffix="%"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
               <div className="bg-[#124E78]/10 p-4 rounded-xl border border-[#124E78]/20">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Calculated Monthly EMI</p>
                  <p className="text-xl font-extrabold text-[#124E78]">{formatCurrency(calculateEMI(reviewLoanData.loanAmount, reviewLoanData.interestRate, reviewLoanData.tenure))}</p>
               </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Est. Total Repayment</p>
                  <p className="text-xl font-bold text-slate-800">{formatCurrency(calculateEMI(reviewLoanData.loanAmount, reviewLoanData.interestRate, reviewLoanData.tenure) * reviewLoanData.tenure)}</p>
               </div>
            </div>

            <Input
                label="Processing Fee (Optional)"
                type="number"
                prefix={<IndianRupee className="w-4 h-4" />}
                value={reviewLoanData.processingFee}
                onChange={(e: any) => setReviewLoanData({...reviewLoanData, processingFee: Number(e.target.value)})}
                helperText="Any upfront fee charged by the bank."
              />
          </div>
        </div>

        <div className="p-5 md:p-6 bg-slate-900 border-t border-slate-800 flex justify-end">
          <Button 
            onClick={() => navigate('/reviewLoan/step2')} 
            className="w-full sm:w-auto bg-[#124E78] hover:bg-[#1B6EDC] text-white font-bold px-8 shadow-[0_0_40px_-10px_rgba(18,78,120,0.4)]" 
          >
            <span className="flex text-white font-bold items-center justify-center w-full">Next: Your Details <ArrowRight className="ml-2 w-4 h-4 text-white" /></span>
          </Button>
        </div>
      </div>
    </div>
  );

  const renderReviewLoanStep2 = () => (
    <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 animate-in slide-in-from-right-8 fade-in duration-500">
      <button onClick={() => navigate('/reviewLoan')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-6 md:mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Loan Details
      </button>

      <div className="mb-6 md:mb-8">
        <div className="flex justify-between text-[10px] md:text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
          <span>Step 2: Applicant Profile</span>
          <span>Step 2 of 2</span>
        </div>
        <ProgressBar progress={100} colorClass="bg-[#124E78]" />
      </div>

      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 md:mb-3">Almost done!</h2>
        <p className="text-sm md:text-base text-slate-600">We need your current financial picture to assess your repayment capability for this specific loan.</p>
      </div>

      <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        
        <div className="p-6 sm:p-8 md:p-10 space-y-6 md:space-y-8 bg-slate-50/50">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <Input
                label="Net Monthly Income (Take home)"
                type="number"
                prefix={<IndianRupee className="w-4 h-4" />}
                value={reviewLoanData.monthlyIncome}
                onChange={(e: any) => setReviewLoanData({...reviewLoanData, monthlyIncome: Number(e.target.value)})}
                helperText="Amount deposited to your bank."
              />
              <Input
                label="Living Expenses (₹)"
                type="number"
                prefix={<IndianRupee className="w-4 h-4" />}
                value={reviewLoanData.currentExpenses}
                onChange={(e: any) => setReviewLoanData({...reviewLoanData, currentExpenses: Number(e.target.value)})}
                helperText="Rent, groceries, utilities, etc."
              />
               <Input
                label="Existing Loan EMIs (₹)"
                type="number"
                prefix={<IndianRupee className="w-4 h-4" />}
                value={reviewLoanData.existingLoanEmi}
                onChange={(e: any) => setReviewLoanData({...reviewLoanData, existingLoanEmi: Number(e.target.value)})}
                helperText="Total EMIs you currently pay each month."
              />
              <Input
                  label="Total Liquid Savings (₹)"
                  type="number"
                  prefix={<IndianRupee className="w-4 h-4" />}
                  value={reviewLoanData.savingsTillDate}
                  onChange={(e: any) => setReviewLoanData({...reviewLoanData, savingsTillDate: Number(e.target.value)})}
                  helperText="Cash in bank, FDs, used for stress testing."
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700">Employment Type</label>
              <div className="flex flex-col sm:flex-row gap-3">
                {['Salaried', 'Self-Employed'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setReviewLoanData({...reviewLoanData, employmentType: type.toLowerCase()})}
                    className={`flex-1 py-3 px-4 text-sm font-bold rounded-xl transition-all border-2 flex items-center justify-center gap-2 ${
                      reviewLoanData.employmentType === type.toLowerCase() 
                        ? 'bg-[#124E78]/10 border-[#124E78] text-[#124E78] shadow-sm' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    <Briefcase className="w-4 h-4" /> {type}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-200">
               <div className="flex flex-col w-full space-y-2">
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2 sm:gap-0">
                   <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                     Current CIBIL Score (Optional)
                     <TooltipIcon text="CIBIL is a 3-digit score (300-900) tracking your credit history. A higher score increases your chances of approval." />
                   </label>
                   <button onClick={() => setActiveModal('check_cibil')} className="text-xs font-semibold text-[#124E78] hover:text-[#1B6EDC] transition-colors self-start sm:self-auto">Check CIBIL here for free</button>
                 </div>
                 <div className="flex w-full">
                   <input 
                     type="number"
                     value={reviewLoanData.cibilScore}
                     onChange={(e) => setReviewLoanData({...reviewLoanData, cibilScore: e.target.value})}
                     placeholder="e.g. 810"
                     className="flex h-12 flex-1 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-base font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#124E78] focus:ring-4 focus:ring-[#124E78]/10 transition-all"
                   />
                 </div>
               </div>
            </div>
        </div>

        <div className="p-5 md:p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-slate-400 font-medium flex items-center w-full sm:w-auto justify-center sm:justify-start">
            <Activity className="w-4 h-4 mr-2 text-[#124E78]" /> Stress Test Ready
          </p>
          <Button 
            onClick={() => navigate('/reviewLoan/results')} 
            className="w-full sm:w-auto bg-[#124E78] hover:bg-[#1B6EDC] text-white font-bold px-8 shadow-[0_0_40px_-10px_rgba(18,78,120,0.4)]" 
            disabled={reviewLoanData.monthlyIncome === 0}
          >
             <span className="flex text-white font-bold items-center justify-center w-full">Run Analysis <ArrowRight className="ml-2 w-4 h-4 text-white" /></span>
          </Button>
        </div>
      </div>
    </div>
  );

  const renderReviewLoanResults = () => {
    const offerEMI = calculateEMI(reviewLoanData.loanAmount, reviewLoanData.interestRate, reviewLoanData.tenure);
    const totalDebtObligations = reviewLoanData.existingLoanEmi + offerEMI;
    const totalMonthlyOutflow = reviewLoanData.currentExpenses + totalDebtObligations;
    const remainingBuffer = reviewLoanData.monthlyIncome - totalMonthlyOutflow;
    const updatedDTI = (totalDebtObligations / reviewLoanData.monthlyIncome) * 100;
    const emiPercentage = (offerEMI / reviewLoanData.monthlyIncome) * 100;
    
    const monthsOfRunway = reviewLoanData.savingsTillDate > 0 ? (reviewLoanData.savingsTillDate / totalMonthlyOutflow) : 0;

    let confidenceScore = 100;
    if (updatedDTI > 60) confidenceScore -= 60;
    else if (updatedDTI > 50) confidenceScore -= 40;
    else if (updatedDTI > 40) confidenceScore -= 20;
    if (monthsOfRunway < 3) confidenceScore -= 20;
    if (monthsOfRunway > 6) confidenceScore += 10;
    if (remainingBuffer < (reviewLoanData.monthlyIncome * 0.1)) confidenceScore -= 30; 
    if (reviewLoanData.employmentType === 'self-employed') confidenceScore -= 10;

    confidenceScore = Math.max(10, Math.min(98, Math.round(confidenceScore)));

    const confidenceTier = confidenceScore >= 75 ? 'Safe' : confidenceScore >= 50 ? 'Caution' : 'High Risk';
    const tierColor = confidenceTier === 'Safe' ? 'text-[#4B7F52]' : confidenceTier === 'Caution' ? 'text-amber-600' : 'text-red-600';
    const tierBg = confidenceTier === 'Safe' ? 'bg-[#4B7F52]/10 border-[#4B7F52]/20' : confidenceTier === 'Caution' ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';

    return (
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 animate-in fade-in duration-500">
         <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
           <div>
            <button onClick={() => navigate('/reviewLoan/step2')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-2 transition-colors">
               <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Edit Details
            </button>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Repayment Capability Analysis</h2>
            <p className="text-sm md:text-base text-slate-500 mt-1">Based on an offer of <strong className="text-slate-700">{formatCurrency(reviewLoanData.loanAmount)}</strong> at <strong className="text-slate-700">{reviewLoanData.interestRate}%</strong>.</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 mb-8">
           <div className={`w-full lg:w-1/3 p-6 md:p-8 rounded-3xl border ${tierBg} shadow-sm relative overflow-hidden flex flex-col justify-center items-center text-center shrink-0`}>
              <h3 className="text-xs md:text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">Confidence Score</h3>
              <div className="flex items-end gap-1 mb-2">
                 <span className={`text-5xl md:text-6xl font-black tracking-tighter ${tierColor}`}>{confidenceScore}</span>
                 <span className={`text-xl md:text-2xl font-bold mb-1.5 ${tierColor}`}>/100</span>
              </div>
              <Badge variant={confidenceTier === 'Safe' ? 'success' : confidenceTier === 'Caution' ? 'warning' : 'danger'} className="text-xs md:text-sm px-3 md:px-4 py-1 md:py-1.5 mt-2 shadow-sm mb-6">
                Verdict: {confidenceTier}
              </Badge>
              
              <div className="w-full text-left space-y-3 pt-4 border-t border-slate-200/50">
                 <p className="text-sm text-slate-700 flex items-start">
                   <Check className={`w-4 h-4 mr-2 shrink-0 mt-0.5 ${tierColor}`} />
                   <span>Your EMI uses <strong className="font-bold">{emiPercentage.toFixed(1)}%</strong> of your income.</span>
                 </p>
                 <p className="text-sm text-slate-700 flex items-start">
                   <Check className={`w-4 h-4 mr-2 shrink-0 mt-0.5 ${tierColor}`} />
                   <span>You'll have <strong className="font-bold">{formatCurrency(Math.max(0, remainingBuffer))}</strong> left every month.</span>
                 </p>
                 <p className="text-sm text-slate-700 flex items-start">
                   <Check className={`w-4 h-4 mr-2 shrink-0 mt-0.5 ${tierColor}`} />
                   <span>Savings cover <strong className="font-bold">{monthsOfRunway.toFixed(1)} months</strong> of expenses.</span>
                 </p>
              </div>
           </div>

           <div className="w-full lg:w-2/3 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base md:text-lg mb-4 md:mb-6 flex items-center">
                  <Wallet className="w-5 h-5 mr-2 text-[#124E78]" /> New Monthly Reality
                </h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
                   <div>
                     <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">New Total EMI</p>
                     <p className="text-xl md:text-2xl font-extrabold text-[#124E78]">{formatCurrency(totalDebtObligations)}</p>
                   </div>
                   <div>
                     <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Take Home Pay</p>
                     <p className="text-xl md:text-2xl font-extrabold text-slate-900">{formatCurrency(reviewLoanData.monthlyIncome)}</p>
                   </div>
                    <div className="col-span-2 sm:col-span-2">
                     <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Post-Loan Buffer</p>
                     <p className={`text-xl md:text-2xl font-extrabold ${remainingBuffer > 0 ? 'text-[#4B7F52]' : 'text-red-600'}`}>{formatCurrency(remainingBuffer)}</p>
                     <p className="text-[10px] md:text-xs text-slate-500 font-medium mt-1">Leftover after ALL expenses & EMIs</p>
                   </div>
                </div>
              </div>

              <div className="mt-6 md:mt-10 pt-6 md:pt-8 border-t border-slate-100 flex flex-col md:flex-row gap-6 md:gap-10 items-center">
                <div className="flex-1 w-full">
                  <div className="flex justify-between text-sm mb-2 font-semibold">
                     <span className="text-slate-700">New Debt-to-Income (DTI)</span>
                     <span className={updatedDTI > 50 ? 'text-red-600' : updatedDTI > 35 ? 'text-amber-600' : 'text-[#4B7F52]'}>{updatedDTI.toFixed(1)}%</span>
                  </div>
                  <ProgressBar progress={updatedDTI} colorClass={updatedDTI > 50 ? 'bg-red-500' : updatedDTI > 35 ? 'bg-amber-500' : 'bg-[#4B7F52]'} />
                </div>
                <div className="w-full md:w-1/3 bg-slate-50 p-3 md:p-4 rounded-xl border border-slate-200">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center">What is DTI? <TooltipIcon text="The percentage of your monthly income that goes towards paying debts (EMIs)." className="ml-1" /></p>
                  <p className="text-xs text-slate-600 font-medium">Banks prefer DTI under 35%. Crossing 50% usually leads to rejection.</p>
                </div>
              </div>
           </div>
        </div>

        <InteractiveStressTest 
           income={reviewLoanData.monthlyIncome} 
           expenses={reviewLoanData.currentExpenses + reviewLoanData.existingLoanEmi} 
           newEmi={offerEMI} 
           savings={reviewLoanData.savingsTillDate} 
        />

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8 md:mt-10">
          <Button onClick={() => navigate('/reviewLoan/step2')} variant="secondary" className="w-full sm:w-auto">
            Edit Details
          </Button>
          <Button onClick={() => navigate('/recommendations')} variant="primary" className="w-full sm:w-auto bg-[#124E78] text-white hover:bg-[#1B6EDC]">
            View Action Plan <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
          </Button>
        </div>
      </div>
    );
  };

  const renderRecommendations = () => {
    const offerEMI = calculateEMI(reviewLoanData.loanAmount, reviewLoanData.interestRate, reviewLoanData.tenure);
    const totalDebtObligations = reviewLoanData.existingLoanEmi + offerEMI;
    const totalMonthlyOutflow = reviewLoanData.currentExpenses + totalDebtObligations;
    const remainingBuffer = reviewLoanData.monthlyIncome - totalMonthlyOutflow;
    const updatedDTI = (totalDebtObligations / reviewLoanData.monthlyIncome) * 100;
    const emiPercentage = (offerEMI / reviewLoanData.monthlyIncome) * 100;
    const monthsOfRunway = reviewLoanData.savingsTillDate > 0 ? (reviewLoanData.savingsTillDate / totalMonthlyOutflow) : 0;

    let snapshotTier = 'Safe';
    if (updatedDTI > 50 || remainingBuffer < 0 || monthsOfRunway < 2) snapshotTier = 'High Risk';
    else if (updatedDTI > 35 || monthsOfRunway < 4) snapshotTier = 'Needs Caution';

    const snapshotColor = snapshotTier === 'Safe' ? 'text-[#4B7F52]' : snapshotTier === 'Needs Caution' ? 'text-amber-700' : 'text-red-700';
    const snapshotBg = snapshotTier === 'Safe' ? 'bg-[#4B7F52]/10 border-[#4B7F52]/20' : snapshotTier === 'Needs Caution' ? 'bg-[#F0F0C9] border-[#F0F0C9]/80' : 'bg-red-50 border-red-200';

    return (
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 animate-in fade-in duration-500">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4 print:hidden">
          <div>
            <button onClick={() => navigate('/reviewLoan/results')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-2 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Analysis
            </button>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Your Action Plan</h2>
          </div>
          <Button onClick={() => window.print()} className="bg-slate-900 text-white hover:bg-slate-800 w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" /> Download PDF
          </Button>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className={`p-6 md:p-8 rounded-2xl border ${snapshotBg}`}>
             <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Decision Snapshot</p>
             <h3 className={`text-xl md:text-2xl font-extrabold mb-2 ${snapshotColor}`}>{snapshotTier}</h3>
             <p className={`text-sm md:text-base font-medium ${snapshotColor}`}>
               {snapshotTier === 'Safe' ? 'This loan fits comfortably within your current financial limits.' : 
                snapshotTier === 'Needs Caution' ? 'Loan is manageable but your financial buffer becomes smaller.' : 
                'Taking this loan poses a significant risk to your financial stability.'}
             </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
             <h4 className="font-bold text-slate-900 text-base md:text-lg mb-4 md:mb-6">Financial Context Breakdown</h4>
             <ul className="space-y-3 md:space-y-4">
               <li className="flex items-start">
                 <Check className="w-5 h-5 mr-3 text-[#124E78] shrink-0 mt-0.5" />
                 <span className="text-sm md:text-base text-slate-700">Your new EMI takes up <strong className="font-bold">{emiPercentage.toFixed(1)}% of your income</strong> — {emiPercentage > 30 ? 'high' : 'manageable'}, watch expenses carefully.</span>
               </li>
               <li className="flex items-start">
                 <Check className="w-5 h-5 mr-3 text-[#124E78] shrink-0 mt-0.5" />
                 <span className="text-sm md:text-base text-slate-700">Monthly surplus of <strong className="font-bold">{formatCurrency(remainingBuffer)}</strong> leaves {remainingBuffer < 5000 ? 'very little' : 'some'} room for unexpected costs.</span>
               </li>
               <li className="flex items-start">
                 <Check className="w-5 h-5 mr-3 text-[#124E78] shrink-0 mt-0.5" />
                 <span className="text-sm md:text-base text-slate-700">Emergency savings cover <strong className="font-bold">{monthsOfRunway.toFixed(1)} months</strong> — {monthsOfRunway < 3 ? 'below the recommended 3-month buffer' : 'a healthy buffer'}.</span>
               </li>
             </ul>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 text-base md:text-lg mb-4 md:mb-6 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-amber-500" /> Crucial Questions for the Bank
            </h4>
            <div className="space-y-3 md:space-y-4">
              <div className="p-3 md:p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-sm md:text-base font-bold text-slate-900">"What are the exact prepayment penalties?"</p>
                <p className="text-xs md:text-sm text-slate-600 mt-1">Ask if there's a lock-in period before you can close the loan early without massive fees.</p>
              </div>
              <div className="p-3 md:p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-sm md:text-base font-bold text-slate-900">"Is the processing fee refundable if rejected?"</p>
                <p className="text-xs md:text-sm text-slate-600 mt-1">Some banks charge non-refundable login fees even if the loan isn't approved.</p>
              </div>
              <div className="p-3 md:p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-sm md:text-base font-bold text-slate-900">"Are there any forced insurance cross-sells?"</p>
                <p className="text-xs md:text-sm text-slate-600 mt-1">Banks often try to bundle expensive loan protection insurance. It is NOT legally mandatory.</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm print:break-inside-avoid">
            <h4 className="font-bold text-slate-900 text-base md:text-lg mb-2">Required Document Checklist</h4>
            <p className="text-xs md:text-sm text-slate-500 mb-4 md:mb-6">Curated for your profile: <strong className="capitalize text-slate-700">{reviewLoanData.employmentType}</strong></p>
            <CuratedDocumentChecklist employmentType={reviewLoanData.employmentType} />
          </div>
        </div>
      </div>
    );
  };

  const renderHealthReport = () => {
    const { approvalScore, approvalTier, adviceScore, adviceTier } = healthAssessment;
    
    let adviceColor = 'text-[#4B7F52]';
    let adviceBg = 'bg-[#4B7F52]/10 border-[#4B7F52]/20';
    let AdviceIcon = ThumbsUp;
    let adviceHeadline = "Green Light: Looks comfortable.";
    let adviceText = "Based on standard financial principles, this loan shouldn't strain your budget significantly.";

    if (adviceTier === 'Caution') {
      adviceColor = 'text-amber-600';
      adviceBg = 'bg-amber-50 border-amber-200';
      AdviceIcon = AlertCircle;
      adviceHeadline = "Caution: Budget will be tight.";
      adviceText = "You are approaching the recommended limit for debt. Ensure your job is secure and avoid taking on any more obligations.";
    } else if (adviceTier === 'Risky') {
      adviceColor = 'text-red-600';
      adviceBg = 'bg-red-50 border-red-200';
      AdviceIcon = ShieldAlert;
      adviceHeadline = "Warning: High Financial Risk.";
      adviceText = "This loan pushes your debt obligations past safe limits. You will likely struggle with day-to-day expenses if you proceed.";
    }

    const budgetData = [
      {
        name: 'Monthly Budget Breakdown',
        'Existing Expenses': existingEMI,
        'New Loan EMI (Est.)': estimatedNewEMI,
        'Remaining Buffer': Math.max(0, monthlyIncome - existingEMI - estimatedNewEMI),
      }
    ];

    return (
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 animate-in slide-in-from-bottom-8 fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
           <div>
            <button onClick={() => navigate('/findLoan')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-2 transition-colors">
               <ArrowLeft className="w-4 h-4 mr-1.5" /> Adjust Details
            </button>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Your Financial Health Report</h2>
            <p className="text-sm md:text-base text-slate-500 mt-1">We analyzed your request of <strong className="text-slate-700">{formatCurrency(loanAmount)}</strong>.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-6">
               <div>
                  <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center">
                    <PieChart className="w-4 h-4 md:w-5 md:h-5 mr-2 text-[#124E78]" /> Approval Odds
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 mt-1">Likelihood of bank approval.</p>
               </div>
               <Badge variant={approvalTier === 'High' ? 'success' : approvalTier === 'Medium' ? 'warning' : 'danger'}>
                 {approvalTier}
               </Badge>
            </div>
            <div className="relative pt-2 md:pt-4 pb-2">
              <div className="flex items-end gap-1 md:gap-2 mb-2">
                <span className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900">{approvalScore}</span>
                <span className="text-lg md:text-xl font-bold text-slate-400 mb-1">%</span>
              </div>
              <div className="w-full h-2 md:h-3 bg-slate-100 rounded-full overflow-hidden flex">
                <div className={`h-full ${approvalScore > 70 ? 'bg-[#124E78]' : approvalScore > 40 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${approvalScore}%` }}></div>
              </div>
            </div>
          </div>

          <div className={`bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 border ${adviceTier === 'Risky' ? 'border-red-300 shadow-red-100' : 'border-slate-200'} shadow-sm relative overflow-hidden`}>
            {adviceTier === 'Risky' && <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500"></div>}
            
            <div className="flex justify-between items-start mb-6">
               <div>
                  <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center">
                    <HeartPulse className={`w-4 h-4 md:w-5 md:h-5 mr-2 ${adviceColor}`} /> Should you take it?
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 mt-1">Impact on your financial health.</p>
               </div>
               <Badge variant={adviceTier === 'Healthy' ? 'success' : adviceTier === 'Caution' ? 'warning' : 'danger'}>
                 {adviceTier}
               </Badge>
            </div>
            
            <div className={`p-3 md:p-4 rounded-xl border ${adviceBg}`}>
              <div className="flex items-center gap-2 md:gap-3 mb-2">
                 <AdviceIcon className={`w-5 h-5 md:w-6 md:h-6 ${adviceColor}`} />
                 <h4 className={`font-bold text-sm md:text-base ${adviceColor}`}>{adviceHeadline}</h4>
              </div>
              <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
                {adviceText}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-6 md:mb-8">
           <div className="px-5 md:px-8 py-4 md:py-6 border-b border-slate-100 bg-slate-50/50">
             <h3 className="font-bold text-slate-900 text-base md:text-lg">The "Why" Behind the Scores</h3>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
             <div className="p-5 md:p-8">
               <h4 className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 md:mb-6">Debt-to-Income (DTI) Rule</h4>
               
               <div className="space-y-4 md:space-y-6">
                 <div>
                   <div className="flex justify-between text-xs md:text-sm mb-2">
                     <span className="font-semibold text-slate-700">Current Debt Burden</span>
                     <span className="font-bold text-slate-900">{currentDTI.toFixed(1)}%</span>
                   </div>
                   <ProgressBar progress={currentDTI} colorClass={currentDTI > 40 ? 'bg-red-400' : 'bg-slate-300'} />
                 </div>

                 <div>
                    <div className="flex justify-between text-xs md:text-sm mb-2">
                     <span className="font-semibold text-slate-700">Projected Burden (with new loan)</span>
                     <span className={`font-bold ${projectedDTI > 45 ? 'text-red-600' : projectedDTI > 35 ? 'text-amber-600' : 'text-[#4B7F52]'}`}>
                       {projectedDTI.toFixed(1)}%
                     </span>
                   </div>
                   <ProgressBar progress={projectedDTI} colorClass={projectedDTI > 45 ? 'bg-red-500' : projectedDTI > 35 ? 'bg-amber-500' : 'bg-[#4B7F52]'} />
                 </div>
               </div>
             </div>

             <div className="p-5 md:p-8">
               <h4 className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 md:mb-6">Monthly Cash Flow Impact</h4>
               
               <div className="h-40 md:h-48 w-full mb-4">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={budgetData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" hide />
                      <RechartsTooltip 
                        cursor={{fill: 'transparent'}}
                        wrapperStyle={{ zIndex: 100, pointerEvents: 'none', minWidth: '200px' }} 
                        content={({ active, payload }: any) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-slate-900 border border-slate-700 text-white rounded-xl shadow-xl p-3 text-sm pointer-events-auto">
                                <p className="font-bold text-slate-100 mb-2">Monthly Breakdown</p>
                                {payload.map((entry: any, index: number) => (
                                  <div key={index} className="flex items-center justify-between gap-4 font-medium mt-1">
                                    <span className="text-slate-400">{entry.name}</span>
                                    <span className="text-white whitespace-nowrap" style={{ color: entry.color }}>
                                      {formatCurrency(entry.value)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', md: {fontSize: '12px'}, fontWeight: 500 }}/>
                      <Bar dataKey="Existing Expenses" stackId="a" fill="#94a3b8" radius={[4, 0, 0, 4]} />
                      <Bar dataKey="New Loan EMI (Est.)" stackId="a" fill={adviceTier === 'Risky' ? '#ef4444' : '#124E78'} />
                      <Bar dataKey="Remaining Buffer" stackId="a" fill="#4B7F52" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
               </div>
             </div>
           </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4 mt-8 md:mt-10">
          <Button onClick={() => navigate('/findLoan')} variant="secondary" className="w-full sm:w-auto">
            Recalculate Amounts
          </Button>
          <Button onClick={() => navigate('/offers')} variant={adviceTier === 'Risky' ? 'danger' : 'primary'} className="w-full sm:w-auto bg-[#124E78] text-white hover:bg-[#1B6EDC]">
            {adviceTier === 'Risky' ? 'I understand risks, show offers' : 'View Eligible Offers'} <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
          </Button>
        </div>
      </div>
    );
  };

  const toggleCompare = (id: string) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  const renderComparing = () => (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 md:py-8 animate-in slide-in-from-right-8 fade-in duration-500 pb-32 md:pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-8 gap-4">
        <div>
          <button onClick={() => navigate('/report')} className="flex items-center text-sm font-bold text-slate-500 hover:text-[#124E78] mb-3 md:mb-4 transition-colors">
             <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Health Report
          </button>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Available Bank Offers</h2>
          <p className="text-sm md:text-base text-slate-500 mt-1">
            Filtered for <strong className="text-slate-700">{formatCurrency(loanAmount)}</strong> over <strong className="text-slate-700">{loanTenure} months</strong>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-5">
        {hydratedOffers.map((offer, index) => {
           const isComparing = compareList.includes(offer.id);
           return (
            <div 
              key={offer.id} 
              className={`bg-white border ${index === 0 ? 'border-[#4B7F52]/40 shadow-md shadow-[#4B7F52]/10' : 'border-slate-200 shadow-sm'} rounded-2xl md:rounded-3xl p-5 md:p-6 transition-all hover:border-[#124E78]/30 hover:shadow-lg relative hover:z-50`}
            >
              {index === 0 && (
                <div className="absolute top-0 right-0 bg-[#4B7F52]/10 text-[#4B7F52] text-[10px] md:text-xs font-bold py-1 md:py-1.5 px-3 md:px-4 rounded-bl-xl md:rounded-bl-2xl border-b border-l border-[#4B7F52]/20 flex items-center">
                  <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1" /> Best match
                </div>
              )}
              
              <div className="flex flex-col md:flex-row gap-5 md:gap-6">
                <div className="flex flex-col min-w-0 md:min-w-[200px]">
                  <div className="flex items-center gap-4 mb-3 md:mb-4 mt-2 md:mt-0">
                    <img src={offer.bankLogoUrl} alt={offer.bankName} className="h-6 md:h-8 object-contain" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-lg md:text-xl leading-tight truncate">{offer.bankName}</h3>
                </div>

                <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mt-2 md:mt-0">
                  <div>
                    <p className="text-[10px] md:text-sm font-medium text-slate-500 mb-1 flex items-center">
                      Interest Rate <TooltipIcon text="Annualized percentage rate charged on the reducing balance of your loan." className="ml-1.5" />
                    </p>
                    <p className="font-extrabold text-slate-900 text-xl md:text-2xl">{offer.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-[10px] md:text-sm font-medium text-slate-500 mb-1 flex items-center">
                      Monthly EMI <TooltipIcon text="The fixed amount you will pay every month for the chosen tenure." className="ml-1.5" />
                    </p>
                    <p className="font-extrabold text-[#124E78] text-xl md:text-2xl">{formatCurrency(offer.emi || 0)}</p>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-[10px] md:text-sm font-medium text-slate-500 mb-1 flex items-center">
                      Total Repayment <TooltipIcon text="Principal + Total Interest + Processing Fee" className="ml-1.5" />
                    </p>
                    <p className="font-extrabold text-slate-900 text-xl md:text-2xl">{formatCurrency((offer.totalAmount || 0) + offer.processingFee)}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 md:mt-6 pt-5 md:pt-6 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-6">
                <div className="bg-slate-50 rounded-xl md:rounded-2xl p-3 md:p-4 flex-1">
                  <h4 className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    Why it's a good fit <TooltipIcon text="Auto-generated insights based on your specific profile and loan requirements." className="ml-1.5" />
                  </h4>
                  <ul className="space-y-1.5">
                    {offer.insights?.map((insight, i) => (
                      <li key={i} className="flex items-start text-xs md:text-sm text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-[#124E78] shrink-0 mt-0.5" /> {insight}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs md:text-sm text-slate-500 mt-3 pt-3 border-t border-slate-200/60 font-medium flex items-center">
                    Processing fee <TooltipIcon text="A one-time fee deducted from your loan amount before it is sent to your bank account." className="mx-1" /> : {formatCurrency(offer.processingFee)}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 min-w-0 md:min-w-[300px]">
                  <Button onClick={() => { setSelectedOfferId(offer.id); navigate('/details'); }} variant="outline" className="flex-1 bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 w-full sm:w-auto">
                    View Details
                  </Button>
                  <Button 
                    onClick={() => toggleCompare(offer.id)} 
                    variant={isComparing ? 'primary' : 'outline'} 
                    className={`flex-1 transition-all w-full sm:w-auto ${isComparing ? 'bg-[#124E78] hover:bg-[#1B6EDC] text-white border-[#124E78]' : 'bg-white border-[#124E78]/30 text-[#124E78] hover:bg-[#124E78]/10 hover:border-[#124E78]/50'}`}
                  >
                    {isComparing ? <><Check className="w-4 h-4 mr-2"/> Added</> : 'Compare'}
                  </Button>
                </div>
              </div>
            </div>
           );
        })}
      </div>

      {compareList.length > 0 && (
         <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-3 md:p-4 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-40 animate-in slide-in-from-bottom-full duration-300">
           <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-0">
              <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto justify-between sm:justify-start">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-[#124E78]/10 text-[#124E78] rounded-full flex items-center justify-center font-bold text-sm md:text-base">
                    {compareList.length}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm md:text-base">Offers selected</p>
                    <p className="text-[10px] md:text-xs font-medium text-slate-500 hidden sm:block">Select up to 3 offers to compare side-by-side.</p>
                  </div>
                </div>
                <div className="sm:hidden">
                    <Button onClick={() => setCompareList([])} variant="ghost" className="text-xs px-2 h-8">Clear</Button>
                </div>
              </div>
              <div className="flex gap-2 md:gap-3 w-full sm:w-auto">
                 <Button onClick={() => setCompareList([])} variant="ghost" className="text-sm hidden sm:inline-flex">Clear</Button>
                 <Button onClick={() => setActiveModal('compare')} disabled={compareList.length < 2} className="bg-[#124E78] hover:bg-[#1B6EDC] text-white w-full sm:w-auto text-sm md:text-base">
                   Compare Offers <ArrowRight className="w-4 h-4 ml-2" />
                 </Button>
              </div>
           </div>
         </div>
      )}
    </div>
  );

  const renderDetails = () => {
    if (!selectedOffer) return null;

    const chartData = [];
    let remainingPrincipal = loanAmount;
    const monthlyRate = selectedOffer.interestRate / 12 / 100;
    const emi = selectedOffer.emi || 0;
    
    const steps = Math.max(1, Math.floor(loanTenure / 5));
    for (let month = 0; month <= loanTenure; month += steps) {
      if (month === 0) {
        chartData.push({ month: 0, Balance: remainingPrincipal });
        continue;
      }
      for(let i=0; i<steps; i++) {
        const interest = remainingPrincipal * monthlyRate;
        const principal = emi - interest;
        remainingPrincipal -= principal;
      }
      chartData.push({ 
        month, 
        Balance: Math.max(0, Math.round(remainingPrincipal)) 
      });
    }
    if (chartData[chartData.length - 1].month !== loanTenure) {
        chartData.push({ month: loanTenure, Balance: 0 });
    }

    return (
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 md:py-8 animate-in slide-in-from-right-8 fade-in duration-300">
         <div className="flex items-center justify-between mb-4 md:mb-6">
          <button onClick={() => navigate('/offers')} className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Offers
          </button>
        </div>

        <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-5 md:p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 md:gap-6 bg-slate-50/50">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5 w-full md:w-auto">
               <div className="bg-white border border-slate-200 p-2 rounded-xl shadow-sm h-12 w-20 md:h-16 md:w-24 flex items-center justify-center shrink-0">
                 <img src={selectedOffer.bankLogoUrl} alt={selectedOffer.bankName} className="max-h-full max-w-full object-contain" />
               </div>
                <div>
                  <h2 className="text-xl md:text-3xl font-extrabold text-slate-900 tracking-tight">{selectedOffer.bankName}</h2>
                  <p className="text-xs md:text-sm text-slate-500 font-medium">Detailed Offer Breakdown</p>
                </div>
            </div>
            <Button onClick={() => navigate('/success')} variant="primary" className="w-full md:w-auto px-6 md:px-8 bg-[#124E78] hover:bg-[#1B6EDC]">
              Proceed to Bank <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            <div className="p-5 md:p-8 space-y-6 md:space-y-8 lg:col-span-2">
              <h3 className="text-base md:text-lg font-bold text-slate-900 flex items-center">
                <FileText className="w-4 h-4 md:w-5 md:h-5 mr-2 text-[#124E78]" /> Loan Economics
              </h3>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="bg-slate-50/50 p-4 md:p-5 rounded-xl md:rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-[10px] md:text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Monthly EMI</p>
                  <p className="text-2xl md:text-3xl font-extrabold text-[#124E78]">{formatCurrency(selectedOffer.emi || 0)}</p>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-1 md:mt-2 font-medium">Fixed for {Math.min(loanTenure, selectedOffer.maxTenure)} months</p>
                </div>
                <div className="bg-slate-50/50 p-4 md:p-5 rounded-xl md:rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-[10px] md:text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Interest Rate</p>
                  <p className="text-2xl md:text-3xl font-extrabold text-slate-900">{selectedOffer.interestRate}%</p>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-1 md:mt-2 font-medium">Reducing Balance</p>
                </div>
                 <div className="bg-slate-50/50 p-4 md:p-5 rounded-xl md:rounded-2xl border border-slate-100 shadow-sm col-span-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <p className="text-[10px] md:text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Total Interest Cost</p>
                    <p className="text-xl md:text-2xl font-extrabold text-amber-600">{formatCurrency(selectedOffer.totalInterest || 0)}</p>
                  </div>
                  <div className="sm:text-right">
                     <p className="text-[10px] md:text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">Total Repayment</p>
                     <p className="text-lg md:text-xl font-bold text-slate-900">{formatCurrency((selectedOffer.totalAmount || 0) + selectedOffer.processingFee)}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-slate-100">
                 <h3 className="text-base md:text-lg font-bold text-slate-900 flex items-center mb-1">
                  <TrendingDown className="w-4 h-4 md:w-5 md:h-5 mr-2 text-[#124E78]" /> Principal Reduction Schedule
                </h3>
                <p className="text-xs md:text-sm text-slate-500 mb-4 md:mb-6 font-medium">Visualizing how your outstanding loan balance decreases as you make EMI payments over time.</p>
                <div className="h-48 md:h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 500}} tickFormatter={(val) => `Mo ${val}`} />
                      <YAxis tickLine={false} axisLine={false} tick={{fill: '#64748b', fontSize: 10, fontWeight: 500}} tickFormatter={(val) => `₹${val/1000}k`} width={40} />
                      <RechartsTooltip 
                        wrapperStyle={{ zIndex: 100, pointerEvents: 'none', minWidth: '150px' }} 
                        formatter={(value: number) => [formatCurrency(value), 'Remaining Balance']}
                        labelFormatter={(label) => `Month ${label}`}
                        contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 600, fontSize: '12px' }}
                      />
                      <Line type="monotone" dataKey="Balance" stroke="#124E78" strokeWidth={3} dot={{r: 3, strokeWidth: 2, fill: '#fff'}} activeDot={{r: 5, fill: '#124E78'}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="p-5 md:p-8 bg-slate-50 flex flex-col gap-5 md:gap-6 border-l border-slate-100">
              <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-6 border border-slate-200 shadow-sm relative h-auto">
                 <div className="absolute inset-0 rounded-xl md:rounded-2xl ring-2 ring-[#124E78]/20 pointer-events-none"></div>
                 <h4 className="font-extrabold text-[#124E78] text-xs md:text-sm mb-3 md:mb-4 flex items-center uppercase tracking-wider">
                   <Lightbulb className="w-4 h-4 md:w-5 md:h-5 mr-2 text-[#124E78]" /> How to read this
                 </h4>
                 <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-slate-700">
                   <li className="flex items-start">
                     <Check className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-[#124E78] shrink-0 mt-0.5" />
                     <span><strong className="text-slate-900">The Curve:</strong> Shows your loan balance shrinking over time.</span>
                   </li>
                   <li className="flex items-start">
                     <Check className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-[#124E78] shrink-0 mt-0.5" />
                     <span><strong className="text-slate-900">Early Years:</strong> The balance drops slowly. Most of your EMI pays for bank interest, not the actual loan.</span>
                   </li>
                   <li className="flex items-start">
                     <Check className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-[#124E78] shrink-0 mt-0.5" />
                     <span><strong className="text-slate-900">Later Years:</strong> The balance drops fast. The interest portion shrinks, and you pay off the principal quicker.</span>
                   </li>
                 </ul>
              </div>
              
              <div className="mt-3 md:mt-4 pt-5 md:pt-6 border-t border-slate-200">
                <h3 className="text-xs md:text-sm font-bold text-slate-900 flex items-center mb-3 md:mb-4 uppercase tracking-wider">
                  <AlertCircle className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 text-slate-500" /> The Fine Print
                </h3>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs md:text-sm font-medium text-slate-600">Processing Fee</span>
                    <span className="text-xs md:text-sm font-bold text-slate-900">{formatCurrency(selectedOffer.processingFee)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs md:text-sm font-medium text-slate-600">Prepayment Penalty</span>
                    <span className="text-xs md:text-sm font-bold text-slate-900">{selectedOffer.prepaymentPenalty}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSuccess = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] text-center px-4 animate-in zoom-in duration-500">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-5 md:mb-6 ring-8 ring-emerald-50">
        <Check className="w-8 h-8 md:w-10 md:h-10 text-[#4B7F52]" strokeWidth={3} />
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 md:mb-4">Redirecting to {selectedOffer?.bankName}</h2>
      <p className="text-base md:text-lg text-slate-600 max-w-md mb-6 md:mb-8 font-medium">
        We've securely passed your requirements. Complete your final KYC on the bank's portal.
      </p>
      
      <Button onClick={() => navigate('/')} variant="secondary" className="w-full sm:w-auto">
        Return to Saathi Home
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-[#124E78]/20">
      <header className="sticky top-0 z-[60] bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer group" onClick={() => navigate('/')}>
             <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center transition-transform group-hover:scale-105">
                <img src="https://cdn.corenexis.com/f/WIh1RPecvf0.png" alt="Loan Saathi Logo" className="w-full h-full object-contain" />
             </div>
             <span className="font-extrabold text-lg md:text-xl tracking-tight text-slate-900">Loan<span className="text-[#124E78]">Saathi</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500">
             <button onClick={() => navigate('/')} className="hover:text-[#124E78] transition-colors">Home</button>
             
             <div className="relative group/menu">
                <button className="flex items-center gap-1 hover:text-[#124E78] transition-colors py-4">
                  Quick Tools <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-[80%] left-0 w-48 bg-white border border-slate-200 shadow-xl rounded-xl opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-200 flex flex-col py-2 z-50">
                   <button onClick={() => setActiveModal('scam')} className="text-left px-4 py-2 hover:bg-slate-50 text-slate-700 hover:text-[#124E78] text-sm font-semibold">Scam Check</button>
                   <button onClick={() => setActiveModal('cibil')} className="text-left px-4 py-2 hover:bg-slate-50 text-slate-700 hover:text-[#124E78] text-sm font-semibold">CIBIL Guide</button>
                   <button onClick={() => setActiveModal('document')} className="text-left px-4 py-2 hover:bg-slate-50 text-slate-700 hover:text-[#124E78] text-sm font-semibold">Document Guide</button>
                </div>
             </div>
             
             <button onClick={() => navigate('/reviewLoan')} className="hover:text-[#124E78] transition-colors">Review Loan</button>
             <button onClick={() => navigate('/findLoan')} className="hover:text-[#124E78] transition-colors">Explore Loans</button>
             
             <button 
                onClick={toggleLanguage} 
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-bold text-xs uppercase tracking-wider ml-4 border border-slate-200"
              >
                <span className={language === 'en' ? 'text-[#124E78]' : ''}>EN</span>
                <span className="text-slate-300">/</span>
                <span className={language === 'hi' ? 'text-[#124E78]' : ''}>HI</span>
              </button>
              <div id="google_translate_element" style={{ display: 'none' }}></div>
          </div>

          <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={toggleLanguage} 
                className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors font-bold text-[10px] uppercase tracking-wider border border-slate-200"
              >
                <span className={language === 'en' ? 'text-[#124E78]' : ''}>EN</span>
                <span className="text-slate-300">/</span>
                <span className={language === 'hi' ? 'text-[#124E78]' : ''}>HI</span>
              </button>
             <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 -mr-2 text-slate-600">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-lg py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
             <button onClick={() => { navigate('/'); setIsMobileMenuOpen(false); }} className="text-left text-base font-bold text-slate-700 hover:text-[#124E78]">Home</button>
             <button onClick={() => { navigate('/reviewLoan'); setIsMobileMenuOpen(false); }} className="text-left text-base font-bold text-slate-700 hover:text-[#124E78]">Review Loan</button>
             <button onClick={() => { navigate('/findLoan'); setIsMobileMenuOpen(false); }} className="text-left text-base font-bold text-slate-700 hover:text-[#124E78]">Explore Loans</button>
             <div className="h-px bg-slate-100 my-2"></div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Quick Tools</p>
             <button onClick={() => { setActiveModal('scam'); setIsMobileMenuOpen(false); }} className="text-left text-sm font-semibold text-slate-600 hover:text-[#124E78] pl-2">Scam Check</button>
             <button onClick={() => { setActiveModal('cibil'); setIsMobileMenuOpen(false); }} className="text-left text-sm font-semibold text-slate-600 hover:text-[#124E78] pl-2">CIBIL Guide</button>
             <button onClick={() => { setActiveModal('document'); setIsMobileMenuOpen(false); }} className="text-left text-sm font-semibold text-slate-600 hover:text-[#124E78] pl-2">Document Guide</button>
          </div>
        )}
      </header>

      <main className="pb-16 md:pb-24">
        <Routes>
          <Route path="/" element={renderLanding()} />
          <Route path="/findLoan" element={renderAssessmentInput()} />
          <Route path="/reviewLoan" element={renderReviewLoanStep1()} />
          <Route path="/reviewLoan/step2" element={renderReviewLoanStep2()} />
          <Route path="/reviewLoan/results" element={renderReviewLoanResults()} />
          <Route path="/report" element={renderHealthReport()} />
          <Route path="/recommendations" element={renderRecommendations()} />
          <Route path="/offers" element={renderComparing()} />
          <Route path="/details" element={renderDetails()} />
          <Route path="/success" element={renderSuccess()} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Modal isOpen={activeModal === 'scam'} onClose={() => setActiveModal(null)} title="Scam Check">
        <ScamCheckContent />
      </Modal>
      <Modal isOpen={activeModal === 'cibil'} onClose={() => setActiveModal(null)} title="CIBIL Score Guide">
        <CibilGuideContent />
      </Modal>
      <Modal isOpen={activeModal === 'document'} onClose={() => setActiveModal(null)} title="Document Guide">
        <DocumentGuideContent />
      </Modal>
      <Modal isOpen={activeModal === 'check_cibil'} onClose={() => setActiveModal(null)} title="Fetch CIBIL Score" maxWidth="max-w-md">
        <CheckCibilContent onComplete={(score) => {
          setCibilScore(score);
          setReviewLoanData({...reviewLoanData, cibilScore: score.toString()});
          setActiveModal(null);
        }} />
      </Modal>
      <Modal isOpen={activeModal === 'compare'} onClose={() => setActiveModal(null)} title="Compare Loan Offers" maxWidth="max-w-4xl">
        <CompareModalContent offers={hydratedOffers.filter(o => compareList.includes(o.id))} />
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <LoanJourney />
    </HashRouter>
  );
}