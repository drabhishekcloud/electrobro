import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiX, FiRefreshCw, FiAward, FiBook, FiChevronRight } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const QUESTION_POOL = [
  { q: "What is the minimum age to vote in India?", a: "18 years", o: ["16 years", "18 years", "21 years", "25 years"] },
  { q: "Which constitutional amendment lowered the voting age from 21 to 18?", a: "61st Amendment", o: ["42nd Amendment", "44th Amendment", "61st Amendment", "73rd Amendment"] },
  { q: "Who is the current Chief Election Commissioner of India?", a: "Rajiv Kumar", o: ["Sunil Arora", "Rajiv Kumar", "Sushil Chandra", "Om Prakash Rawat"] },
  { q: "What does VVPAT stand for?", a: "Voter Verifiable Paper Audit Trail", o: ["Voter Verified Paper Account Trail", "Voter Verifiable Paper Audit Trail", "Voting Verifiable Paper Audit Tool", "Voter Verified Print Audit Trail"] },
  { q: "How many Lok Sabha constituencies are there in India?", a: "543", o: ["543", "545", "250", "245"] },
  { q: "What is the maximum term of the Lok Sabha?", a: "5 years", o: ["4 years", "5 years", "6 years", "Permanent"] },
  { q: "Which article of the Constitution provides for the Election Commission?", a: "Article 324", o: ["Article 324", "Article 370", "Article 356", "Article 312"] },
  { q: "What color is the 'NOTA' button on an EVM?", a: "White", o: ["Red", "Blue", "White", "Green"] },
  { q: "How many phases was the 2024 General Election held in?", a: "7 phases", o: ["5 phases", "7 phases", "8 phases", "9 phases"] },
  { q: "What is the ink used for marking voters called?", a: "Indelible Ink", o: ["Permanent Ink", "Indelible Ink", "Silver Ink", "Nitrate Ink"] },
  { q: "In which year was the first General Election held in India?", a: "1951-52", o: ["1947", "1950", "1951-52", "1955"] },
  { q: "What is the full form of EPIC?", a: "Elector Photo Identity Card", o: ["Election Photo ID Card", "Elector Photo Identity Card", "Essential Photo ID Certificate", "Election Paper Identity Card"] },
  { q: "Which state was the first to use EVMs in India?", a: "Kerala", o: ["Kerala", "Goa", "Delhi", "Maharashtra"] },
  { q: "What is the maximum number of candidates an EVM can support?", a: "64", o: ["16", "32", "64", "128"] },
  { q: "Can an NRI vote in Indian elections?", a: "Yes, in person", o: ["Yes, online", "Yes, in person", "No", "Only via proxy"] },
  { q: "What is the 'Model Code of Conduct'?", a: "Guidelines for parties/candidates", o: ["Rules for voters", "Guidelines for parties/candidates", "Instructions for police", "Electoral laws"] },
  { q: "Who appoints the Election Commissioners in India?", a: "The President", o: ["The Prime Minister", "The President", "The Chief Justice", "Parliament"] },
  { q: "What is 'Form 6' used for?", a: "New voter registration", o: ["Correction of details", "New voter registration", "Deletion of name", "Change of address"] },
  { q: "Where is the headquarters of the Election Commission of India?", a: "New Delhi", o: ["Mumbai", "New Delhi", "Kolkata", "Chennai"] },
  { q: "What is the significance of 'National Voters' Day'?", a: "January 25", o: ["August 15", "January 26", "January 25", "November 26"] },
];

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  useEffect(() => {
    startNewQuiz();
  }, []);

  const startNewQuiz = () => {
    const shuffled = [...QUESTION_POOL].sort(() => 0.5 - Math.random()).slice(0, 10);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  const handleOptionClick = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);
    const correct = option === questions[currentIndex].a;
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);
    
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20 font-sans">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-2">Quiz Terminal</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs italic">// Constitutional Knowledge Test</p>
        </div>
        <div className="text-right">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Question</p>
           <p className="text-2xl font-black text-primary italic">{currentIndex + 1} <span className="text-sm text-slate-300">/ {questions.length}</span></p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Question Card */}
            <div className="bg-white p-12 rounded-[3rem] border border-orange-100 shadow-xl shadow-orange-50/50 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-10 text-primary/5 text-[12rem] font-black pointer-events-none">Q</div>
               <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                    <FiBook className="text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Logic Module</span>
                 </div>
                 <h2 className="text-3xl font-black text-slate-900 leading-tight">{currentQ.q}</h2>
               </div>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.o.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleOptionClick(option)}
                  disabled={!!selectedOption}
                  className={`p-6 rounded-2xl border-2 transition-all text-left font-black uppercase tracking-tight text-sm flex items-center justify-between group ${
                    selectedOption === option
                      ? (isCorrect ? 'bg-emerald-500 border-emerald-500 text-white shadow-xl shadow-emerald-200' : 'bg-red-500 border-red-500 text-white shadow-xl shadow-red-200')
                      : (selectedOption && option === currentQ.a ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-white border-slate-100 hover:border-primary hover:bg-orange-50 text-slate-600')
                  }`}
                >
                  {option}
                  {selectedOption === option && (isCorrect ? <FiCheck /> : <FiX />)}
                  {!selectedOption && <FiChevronRight className="opacity-0 group-hover:opacity-100 transition-all" />}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 p-16 rounded-[4rem] text-center text-white shadow-3xl"
          >
             <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-primary/40">
                <FiAward className="text-4xl" />
             </div>
             <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter italic">Evaluation Complete</h2>
             <p className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-12">Constitutional Knowledge Score</p>
             
             <div className="flex items-center justify-center gap-4 mb-16">
                <div className="text-7xl font-black text-primary italic leading-none">{score * 10}</div>
                <div className="text-left">
                   <p className="text-xs font-black uppercase tracking-widest text-slate-500">Total Points</p>
                   <p className="text-sm font-black uppercase">{score} Correct Answers</p>
                </div>
             </div>

             <button onClick={startNewQuiz} className="px-12 py-6 rounded-full bg-white text-slate-900 font-black text-lg uppercase tracking-widest hover:bg-primary hover:text-white transition-all flex items-center gap-3 mx-auto">
                <FiRefreshCw /> Re-Initialize
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
