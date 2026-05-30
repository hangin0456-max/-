import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Activity, Cpu, Gift, Zap, Target, Gauge, CheckCircle2, ShoppingCart, Sparkles, Wrench } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const TypewriterText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let charIndex = 0;
    setDisplayedText('');

    const typeTwiter = () => {
      if (charIndex < text.length) {
        setDisplayedText(text.slice(0, charIndex + 1));
        charIndex++;
        timeout = setTimeout(typeTwiter, 40);
      }
    };
    
    const startTimeout = setTimeout(() => {
      typeTwiter();
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(startTimeout);
    };
  }, [text, delay]);

  return <span>{displayedText}<span className="inline-block w-1.5 h-3.5 bg-zinc-800 ml-1 animate-pulse rounded-full align-middle" /></span>;
};


function TabLiveArena() {
  const [rankings, setRankings] = useState([
    { id: 1, name: '박준서', score: 9425 },
    { id: 2, name: '최유민', score: 8930 },
    { id: 3, name: '김태리', score: 8520 },
    { id: 4, name: '김하은', score: 8110 },
    { id: 5, name: '박서현', score: 7905 },
  ]);

  const [historyData, setHistoryData] = useState<any[]>([]);
  const [viewMode, setViewMode] = useState<'60s' | 'session'>('60s');

  const [liveScore, setLiveScore] = useState(9425);

  useEffect(() => {
    const initialHistory = Array.from({ length: 20 }).map((_, i) => {
      const now = new Date();
      now.setSeconds(now.getSeconds() - (20 - i) * 3);
      return {
        time: now.toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' }),
        p1: 9425 - (20 - i) * 15,
        p2: 8930 - (20 - i) * 12,
        p3: 8520 - (20 - i) * 10,
      };
    });
    setHistoryData(initialHistory);

    const interval = setInterval(() => {
      setRankings(prev => {
        let newRanks = prev.map(p => ({
          ...p,
          score: p.score + Math.floor(Math.random() * 80) - 20,
        }));
        newRanks.sort((a, b) => b.score - a.score);
        
        setHistoryData(prevHistory => {
          const newDataPoint = {
            time: new Date().toLocaleTimeString('en-US', { hour12: false, minute:'2-digit', second:'2-digit' }),
            p1: newRanks[0].score,
            p2: newRanks[1].score,
            p3: newRanks[2].score,
          };
          const nextHistory = [...prevHistory, newDataPoint];
          if (nextHistory.length > 1000) return nextHistory.slice(1);
          return nextHistory;
        });

        return newRanks;
      });
      setLiveScore(prev => prev + Math.floor(Math.random() * 40));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Central View */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-zinc-200 shadow-sm">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-zinc-600 font-sans font-medium text-xs tracking-widest">실시간 현황</span>
          </div>
        </div>

        <div className="flex-1 bg-white border border-zinc-200 shadow-sm rounded-[2rem] p-8 lg:p-14 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/50 to-transparent pointer-events-none"></div>
          
          <h3 className="text-zinc-500 font-sans font-medium tracking-[0.15em] text-sm lg:text-base mb-6 relative z-10 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-zinc-900" /> 현재 선두 (P1)
          </h3>
          
          <motion.div 
            key={liveScore} 
            initial={{ scale: 1.02, opacity: 0.8 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="text-7xl lg:text-9xl font-bold font-sans tracking-tight text-zinc-900 relative z-10 mb-6"
          >
            {liveScore.toLocaleString()}
          </motion.div>
          
          <div className="text-zinc-400 font-mono tracking-widest text-xs lg:text-sm mb-4 relative z-10 uppercase">종합 경쟁 점수</div>
          
          {/* Dynamic Score History Chart */}
          <div className="flex bg-zinc-100 p-1 rounded-full mb-2 relative z-10 w-fit">
            <button 
              onClick={() => setViewMode('60s')}
              className={`px-4 py-1.5 text-xs font-sans rounded-full transition-colors ${viewMode === '60s' ? 'bg-white shadow-sm font-bold text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              Last 60s
            </button>
            <button 
              onClick={() => setViewMode('session')}
              className={`px-4 py-1.5 text-xs font-sans rounded-full transition-colors ${viewMode === 'session' ? 'bg-white shadow-sm font-bold text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              Entire Session
            </button>
          </div>
          <div className="w-full max-w-2xl h-48 lg:h-56 relative z-10 opacity-90 my-4">
            <ResponsiveContainer width="100%" height="100%">
               <LineChart data={viewMode === '60s' ? historyData.slice(-20) : historyData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                 <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#a1a1aa', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} dy={10} />
                 <YAxis domain={['auto', 'auto']} hide />
                 <Tooltip 
                   contentStyle={{ borderRadius: '1rem', border: '1px solid #e4e4e7', backgroundColor: '#ffffff', color: '#18181b', fontSize: '12px', fontFamily: 'JetBrains Mono', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} 
                   itemStyle={{ color: '#18181b', fontWeight: 500 }}
                 />
                 <Line type="monotone" name="1st Place" dataKey="p1" stroke="#18181b" strokeWidth={3} dot={false} isAnimationActive={false} />
                 <Line type="monotone" name="2nd Place" dataKey="p2" stroke="#a1a1aa" strokeWidth={2} dot={false} isAnimationActive={false} />
                 <Line type="monotone" name="3rd Place" dataKey="p3" stroke="#e4e4e7" strokeWidth={2} dot={false} isAnimationActive={false} />
               </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="w-full max-w-sm h-1.5 bg-zinc-100 rounded-full overflow-hidden relative z-10 mt-6">
             <motion.div 
               className="h-full bg-zinc-900"
               initial={{ width: '80%' }}
               animate={{ width: `${80 + Math.random() * 10 - 5}%` }}
               transition={{ duration: 1 }}
             />
          </div>
        </div>
      </div>

      {/* Right Rankings */}
      <div className="w-full lg:w-[400px] xl:w-[450px] bg-white border border-zinc-200 rounded-[2rem] flex flex-col overflow-hidden shadow-sm relative">
        <div className="p-6 lg:p-8 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
          <h2 className="text-base font-bold font-sans text-zinc-900 tracking-widest uppercase">실시간 생존 랭킹</h2>
          <span className="text-[10px] text-zinc-600 bg-zinc-100 border border-zinc-200 px-3 py-1.5 rounded-full font-mono font-bold tracking-widest">TOP 5</span>
        </div>

        <div className="flex-1 p-6 flex flex-col gap-3 relative z-10">
          <AnimatePresence mode='popLayout'>
            {rankings.map((player, idx) => (
              <motion.div 
                key={player.id}
                layout
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className={`px-5 py-4 rounded-[1.25rem] border flex items-center gap-5 ${idx === 0 ? 'bg-zinc-900 border-zinc-900 shadow-lg text-white' : 'bg-white border-zinc-100 text-zinc-900'} transition-colors`}
              >
                 <div className={`font-mono text-lg font-medium w-6 text-center ${idx === 0 ? 'text-white font-bold' : 'text-zinc-400'}`}>
                   0{idx + 1}
                 </div>
                 <div className="flex-1">
                   <div className={`font-sans font-medium text-base tracking-wide ${idx === 0 ? 'text-white' : 'text-zinc-700'}`}>{player.name}</div>
                 </div>
                 <div className={`font-mono font-medium text-lg ${idx === 0 ? 'text-white' : 'text-zinc-900'}`}>
                   {player.score.toLocaleString()}
                 </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function TabBioAnalysis() {
  const data = [
    { subject: '슛 정확도', A: 92, fullMark: 100 },
    { subject: '반응 속도', A: 88, fullMark: 100 },
    { subject: '좌측 밸런스', A: 65, fullMark: 100 },
    { subject: '우측 밸런스', A: 85, fullMark: 100 },
    { subject: '민첩성', A: 90, fullMark: 100 },
    { subject: '근력', A: 75, fullMark: 100 },
  ];

  const [animData, setAnimData] = useState(data);

  useEffect(() => {
    const int = setInterval(() => {
       setAnimData(data.map(d => ({
         ...d,
         A: Math.min(100, Math.max(0, d.A + (Math.random() * 10 - 5)))
       })));
    }, 2000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
       <div className="lg:w-1/3 flex flex-col gap-6">
         <div className="bg-white border border-zinc-200 rounded-[2rem] p-8 shadow-sm flex-1 flex flex-col justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent pointer-events-none"></div>
           
           <div className="mb-10 relative z-10">
             <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full bg-zinc-50 border border-zinc-200">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                <span className="text-zinc-600 font-sans font-medium text-xs tracking-widest">측정 대상</span>
             </div>
             <h2 className="text-4xl lg:text-5xl font-bold font-sans text-zinc-900 tracking-wide uppercase">박준서</h2>
             <div className="mt-3 text-zinc-500 font-mono text-xs tracking-widest uppercase">생체 데이터 캡처 완료</div>
           </div>
           
           <div className="bg-blue-50/60 p-6 rounded-[1.5rem] border border-blue-100 relative z-10">
              <div className="flex items-center gap-2 mb-3">
                 <Target className="text-blue-600 w-4 h-4" />
                 <span className="font-mono text-xs text-blue-600 tracking-widest uppercase">AI 진단 결과</span>
              </div>
              <div className="text-blue-900 font-sans text-sm leading-relaxed min-h-[60px] font-medium opacity-90">
                 <TypewriterText text="분석: 좌측 하체 밸런스 임계점 도달. 하체 지지력을 12% 단단하게 교정할 필요가 있습니다. 슈팅 타점 궤적은 상위 1%로 완벽합니다." delay={300} />
              </div>
           </div>
         </div>
       </div>

       <div className="flex-1 bg-white border border-zinc-200 rounded-[2rem] p-6 lg:p-10 flex flex-col shadow-sm relative overflow-hidden">
         <h3 className="text-zinc-800 font-sans font-medium text-sm tracking-wide mb-4 relative z-10 flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" /> 신경 운동 퍼포먼스 메트릭스
         </h3>
         <div className="flex-1 min-h-[400px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={animData}>
                <PolarGrid stroke="rgba(0,0,0,0.06)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 13, fontFamily: 'Space Grotesk' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Player" dataKey="A" stroke="#2563EB" strokeWidth={2} fill="#2563EB" fillOpacity={0.15} animationDuration={1500} />
              </RadarChart>
            </ResponsiveContainer>
         </div>
       </div>
    </div>
  );
}

function TabDiySimulator() {
  const [pressure, setPressure] = useState(40);
  const [sensitivity, setSensitivity] = useState(60);
  const [friction, setFriction] = useState(30);

  const pOpt = pressure > 65 && pressure < 85;
  const sOpt = sensitivity > 70 && sensitivity < 90;
  const fOpt = friction > 40 && friction < 60;
  const isOptimized = pOpt && sOpt && fOpt;

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Visualizer */}
      <div className="flex-1 bg-white border border-zinc-200 rounded-[2rem] flex flex-col items-center justify-center p-8 relative overflow-hidden shadow-sm">
         
         <div className="relative z-10 w-64 h-64 lg:w-80 lg:h-80 rounded-full border border-zinc-100 flex items-center justify-center bg-zinc-50">
            <motion.div 
               className={`absolute inset-4 rounded-full border ${pOpt ? 'border-orange-500' : 'border-zinc-200'}`}
               animate={{ rotate: 360 }}
               transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
               className={`absolute inset-10 rounded-full border ${sOpt ? 'border-blue-500' : 'border-zinc-200'}`}
               animate={{ rotate: -360 }}
               transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
               className={`absolute inset-16 rounded-full border ${fOpt ? 'border-emerald-500' : 'border-zinc-200'}`}
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />

            <div className="flex flex-col items-center text-center">
               <Gauge className={`w-10 h-10 mb-3 transition-colors ${isOptimized ? 'text-zinc-900' : 'text-zinc-400'}`} />
               <div className={`font-mono text-xl lg:text-2xl font-bold tracking-widest transition-colors ${isOptimized ? 'text-zinc-900' : 'text-zinc-500'}`}>
                  {isOptimized ? '최적화 완료' : '조정 중...'}
               </div>
               <div className="text-xs text-zinc-400 mt-2 uppercase tracking-widest">출력 효율성</div>
            </div>
         </div>

         <AnimatePresence>
            {isOptimized && (
               <motion.div 
                 initial={{ opacity: 0, y: 15 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -15 }}
                 className="absolute bottom-12 px-6 py-3 bg-zinc-900 rounded-full text-white font-sans font-medium tracking-wide flex items-center gap-2 shadow-lg"
               >
                 <Sparkles className="w-4 h-4 text-emerald-400" />
                 퍼포먼스 최적화 완료
               </motion.div>
            )}
         </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="w-full lg:w-[450px] bg-white border border-zinc-200 rounded-[2rem] p-8 lg:p-10 flex flex-col gap-8 shadow-sm">
         <div className="border-b border-zinc-100 pb-6">
            <h2 className="text-xl font-bold font-sans text-zinc-900 tracking-widest flex items-center gap-3">
              <Wrench className="w-5 h-5 text-orange-500" />
              장비 튜닝 콘솔
            </h2>
            <p className="text-zinc-500 font-sans text-sm mt-3 leading-relaxed">최적의 상태에 도달할 때까지 기기의 펌웨어 파라미터를 조정하세요.</p>
         </div>

         <div className="space-y-8 flex-1">
            <div className="space-y-4">
               <div className="flex justify-between font-sans text-sm">
                  <span className={`tracking-wide font-medium ${pOpt ? 'text-orange-600' : 'text-zinc-600'}`}>서스펜션 압력</span>
                  <span className={`font-mono ${pOpt ? 'text-orange-600' : 'text-zinc-900'}`}>{pressure} PSI</span>
               </div>
               <input 
                 type="range" min="0" max="100" value={pressure} onChange={(e) => setPressure(Number(e.target.value))}
                 className="w-full h-1.5 bg-zinc-200 rounded-full appearance-none outline-none cursor-pointer"
                 style={{ accentColor: pOpt ? '#ea580c' : '#71717a' }}
               />
            </div>

            <div className="space-y-4">
               <div className="flex justify-between font-sans text-sm">
                  <span className={`tracking-wide font-medium ${sOpt ? 'text-blue-600' : 'text-zinc-600'}`}>센서 민감도</span>
                  <span className={`font-mono ${sOpt ? 'text-blue-600' : 'text-zinc-900'}`}>{sensitivity}%</span>
               </div>
               <input 
                 type="range" min="0" max="100" value={sensitivity} onChange={(e) => setSensitivity(Number(e.target.value))}
                 className="w-full h-1.5 bg-zinc-200 rounded-full appearance-none outline-none cursor-pointer"
                 style={{ accentColor: sOpt ? '#2563eb' : '#71717a' }}
               />
            </div>

            <div className="space-y-4">
               <div className="flex justify-between font-sans text-sm">
                  <span className={`tracking-wide font-medium ${fOpt ? 'text-emerald-600' : 'text-zinc-600'}`}>그립 마찰력</span>
                  <span className={`font-mono ${fOpt ? 'text-emerald-600' : 'text-zinc-900'}`}>{friction} µ</span>
               </div>
               <input 
                 type="range" min="0" max="100" value={friction} onChange={(e) => setFriction(Number(e.target.value))}
                 className="w-full h-1.5 bg-zinc-200 rounded-full appearance-none outline-none cursor-pointer"
                 style={{ accentColor: fOpt ? '#10b981' : '#71717a' }}
               />
            </div>
         </div>
         
         <button className={`w-full py-4 rounded-[1.25rem] font-bold font-sans tracking-widest transition-all text-sm ${isOptimized ? 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-md' : 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200'}`}>
            장비에 적용하기
         </button>
      </div>
    </div>
  );
}

function TabRewardShop() {
  const [points, setPoints] = useState(1);
  const [targetPoints] = useState(4850);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let start = points;
    const duration = 1500;
    const startTime = performance.now();
    const update = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setPoints(Math.floor(start + (targetPoints - start) * ease));
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const items = [
    { title: '에어로 바이크 X1', desc: '고성능 카본 프레임 자전거', cost: 3000, img: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&q=80&w=400&h=250', accent: '#3b82f6' },
    { title: '프로 헤드셋 VR', desc: '몰입형 트레이닝 바이저', cost: 1500, img: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=400&h=250', accent: '#18181b' },
    { title: '네온 스니커즈', desc: '반응형 스마트 솔 테크놀로지', cost: 800, img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=400&h=250', accent: '#ea580c' }
  ];

  const handleApply = () => {
    setShowModal(true);
    setPoints(prev => Math.max(0, prev - 800));
    setTimeout(() => setShowModal(false), 3000);
  };

  return (
    <div className="relative h-full flex flex-col gap-6">
       {/* Points Header */}
       <div className="bg-white border border-zinc-200 rounded-[2rem] p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between shadow-sm">
         <div>
            <div className="text-zinc-500 font-sans font-medium tracking-wide text-sm mb-3 flex items-center gap-2">
               <ShoppingCart className="w-4 h-4 text-emerald-500" /> 누적 보유 포인트
            </div>
            <div className="text-5xl lg:text-7xl font-bold font-mono text-zinc-900 flex items-baseline gap-3">
               {points.toLocaleString()}
               <span className="text-2xl text-zinc-400 font-mono tracking-normal">XP</span>
            </div>
         </div>
       </div>

       {/* Catalog */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
          {items.map((item, i) => (
            <div key={i} className="bg-white border border-zinc-200 rounded-[2rem] overflow-hidden flex flex-col shadow-sm group hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
               <div className="h-48 overflow-hidden relative m-3 mb-0 rounded-[1.5rem]">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               </div>
               <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-sans text-zinc-900 tracking-wide mb-2 flex items-center justify-between">
                      {item.title}
                      <span className="w-2 h-2 rounded-full" style={{backgroundColor: item.accent}}></span>
                    </h3>
                    <p className="text-zinc-500 font-sans text-sm">{item.desc}</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between">
                     <div className="font-mono text-lg font-bold text-zinc-900 tracking-wide">{item.cost.toLocaleString()} XP</div>
                     <button onClick={handleApply} className="px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-medium tracking-wide text-xs transition-colors border border-zinc-200">
                        응모하기
                     </button>
                  </div>
               </div>
            </div>
          ))}
       </div>

       {/* Notification Modal */}
       <AnimatePresence>
          {showModal && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 10 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 10 }}
               className="absolute inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-zinc-900/40 rounded-[2rem]"
             >
                <div className="bg-white border border-zinc-200 p-8 lg:p-12 rounded-[2.5rem] text-center max-w-sm shadow-xl">
                   <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-6" />
                   <h2 className="text-xl font-bold font-sans text-zinc-900 tracking-widest mb-3">응모 완료</h2>
                   <p className="text-zinc-500 font-sans text-sm">성공적으로 접수되었습니다. 행운을 빕니다!</p>
                </div>
             </motion.div>
          )}
       </AnimatePresence>
    </div>
  );
}

function SystemStatusBar() {
  const [cpuHistory, setCpuHistory] = useState<number[]>(Array(17).fill(40));
  const [pingHistory, setPingHistory] = useState<number[]>(Array(17).fill(15));
  const [memHistory, setMemHistory] = useState<number[]>(Array(17).fill(55));

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuHistory(prev => [...prev.slice(1), Math.round(Math.min(100, Math.max(10, prev[prev.length - 1] + (Math.random() * 16 - 8))))]);
      setPingHistory(prev => [...prev.slice(1), Math.round(Math.min(100, Math.max(5, prev[prev.length - 1] + (Math.random() * 6 - 3))))]);
      setMemHistory(prev => [...prev.slice(1), Math.round(Math.min(100, Math.max(20, prev[prev.length - 1] + (Math.random() * 8 - 4))))]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md border border-zinc-200 py-3 px-8 rounded-full flex items-center gap-6 lg:gap-8 text-xs font-mono z-50 shadow-md overflow-hidden">
      <div className="flex items-center gap-3 relative z-10">
        <span className="text-zinc-400 uppercase tracking-widest text-[9px]">CPU</span>
        <span className="text-zinc-700 font-medium w-8 text-right">{cpuHistory[cpuHistory.length-1]}%</span>
      </div>
      <div className="w-px h-4 bg-zinc-200 relative z-10"></div>
      <div className="flex items-center gap-3 relative z-10">
        <span className="text-zinc-400 uppercase tracking-widest text-[9px]">PING</span>
        <span className="text-zinc-700 font-medium w-9 text-right">{pingHistory[pingHistory.length-1]}ms</span>
      </div>
      <div className="w-px h-4 bg-zinc-200 relative z-10"></div>
      <div className="flex items-center gap-3 relative z-10">
        <span className="text-zinc-400 uppercase tracking-widest text-[9px]">MEM</span>
        <span className="text-zinc-700 font-medium w-8 text-right">{memHistory[memHistory.length-1]}%</span>
      </div>
      <div className="w-px h-4 bg-zinc-200 relative z-10"></div>
      <div className="flex items-center gap-2 relative z-10">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="text-emerald-500 text-[9px] tracking-widest uppercase font-bold">SYS.ON</span>
      </div>
    </div>
  );
}

export default function App() {
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const tabs = [
    { name: '라이브 아레나', icon: Trophy },
    { name: 'AI 신체 분석', icon: Cpu },
    { name: '스마트 장비 개조', icon: Wrench },
    { name: '리워드 샵', icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 font-sans relative flex flex-col overflow-hidden text-zinc-900 pb-24 selection:bg-zinc-900 selection:text-white">
      {/* Top Header */}
      <header className="relative z-20 mx-4 lg:mx-8 mt-6 px-6 lg:px-8 py-4 border border-zinc-200 bg-white/80 backdrop-blur-md rounded-[2rem] flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-zinc-50 border border-zinc-200 rounded-full flex items-center justify-center">
            <Zap className="w-5 h-5 text-zinc-900" />
          </div>
          <div>
            <h1 className="text-xl font-sans font-bold tracking-[0.1em] text-zinc-900">MOVE THE LIMIT</h1>
            <h2 className="text-[10px] font-sans tracking-widest text-zinc-500 uppercase mt-0.5">플레이 더 데이터 · 대시보드</h2>
          </div>
        </div>
        <div className="hidden md:flex flex-col items-end">
          <div className="font-mono text-sm tracking-wider text-zinc-600">
            {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
          </div>
          <div className="text-[9px] font-sans font-medium tracking-widest text-zinc-400 mt-1">SEOUL, KR [SYNCED]</div>
        </div>
      </header>

      {/* Layout Grid */}
      <div className="flex-1 flex flex-col md:flex-row relative z-10 w-full max-w-[1800px] mx-auto mt-6 px-4 lg:px-8 gap-6 h-[calc(100vh-140px)]">
        
        {/* Sidebar Nav */}
        <nav className="w-full md:w-64 xl:w-72 border border-zinc-200 p-4 flex flex-col gap-2 bg-white/80 backdrop-blur-md rounded-[2rem] h-fit shadow-sm">
           <div className="text-[10px] text-zinc-400 font-sans font-medium tracking-widest mb-3 mt-3 px-4 uppercase">시스템 메뉴</div>
           {tabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              const Icon = tab.icon;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`relative flex items-center gap-4 p-4 rounded-[1.25rem] transition-all duration-300 text-left group overflow-hidden ${isActive ? 'bg-zinc-900 shadow-md' : 'hover:bg-zinc-50'}`}
                >
                   <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-600'}`} />
                   <span className={`font-medium font-sans text-sm tracking-wide transition-colors ${isActive ? 'text-white' : 'text-zinc-600 group-hover:text-zinc-900'}`}>
                     {tab.name}
                   </span>
                </button>
              );
           })}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-y-auto custom-scrollbar h-full rounded-[2rem] pb-8">
           <AnimatePresence mode="wait">
              <motion.div
                 key={activeTab}
                 initial={{ opacity: 0, y: 15, scale: 0.99 }}
                 animate={{ opacity: 1, y: 0, scale: 1 }}
                 exit={{ opacity: 0, y: -15, scale: 0.99 }}
                 transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }} 
                 className="h-full"
              >
                  {activeTab === 0 && <TabLiveArena />}
                  {activeTab === 1 && <TabBioAnalysis />}
                  {activeTab === 2 && <TabDiySimulator />}
                  {activeTab === 3 && <TabRewardShop />}
              </motion.div>
           </AnimatePresence>
        </main>
      </div>

      <SystemStatusBar />
    </div>
  );
}
