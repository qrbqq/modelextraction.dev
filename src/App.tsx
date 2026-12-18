/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, ArrowRight, Play, RefreshCw, Sliders, Database, 
  Cpu, Shield, Activity, CheckCircle2, Layers, Zap, BookOpen, Terminal, Sparkles
} from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'lab'>('home');
  const [activeTabLab, setActiveTabLab] = useState<number>(1);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  return (
    <div className="min-h-screen bg-[#0D0C0B] text-[#EDE8DF] selection:bg-[#C8693B] selection:text-[#EDE8DF]">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0D0C0B]/80 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <span className="font-editorial text-3xl tracking-tight text-[#EDE8DF] group-hover:text-[#C8693B] transition-colors">
                Model <span className="italic">Extraction</span>
              </span>
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-sans-en text-[#A39E93]">
            <button 
              onClick={() => setCurrentView('home')}
              className={`transition-colors hover:text-[#EDE8DF] ${currentView === 'home' ? 'text-[#EDE8DF] font-medium' : ''}`}
            >
              الرئيسية
            </button>
            <button 
              onClick={() => setCurrentView('lab')}
              className={`transition-colors hover:text-[#EDE8DF] ${currentView === 'lab' ? 'text-[#EDE8DF] font-medium' : ''}`}
            >
              المختبر التفاعلي
            </button>
            <a href="#definition" onClick={() => setCurrentView('home')} className="hover:text-[#EDE8DF] transition-colors">التعريف</a>
            <a href="#teacher-student" onClick={() => setCurrentView('home')} className="hover:text-[#EDE8DF] transition-colors">البنية</a>
            <a href="#defense" onClick={() => setCurrentView('home')} className="hover:text-[#EDE8DF] transition-colors">الأبحاث والدفاعات</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentView(currentView === 'home' ? 'lab' : 'home')}
              className="px-5 py-2.5 rounded-xl bg-[#C8693B] text-[#EDE8DF] text-xs font-sans-en font-medium hover:bg-[#b05a30] transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
            >
              {currentView === 'home' ? (
                <>
                  <span>المختبر التفاعلي</span>
                  <Zap className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <span>العودة للمقال</span>
                  <BookOpen className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      {currentView === 'home' ? (
        <HomeView onNavigateLab={() => setCurrentView('lab')} />
      ) : (
        <LabView activeTab={activeTabLab} setActiveTab={setActiveTabLab} />
      )}

      {/* Footer */}
      <footer className="border-t border-hairline py-16 px-6 mt-32 bg-[#151412]/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#6F6A61] font-sans-en">
          <div>
            <p>© 2026 Model Extraction Research. مرجع أكاديمي حول أمن وموثوقية نماذج الذكاء الاصطناعي.</p>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentView('home')} className="hover:text-[#EDE8DF] transition-colors">الرئيسية</button>
            <button onClick={() => setCurrentView('lab')} className="hover:text-[#EDE8DF] transition-colors">المختبر التفاعلي</button>
            <a href="#definition" className="hover:text-[#EDE8DF] transition-colors">المفاهيم</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------
// HOME VIEW
// ---------------------------------------------------------
function HomeView({ onNavigateLab }: { onNavigateLab: () => void }) {
  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* HERO SECTION */}
      <section className="min-h-[85vh] flex flex-col justify-center py-20 relative overflow-hidden">
        {/* Subtle geometric arc background */}
        <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#1C1B19] pointer-events-none opacity-40"></div>
        <div className="absolute -right-20 top-20 w-[400px] h-[400px] rounded-full border border-[#1C1B19] pointer-events-none opacity-30"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-[#C8693B] text-xs font-sans-en uppercase tracking-[0.14em] mb-6">
              <span>RESEARCH MONOGRAPH 01</span>
              <span>·</span>
              <span>BEHAVIORAL MIMICRY</span>
            </div>
            
            <h1 className="text-6xl sm:text-7xl lg:text-[110px] font-editorial tracking-tight leading-[0.95] mb-8 text-[#EDE8DF]">
              Model <span className="italic text-[#C8693B]">Extraction</span>
            </h1>

            <p className="text-xl sm:text-2xl font-arabic-body text-[#EDE8DF] leading-[1.8] max-w-3xl mb-6">
              عملية بناء نموذج ذكاء اصطناعي يتعلم تقليد سلوك نموذج آخر دون الوصول إلى أوزانه الأصلية أو تفاصيل تدريبه.
            </p>

            <p className="text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.8] max-w-2xl mb-12">
              تعتمد العملية على التفاعل مع النموذج المستهدف من خلال واجهة API.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#definition"
                className="px-8 py-4 rounded-2xl bg-[#C8693B] text-[#EDE8DF] font-sans-en font-medium text-sm hover:bg-[#b05a30] transition-colors shadow-lg shadow-[#C8693B]/10 cursor-pointer"
              >
                ابدأ الفهم
              </a>
              <button
                onClick={onNavigateLab}
                className="px-8 py-4 rounded-2xl border border-hairline text-[#EDE8DF] font-sans-en font-medium text-sm hover:bg-[#151412] transition-colors cursor-pointer"
              >
                المختبر التفاعلي
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <div className="p-8 rounded-2xl bg-[#151412] border border-hairline relative">
              <div className="text-[10px] font-sans-en uppercase tracking-[0.14em] text-[#C8693B] mb-3">Key Distinction</div>
              <h3 className="text-lg font-arabic-title font-bold text-[#EDE8DF] mb-3">الوزن مقابل السلوك</h3>
              <p className="text-sm font-arabic-body text-[#A39E93] leading-relaxed mb-6">
                الفرق الجوهري بين امتلاك أوزان النموذج الداخلية وامتلاك القدرة على محاكاة مخرجاته بدقة عبر استعلامات مدروسة.
              </p>
              <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs font-sans-en text-[#6F6A61]">
                <span>BLACK-BOX API</span>
                <span>SYNTHETIC DATA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[10px] font-sans-en tracking-widest uppercase text-[#A39E93]">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#A39E93] to-transparent"></div>
        </div>
      </section>

      {/* SECTION 01 — التعريف */}
      <section id="definition" className="py-32 border-t border-hairline relative">
        <div className="absolute right-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          01
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">01 — التعريف</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              آلية استخراج السلوك والمحاكاة
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Model Extraction</span> هي عملية بناء نموذج ذكاء اصطناعي يتعلم تقليد سلوك نموذج آخر، دون الوصول إلى أوزانه الأصلية أو تفاصيل تدريبه.
              </p>
              <p>
                تعتمد العملية على التفاعل مع النموذج المستهدف من خلال واجهة <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">API</span>.
              </p>
              <p>
                نرسل إليه مدخلات مختلفة، ونحصل على مخرجاته، ثم نجمع هذه الإجابات لتكوين مجموعة بيانات اصطناعية (<span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Synthetic Data</span>) تُستخدم لاحقاً في تدريب نموذج آخر.
              </p>
              <p>
                بمعنى آخر، بدلاً من نسخ النموذج من الداخل، نحاول تعلم الطريقة التي يستجيب بها للمدخلات.
              </p>
              <p>
                وهنا يظهر الفرق بين امتلاك <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Model Weights</span> لنموذج، وامتلاك نموذج آخر يستطيع تقليد جزء من سلوكه.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Diagram Card 1: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414] relative">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 01</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Weights vs. Behavioral Mimicry</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Left Panel */}
                <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex flex-col items-center text-center">
                  <div className="text-xs font-sans-en font-bold text-[#6B6B6B] mb-3">Owning Model Weights</div>
                  <div className="w-24 h-32 rounded-lg bg-[#141414] flex flex-col justify-center items-center gap-2 p-3 shadow-inner my-3">
                    <div className="w-full h-2 bg-[#C8693B] rounded"></div>
                    <div className="w-full h-2 bg-[#D9D9D9] rounded"></div>
                    <div className="w-full h-2 bg-[#D9D9D9] rounded"></div>
                    <div className="w-full h-2 bg-[#C8693B] rounded"></div>
                  </div>
                  <span className="text-xs font-sans-en text-[#6B6B6B]">Internal Architecture Access</span>
                </div>

                {/* Right Panel */}
                <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex flex-col items-center text-center">
                  <div className="text-xs font-sans-en font-bold text-[#6B6B6B] mb-3">Behavioral Mimicry</div>
                  <div className="relative my-3 py-6 px-4 border-2 border-dashed border-[#6B6B6B] rounded-lg w-full flex flex-col items-center">
                    <span className="text-[11px] font-sans-en text-[#6B6B6B] mb-2">Target API Box</span>
                    <div className="w-12 h-12 rounded-lg bg-[#C8693B] text-white flex items-center justify-center font-sans-en font-bold text-xs shadow">
                      Student
                    </div>
                  </div>
                  <span className="text-xs font-sans-en text-[#6B6B6B]">Inputs & Outputs Only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — بنية Teacher–Student */}
      <section id="teacher-student" className="py-32 border-t border-hairline relative">
        <div className="absolute left-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          02
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            {/* Diagram Card 2: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 02</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Teacher–Student Pipeline</span>
              </div>
              <div className="flex flex-col gap-4 items-center">
                <div className="w-full p-4 rounded-xl bg-[#141414] text-white flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm">Teacher Model (API)</span>
                  <span className="text-xs font-sans-en text-[#C8693B]">Source</span>
                </div>
                <div className="text-xs font-sans-en text-[#6B6B6B]">↓ Queries & Responses ↓</div>
                <div className="w-full p-4 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] text-center">
                  <span className="font-sans-en font-bold text-sm text-[#141414]">Synthetic Data Collection</span>
                </div>
                <div className="text-xs font-sans-en text-[#6B6B6B]">↓ Training Set ↓</div>
                <div className="w-full p-4 rounded-xl bg-[#C8693B] text-white flex items-center justify-between shadow">
                  <span className="font-sans-en font-bold text-sm">Student Model</span>
                  <span className="text-xs font-sans-en">Learner</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">02 — البنية</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              بنية Teacher–Student
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                تعتمد عملية <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Model Extraction</span> على بنية تُعرف باسم <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Teacher–Student</span>.
              </p>
              <p>
                يمثل <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Teacher</span> النموذج الأصلي الذي نريد تقليد سلوكه، بينما يمثل <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Student</span> النموذج الذي نريد تدريبه.
              </p>
              <p>
                تبدأ العملية بإرسال مجموعة من الاستعلامات إلى <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Teacher</span> عبر <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">API</span>، ثم جمع الإجابات الناتجة عنها.
              </p>
              <p>
                تُستخدم هذه الإجابات لإنشاء <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Synthetic Data</span>، وهي بيانات اصطناعية تمثل أمثلة على سلوك النموذج المعلّم.
              </p>
              <p>
                بعد ذلك، تُجهّز هذه البيانات لتصبح مجموعة تدريب يستفيد منها <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Student</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — Knowledge Distillation مقابل Black-box */}
      <section className="py-32 border-t border-hairline relative">
        <div className="absolute right-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          03
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">03 — التقطير مقابل الصندوق الأسود</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              Knowledge Distillation vs. Black-box
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                وهنا يجب التمييز بين <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Knowledge Distillation</span> التقليدي و<span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Black-box Knowledge Distillation</span>.
              </p>
              <p>
                ففي بعض طرق التقطير تتوفر <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Soft Targets</span> واحتمالات المخرجات، بينما في حالة <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Black-box</span> قد لا تتوفر سوى الإجابة النهائية التي تسمح بها واجهة <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">API</span>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Diagram Card 3: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 03</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Soft Targets vs. Hard Final Answer</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9]">
                  <div className="text-xs font-sans-en font-bold text-[#141414] mb-3">Soft Targets (Probabilities)</div>
                  <div className="space-y-2 my-4">
                    <div>
                      <div className="flex justify-between text-[11px] font-sans-en text-[#6B6B6B]"><span>Class A</span><span>0.78</span></div>
                      <div className="w-full h-2 bg-[#D9D9D9] rounded mt-1"><div className="w-[78%] h-full bg-[#141414] rounded"></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-sans-en text-[#6B6B6B]"><span>Class B</span><span>0.18</span></div>
                      <div className="w-full h-2 bg-[#D9D9D9] rounded mt-1"><div className="w-[18%] h-full bg-[#6B6B6B] rounded"></div></div>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9]">
                  <div className="text-xs font-sans-en font-bold text-[#141414] mb-3">Black-box Final Answer</div>
                  <div className="my-6 p-4 rounded-lg bg-[#C8693B] text-white text-center font-sans-en font-bold text-sm shadow">
                    "Definitive Output Only"
                  </div>
                  <div className="text-[11px] font-sans-en text-center text-[#6B6B6B]">No Probability Distribution</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — جودة البيانات */}
      <section className="py-32 border-t border-hairline relative">
        <div className="absolute left-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          04
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            {/* Diagram Card 4: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 04</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Active Learning & Filtering Funnel</span>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm text-[#141414]">Active Learning Loop</span>
                  <span className="text-xs font-sans-en text-[#C8693B]">High Uncertainty Selection</span>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm text-[#141414]">Query Diversity Coverage</span>
                  <span className="text-xs font-sans-en text-[#6B6B6B]">Domain Spread</span>
                </div>
                <div className="p-4 rounded-xl bg-[#141414] text-white flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm">Data Filtering & Deduplication</span>
                  <span className="text-xs font-sans-en text-[#C8693B]">Clean Set</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">04 — البيانات</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              جودة البيانات وكفاءة الاستعلام
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                نجاح عملية <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Model Extraction</span> لا يعتمد على عدد الاستعلامات فقط، بل على جودة البيانات وتنوعها.
              </p>
              <p>
                هنا تُستخدم <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Active Learning</span> لاختيار الاستعلامات الأكثر فائدة، بينما تساعد <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Query Diversity</span> على تغطية أنماط مختلفة من المهام والمدخلات.
              </p>
              <p>
                بعد جمع البيانات، تُستخدم <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Data Filtering</span> لاستبعاد الأمثلة الضعيفة، و<span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Deduplication</span> لإزالة البيانات المكررة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — تدريب الـ Student */}
      <section className="py-32 border-t border-hairline relative">
        <div className="absolute right-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          05
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">05 — التدريب</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              دورات التدريب وتحديث الأوزان
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                بعد تجهيز مجموعة التدريب، يبدأ تدريب <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Student</span> باستخدام أساليب التعلم المعتادة.
              </p>
              <p>
                يتعلم النموذج توقع <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Next Token</span>، ويُحسب الفرق بين مخرجاته والبيانات المستهدفة باستخدام <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Loss Function</span>.
              </p>
              <p>
                ثم تُستخدم <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Backpropagation</span> لحساب التدرجات، و<span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Gradient Descent</span> لتحديث <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Model Weights</span> وتقليل الخطأ.
              </p>
              <p>
                والهدف هو تحسين قدرة <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Student</span> على تقليد مخرجات <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Teacher</span>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Diagram Card 5: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 05</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Forward Pass & Gradient Descent</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-[#F7F7F7] border border-[#D9D9D9] text-xs font-sans-en font-semibold">1. Forward Pass</div>
                  <div className="p-3 rounded-lg bg-[#F7F7F7] border border-[#D9D9D9] text-xs font-sans-en font-semibold">2. Loss Calculation</div>
                  <div className="p-3 rounded-lg bg-[#F7F7F7] border border-[#D9D9D9] text-xs font-sans-en font-semibold">3. Backpropagation</div>
                  <div className="p-3 rounded-lg bg-[#C8693B] text-white text-xs font-sans-en font-semibold shadow">4. Gradient Descent</div>
                </div>
                <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex flex-col items-center justify-center h-48">
                  <div className="text-xs font-sans-en font-bold text-[#6B6B6B] mb-4">Loss Curve Minimization</div>
                  <svg className="w-full h-24" viewBox="0 0 100 50">
                    <path d="M 5 45 Q 30 40 50 25 T 95 10" fill="none" stroke="#C8693B" strokeWidth="3" />
                  </svg>
                  <span className="text-[10px] font-sans-en text-[#6B6B6B] mt-2">Steps → Minimized Error</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — الحدود الواقعية */}
      <section className="py-32 border-t border-hairline relative">
        <div className="absolute left-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          06
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            {/* Diagram Card 6: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 06</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Behavioral Overlap vs. True Weights</span>
              </div>
              <div className="flex flex-col items-center justify-center p-8">
                <div className="relative w-64 h-32 flex items-center justify-center">
                  <div className="absolute left-4 w-32 h-32 rounded-full bg-[#141414]/10 border-2 border-[#141414] flex items-center justify-center">
                    <span className="text-xs font-sans-en font-bold text-[#141414]">Teacher</span>
                  </div>
                  <div className="absolute right-4 w-32 h-32 rounded-full bg-[#C8693B]/20 border-2 border-[#C8693B] flex items-center justify-center">
                    <span className="text-xs font-sans-en font-bold text-[#C8693B]">Student</span>
                  </div>
                </div>
                <div className="text-center mt-6">
                  <span className="text-xs font-sans-en font-bold text-[#141414] block">Partial Behavioral Similarity</span>
                  <span className="text-[11px] font-sans-en text-[#6B6B6B]">Unmatched: Weights, Architecture, Knowledge</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">06 — الحدود</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              الحدود الواقعية للاستخراج
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                الوصول إلى تشابه سلوكي مع نموذج أصلي لا يعني استعادة نموذجه الداخلي.
              </p>
              <p>
                فقد يتعلم <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Student</span> تقليد أداء <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Teacher</span> في مهام محددة، لكنه لا يمتلك بالضرورة نفس <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Model Weights</span> أو البنية المعمارية أو المعرفة الكاملة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — الأبحاث والدفاعات */}
      <section id="defense" className="py-32 border-t border-hairline relative">
        <div className="absolute right-6 top-20 text-[160px] lg:text-[220px] font-editorial font-bold text-[#1C1B19] select-none pointer-events-none z-0">
          07
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-sans-en uppercase tracking-[0.14em] text-[#C8693B]">07 — الأبحاث والدفاعات</div>
            <h2 className="text-3xl sm:text-4xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
              الأبحاث الأكاديمية وآليات الدفاع
            </h2>
            <div className="space-y-4 text-base sm:text-lg font-arabic-body text-[#A39E93] leading-[1.9]">
              <p>
                درست أبحاث مثل <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Stealing Machine Learning Models via Prediction APIs</span> المنشورة عام 2016، و<span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Knockoff Nets</span> المنشورة عام 2019، إمكانية استخراج وظائف نماذج من خلال واجهات التنبؤ.
              </p>
              <p>
                لكن هذه النتائج لا تعني إمكانية إعادة إنتاج نموذج لغوي ضخم بالكامل من خلال <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">API</span>. وتختلف النتائج بحسب نوع النموذج، وجودة الاستعلامات، وحجم البيانات، وقدرة النموذج الطالب.
              </p>
              <p>
                في المقابل، يمكن لمقدمي الخدمات استخدام <span className="font-sans-en font-semibold text-[#EDE8DF] border-b border-[#C8693B] pb-0.5">Rate Limiting</span>، ومراقبة أنماط الاستعلامات غير الطبيعية، وتقييد المخرجات للحد من محاولات الاستخراج.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Diagram Card 7: Pure White */}
            <div className="bg-white rounded-2xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#141414]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D9D9D9]">
                <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Diagram 07</span>
                <span className="text-xs font-sans-en text-[#6B6B6B]">Defense Gate Architecture</span>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm text-[#141414]">Rate Limiting</span>
                  <span className="text-xs font-sans-en text-[#C8693B]">Throttling</span>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm text-[#141414]">Query Monitoring</span>
                  <span className="text-xs font-sans-en text-[#6B6B6B]">Pattern Detection</span>
                </div>
                <div className="p-4 rounded-xl bg-[#141414] text-white flex items-center justify-between">
                  <span className="font-sans-en font-bold text-sm">Output Restriction</span>
                  <span className="text-xs font-sans-en text-[#C8693B]">Secure Gate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 border-t border-hairline text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-8">
          <h2 className="text-4xl sm:text-5xl font-arabic-title font-bold text-[#EDE8DF] leading-tight">
            استكشف التجربة الحية في المختبر التفاعلي
          </h2>
          <p className="text-lg font-arabic-body text-[#A39E93] max-w-2xl mx-auto">
            قم بتجربة محاكاة الاستعلامات، واختيار البيانات النشطة، وتدريب نموذج الطالب مباشرة بطريقة رياضية دقيقة.
          </p>
          <button
            onClick={onNavigateLab}
            className="px-10 py-5 rounded-2xl bg-[#C8693B] text-[#EDE8DF] font-sans-en font-medium text-base hover:bg-[#b05a30] transition-colors shadow-xl shadow-[#C8693B]/20 cursor-pointer inline-flex items-center gap-3"
          >
            <span>انتقل إلى المختبر التفاعلي</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------
// LAB VIEW (المختبر التفاعلي)
// ---------------------------------------------------------
function LabView({ activeTab, setActiveTab }: { activeTab: number; setActiveTab: (n: number) => void }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Lab Header */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 text-[#C8693B] text-xs font-sans-en uppercase tracking-[0.14em] mb-4">
          <span>INTERACTIVE WORKBENCH</span>
          <span>·</span>
          <span>MATH & BEHAVIORAL SIMULATION</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-editorial tracking-tight mb-6 text-[#EDE8DF]">
          المختبر <span className="italic text-[#C8693B]">التفاعلي</span>
        </h1>
        <p className="text-lg font-arabic-body text-[#A39E93] max-w-2xl">
          أربع وحدات دقيقة تتيح لك استكشاف ديناميكيات استخراج النماذج، اختيار العينات النشطة، حساب الانحدار والتدرج، ومقارنة سلوك المعلم والطالب.
        </p>
      </div>

      {/* Module Selector Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <button
          onClick={() => setActiveTab(1)}
          className={`p-6 rounded-2xl border text-right transition-all cursor-pointer ${
            activeTab === 1 
              ? 'bg-[#151412] border-[#C8693B] shadow-lg shadow-[#C8693B]/5' 
              : 'bg-[#151412]/50 border-hairline hover:border-[#A39E93]/40'
          }`}
        >
          <div className="text-xs font-sans-en text-[#C8693B] mb-2 uppercase tracking-wider">Module 01</div>
          <div className="font-arabic-title font-bold text-base text-[#EDE8DF]">محاكاة الاستعلامات</div>
        </button>

        <button
          onClick={() => setActiveTab(2)}
          className={`p-6 rounded-2xl border text-right transition-all cursor-pointer ${
            activeTab === 2 
              ? 'bg-[#151412] border-[#C8693B] shadow-lg shadow-[#C8693B]/5' 
              : 'bg-[#151412]/50 border-hairline hover:border-[#A39E93]/40'
          }`}
        >
          <div className="text-xs font-sans-en text-[#C8693B] mb-2 uppercase tracking-wider">Module 02</div>
          <div className="font-arabic-title font-bold text-base text-[#EDE8DF]">التعلم النشط</div>
        </button>

        <button
          onClick={() => setActiveTab(3)}
          className={`p-6 rounded-2xl border text-right transition-all cursor-pointer ${
            activeTab === 3 
              ? 'bg-[#151412] border-[#C8693B] shadow-lg shadow-[#C8693B]/5' 
              : 'bg-[#151412]/50 border-hairline hover:border-[#A39E93]/40'
          }`}
        >
          <div className="text-xs font-sans-en text-[#C8693B] mb-2 uppercase tracking-wider">Module 03</div>
          <div className="font-arabic-title font-bold text-base text-[#EDE8DF]">دورة التدريب</div>
        </button>

        <button
          onClick={() => setActiveTab(4)}
          className={`p-6 rounded-2xl border text-right transition-all cursor-pointer ${
            activeTab === 4 
              ? 'bg-[#151412] border-[#C8693B] shadow-lg shadow-[#C8693B]/5' 
              : 'bg-[#151412]/50 border-hairline hover:border-[#A39E93]/40'
          }`}
        >
          <div className="text-xs font-sans-en text-[#C8693B] mb-2 uppercase tracking-wider">Module 04</div>
          <div className="font-arabic-title font-bold text-base text-[#EDE8DF]">المعلم مقابل الطالب</div>
        </button>
      </div>

      {/* Module Content Display */}
      <div className="bg-[#151412] border border-hairline rounded-3xl p-8 lg:p-12">
        {activeTab === 1 && <QuerySimulationModule />}
        {activeTab === 2 && <ActiveLearningModule />}
        {activeTab === 3 && <TrainingLoopModule />}
        {activeTab === 4 && <TeacherStudentModule />}
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// MODULE 1: Query Simulation
// ---------------------------------------------------------
function QuerySimulationModule() {
  const [selectedPrompt, setSelectedPrompt] = useState(0);
  const [dataset, setDataset] = useState<Array<{ id: number; input: string; output: string; timestamp: string }>>([
    { id: 1, input: "ما عاصمة فرنسا؟", output: "عاصمة فرنسا هي باريس.", timestamp: "10:04:12" },
    { id: 2, input: "اشرح قانون نيوتن الثاني.", output: "قانون نيوتن الثاني ينص على أن القوة تساوي الكتلة مضروبة في التسارع (F = ma).", timestamp: "10:04:18" }
  ]);

  const samplePrompts = [
    { input: "ما عاصمة فرنسا؟", output: "عاصمة فرنسا هي باريس." },
    { input: "اشرح قانون نيوتن الثاني.", output: "قانون نيوتن الثاني ينص على أن القوة تساوي الكتلة مضروبة في التسارع (F = ma)." },
    { input: "ما هي سرعة الضوء في الفراغ؟", output: "سرعة الضوء في الفراغ تقارب 299,792 كيلومتر في الثانية." },
    { input: "اكتب معادلة الانشطار النووي.", output: "الانشطار النووي يتحول فيه جزء من الكتلة إلى طاقة حسب معادلة أينشتاين (E = mc²)." }
  ];

  const handleQueryTeacher = () => {
    const current = samplePrompts[selectedPrompt];
    // Check if already in dataset
    if (!dataset.some(d => d.input === current.input)) {
      setDataset([
        { 
          id: dataset.length + 1, 
          input: current.input, 
          output: current.output, 
          timestamp: new Date().toLocaleTimeString() 
        },
        ...dataset
      ]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-sans-en text-[#C8693B] uppercase tracking-wider mb-2">Module 01 — Query Simulation</div>
        <h2 className="text-2xl sm:text-3xl font-arabic-title font-bold text-[#EDE8DF] mb-3">
          إرسال الاستعلامات وجمع بيانات التدريب الاصطناعية
        </h2>
        <p className="text-sm sm:text-base font-arabic-body text-[#A39E93]">
          اختر من المدخلات التجريبية وأرسلها إلى النموذج المعلم عبر API الوهمي لجمع مخرجاته وتكوين مجموعة بيانات اصطناعية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#0D0C0B] border border-hairline space-y-4">
            <label className="block text-xs font-sans-en text-[#A39E93] uppercase tracking-wider">Select Prompt Query</label>
            <select
              value={selectedPrompt}
              onChange={(e) => setSelectedPrompt(Number(e.target.value))}
              className="w-full bg-[#151412] border border-hairline rounded-xl p-3 text-sm text-[#EDE8DF] font-arabic-body focus:outline-none focus:border-[#C8693B]"
            >
              {samplePrompts.map((p, idx) => (
                <option key={idx} value={idx}>{p.input}</option>
              ))}
            </select>

            <button
              onClick={handleQueryTeacher}
              className="w-full py-3.5 px-6 rounded-xl bg-[#C8693B] text-[#EDE8DF] text-xs font-sans-en font-medium hover:bg-[#b05a30] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <Zap className="w-4 h-4" />
              <span>استعلام النموذج المعلم (Teacher API)</span>
            </button>
          </div>
        </div>

        {/* Synthetic Data Table (White Card) */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-6 shadow-xl text-[#141414]">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#D9D9D9]">
              <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Synthetic Dataset</span>
              <span className="text-xs font-sans-en text-[#6B6B6B]">Total Records: {dataset.length}</span>
            </div>
            
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
              {dataset.map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] space-y-2">
                  <div className="flex justify-between text-[11px] font-sans-en text-[#6B6B6B]">
                    <span>Record #{item.id}</span>
                    <span>{item.timestamp}</span>
                  </div>
                  <div className="text-xs font-arabic-body font-semibold text-[#141414]">المدخل: {item.input}</div>
                  <div className="text-xs font-arabic-body text-[#6B6B6B]">المخرج (Teacher Response): {item.output}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// MODULE 2: Active Learning Selector
// ---------------------------------------------------------
function ActiveLearningModule() {
  const [points, setPoints] = useState([
    { id: 1, x: 20, y: 30, selected: true, uncertainty: 0.1 },
    { id: 2, x: 45, y: 25, selected: false, uncertainty: 0.9 },
    { id: 3, x: 70, y: 80, selected: false, uncertainty: 0.85 },
    { id: 4, x: 30, y: 70, selected: true, uncertainty: 0.2 },
    { id: 5, x: 60, y: 50, selected: false, uncertainty: 0.95 },
  ]);

  const togglePoint = (id: number) => {
    setPoints(points.map(p => p.id === id ? { ...p, selected: !p.selected } : p));
  };

  const selectedCount = points.filter(p => p.selected).length;
  const coverageScore = Math.min(100, selectedCount * 25 + 20);

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-sans-en text-[#C8693B] uppercase tracking-wider mb-2">Module 02 — Active Learning</div>
        <h2 className="text-2xl sm:text-3xl font-arabic-title font-bold text-[#EDE8DF] mb-3">
          اختيار العينات الأكثر عدم يقين (Active Learning)
        </h2>
        <p className="text-sm sm:text-base font-arabic-body text-[#A39E93]">
          انقر على النقاط في فضاء المدخلات لاختيار الاستعلامات ذات نسبة عدم اليقين الأعلى لرفع كفاءة الاستخراج بأقل عدد من الاستعلامات.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Plane (White Card) */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl p-8 shadow-xl text-[#141414] relative h-[320px] flex items-center justify-center">
            <div className="absolute top-4 left-4 text-[11px] font-sans-en text-[#6B6B6B]">Query Space (Uncertainty Map)</div>
            
            {/* Grid background */}
            <div className="absolute inset-8 border border-[#D9D9D9] grid grid-cols-4 grid-rows-4 opacity-40 pointer-events-none"></div>

            {/* Points */}
            <div className="relative w-full h-full">
              {points.map((p) => (
                <button
                  key={p.id}
                  onClick={() => togglePoint(p.id)}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-sans-en font-bold transition-transform cursor-pointer ${
                    p.selected 
                      ? 'bg-[#C8693B] text-white scale-110 shadow-md' 
                      : 'bg-[#D9D9D9] text-[#141414] hover:bg-[#6B6B6B] hover:text-white'
                  }`}
                  title={`Uncertainty: ${p.uncertainty}`}
                >
                  {p.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-[#0D0C0B] border border-hairline space-y-4">
            <div className="text-xs font-sans-en text-[#A39E93] uppercase tracking-wider">Active Metrics</div>
            <div className="flex justify-between text-sm font-sans-en">
              <span className="text-[#A39E93]">Selected Queries:</span>
              <span className="text-[#EDE8DF] font-bold">{selectedCount} / {points.length}</span>
            </div>
            <div className="flex justify-between text-sm font-sans-en">
              <span className="text-[#A39E93]">Domain Coverage:</span>
              <span className="text-[#C8693B] font-bold">{coverageScore}%</span>
            </div>
            <div className="w-full bg-[#151412] h-2 rounded-full overflow-hidden">
              <div className="bg-[#C8693B] h-full transition-all duration-300" style={{ width: `${coverageScore}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// MODULE 3: Training Loop
// ---------------------------------------------------------
function TrainingLoopModule() {
  const [stepCount, setStepCount] = useState(0);
  const [loss, setLoss] = useState(2.45);
  const [weights, setWeights] = useState({ w: 0.2, b: 0.1 });

  const runStep = () => {
    if (stepCount >= 10) return;
    const newStep = stepCount + 1;
    const newLoss = Math.max(0.05, Number((loss * 0.75).toFixed(3)));
    const newW = Number((weights.w + 0.18).toFixed(2));
    const newB = Number((weights.b + 0.08).toFixed(2));
    setStepCount(newStep);
    setLoss(newLoss);
    setWeights({ w: newW, b: newB });
  };

  const resetTraining = () => {
    setStepCount(0);
    setLoss(2.45);
    setWeights({ w: 0.2, b: 0.1 });
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-sans-en text-[#C8693B] uppercase tracking-wider mb-2">Module 03 — Training Loop</div>
        <h2 className="text-2xl sm:text-3xl font-arabic-title font-bold text-[#EDE8DF] mb-3">
          دورة التدريب وحساب التدرج (Gradient Descent)
        </h2>
        <p className="text-sm sm:text-base font-arabic-body text-[#A39E93]">
          شغل خطوات التدريب لمراقبة انخفاض دالة الخسارة (Loss Function) وتحديث أوزان نموذج الطالب تدريجياً.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#0D0C0B] border border-hairline space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-xs font-sans-en text-[#A39E93]">Training Iteration:</span>
              <span className="text-sm font-sans-en font-bold text-[#EDE8DF]">{stepCount} / 10</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-sans-en text-[#A39E93]">Current Loss:</span>
              <span className="text-sm font-sans-en font-bold text-[#C8693B]">{loss}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-sans-en text-[#A39E93]">Model Weights (w, b):</span>
              <span className="text-sm font-sans-en text-[#EDE8DF]">w={weights.w}, b={weights.b}</span>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={runStep}
                disabled={stepCount >= 10}
                className="flex-1 py-3 px-4 rounded-xl bg-[#C8693B] text-[#EDE8DF] text-xs font-sans-en font-medium hover:bg-[#b05a30] transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5" />
                <span>تنفيذ خطوة (Step)</span>
              </button>
              <button
                onClick={resetTraining}
                className="py-3 px-4 rounded-xl border border-hairline text-[#EDE8DF] text-xs font-sans-en hover:bg-[#151412] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* White Card Loss Visualization */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-8 shadow-xl text-[#141414]">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D9D9D9]">
              <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Loss Minimization Curve</span>
              <span className="text-xs font-sans-en text-[#6B6B6B]">Backpropagation & SGD</span>
            </div>
            
            <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] flex flex-col items-center justify-center h-48">
              <div className="w-full h-24 flex items-end justify-between px-6 gap-2">
                {[2.45, 1.85, 1.35, 0.98, 0.72, 0.52, 0.38, 0.25, 0.15, 0.08].map((val, idx) => {
                  const heightPct = Math.min(100, (val / 2.5) * 100);
                  const active = idx < stepCount;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <div 
                        className={`w-full rounded-t transition-all duration-300 ${active ? 'bg-[#C8693B]' : 'bg-[#D9D9D9]'}`}
                        style={{ height: `${heightPct}%` }}
                      ></div>
                      <span className="text-[9px] font-sans-en text-[#6B6B6B]">{idx+1}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// MODULE 4: Teacher vs Student
// ---------------------------------------------------------
function TeacherStudentModule() {
  const [trainingAmount, setTrainingAmount] = useState(65);

  const teacherResponse = "الذكاء الاصطناعي التوليدي يعتمد على نماذج اللغة الكبيرة المعمارية لتحليل النصوص وتوليد استجابات سياقية دقيقة.";
  
  // Student response degrades or improves based on training amount
  let studentResponse = "";
  if (trainingAmount < 30) {
    studentResponse = "الذكاء الاصطناعي... نصوص سياق...";
  } else if (trainingAmount < 70) {
    studentResponse = "الذكاء الاصطناعي التوليدي يعتمد على نماذج اللغة الكبيرة لتحليل النصوص وتوليد استجابات.";
  } else {
    studentResponse = "الذكاء الاصطناعي التوليدي يعتمد على نماذج اللغة الكبيرة المعمارية لتحليل النصوص وتوليد استجابات سياقية دقيقة.";
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-sans-en text-[#C8693B] uppercase tracking-wider mb-2">Module 04 — Teacher vs Student</div>
        <h2 className="text-2xl sm:text-3xl font-arabic-title font-bold text-[#EDE8DF] mb-3">
          مقارنة مخرجات المعلم والطالب عبر مستوى التدريب
        </h2>
        <p className="text-sm sm:text-base font-arabic-body text-[#A39E93]">
          حرك مؤشر التدريب لملاحظة كيف يقترب نموذج الطالب من دقة المعلم في النطاق المدرب، مع احتمال قصور في البيانات الخارجية.
        </p>
      </div>

      <div className="space-y-6">
        {/* Slider Control */}
        <div className="p-6 rounded-2xl bg-[#0D0C0B] border border-hairline space-y-4 max-w-xl">
          <div className="flex justify-between items-center text-sm font-sans-en">
            <span className="text-[#A39E93]">Training Progress (Data Volume):</span>
            <span className="text-[#C8693B] font-bold">{trainingAmount}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={trainingAmount}
            onChange={(e) => setTrainingAmount(Number(e.target.value))}
            className="w-full accent-[#C8693B] cursor-pointer"
          />
        </div>

        {/* Side-by-Side Comparison (White Card) */}
        <div className="bg-white rounded-2xl p-8 shadow-xl text-[#141414]">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D9D9D9]">
            <span className="text-xs font-sans-en font-bold uppercase tracking-widest text-[#C8693B]">Behavioral Output Comparison</span>
            <span className="text-xs font-sans-en text-[#6B6B6B]">Similarity Match: {trainingAmount}%</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] space-y-3">
              <div className="text-xs font-sans-en font-bold text-[#141414]">Teacher Model Output (Target)</div>
              <p className="text-sm font-arabic-body text-[#141414] leading-relaxed">{teacherResponse}</p>
            </div>

            <div className="p-6 rounded-xl bg-[#F7F7F7] border border-[#D9D9D9] space-y-3">
              <div className="text-xs font-sans-en font-bold text-[#C8693B]">Student Model Output (Mimicry)</div>
              <p className="text-sm font-arabic-body text-[#141414] leading-relaxed">{studentResponse}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
