
import React, { useState } from 'react';
import { UserProfile, RecommendationResult, SkillLevel, Terrain, FootShape, FootWidth, HeelVolume, InstepHeight, FitPreference, ClosureSystem } from './types';
import { STEPS, INITIAL_PROFILE, FOOT_SHAPES } from './constants';
import StepIndicator from './components/StepIndicator';
import Results from './components/Results';
import { getShoeRecommendations } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => setStep(prev => Math.min(prev + 1, STEPS.length - 1));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 0));

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getShoeRecommendations(profile);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6 text-stone-900">
            <h2 className="text-2xl font-bold text-stone-800">What's your experience level?</h2>
            <div className="grid grid-cols-1 gap-4">
              {(['Beginner', 'Intermediate', 'Advanced/Elite'] as SkillLevel[]).map(level => (
                <button
                  key={level}
                  onClick={() => { updateProfile({ skillLevel: level }); handleNext(); }}
                  className={`p-6 rounded-2xl text-left border-2 transition-all ${profile.skillLevel === level ? 'border-orange-600 bg-orange-50 ring-2 ring-orange-200' : 'border-stone-100 bg-white hover:border-stone-300'}`}
                >
                  <div className="font-bold text-lg text-stone-900">{level}</div>
                  <div className="text-sm text-stone-500">
                    {level === 'Beginner' && 'Focusing on fundamentals, comfort, and footwork technique.'}
                    {level === 'Intermediate' && 'Climbing multiple times a week, pushing harder grades.'}
                    {level === 'Advanced/Elite' && 'Precise footwork, aggressive downturn, specific projects.'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-stone-800">Primary climbing terrain?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['Bouldering', 'Sport Climbing', 'Traditional/Crack', 'Indoor Gym'] as Terrain[]).map(t => (
                <button
                  key={t}
                  onClick={() => { updateProfile({ primaryTerrain: t }); handleNext(); }}
                  className={`p-6 rounded-2xl text-center border-2 transition-all ${profile.primaryTerrain === t ? 'border-orange-600 bg-orange-50 ring-2 ring-orange-200' : 'border-stone-100 bg-white hover:border-stone-300'}`}
                >
                  <div className="font-bold text-stone-900">{t}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 text-stone-900">
            <h2 className="text-2xl font-bold text-stone-800">What's your foot shape?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(Object.keys(FOOT_SHAPES) as FootShape[]).map(shape => (
                <button
                  key={shape}
                  onClick={() => { updateProfile({ footShape: shape }); handleNext(); }}
                  className={`flex flex-col rounded-2xl border-2 overflow-hidden transition-all ${profile.footShape === shape ? 'border-orange-600 bg-orange-50 ring-2 ring-orange-200' : 'border-stone-100 bg-white hover:border-stone-300'}`}
                >
                  <div className="h-40 bg-stone-200 relative">
                     <img src={FOOT_SHAPES[shape].image} alt={shape} className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80" />
                     <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                     <div className="absolute bottom-3 left-4 text-white font-bold">{shape}</div>
                  </div>
                  <div className="p-4 text-xs text-stone-500 leading-snug text-left">
                    {FOOT_SHAPES[shape].description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-stone-800">Foot Volume Details</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">Width</label>
                <div className="flex gap-2">
                  {(['Narrow', 'Average', 'Wide'] as FootWidth[]).map(w => (
                    <button
                      key={w}
                      onClick={() => updateProfile({ footWidth: w })}
                      className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${profile.footWidth === w ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'}`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">Heel Volume</label>
                <div className="flex gap-2">
                  {(['Low', 'Average', 'High'] as HeelVolume[]).map(hv => (
                    <button
                      key={hv}
                      onClick={() => updateProfile({ heelVolume: hv })}
                      className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${profile.heelVolume === hv ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'}`}
                    >
                      {hv}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">Instep Height</label>
                <div className="flex gap-2">
                  {(['Low', 'Normal', 'High'] as InstepHeight[]).map(ih => (
                    <button
                      key={ih}
                      onClick={() => updateProfile({ instepHeight: ih })}
                      className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${profile.instepHeight === ih ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'}`}
                    >
                      {ih}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button onClick={handleNext} className="w-full py-4 bg-orange-600 text-white rounded-xl font-bold shadow-lg hover:bg-orange-700 transition-colors">Continue</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-stone-800">Fit & Closure</h2>
            <div className="space-y-6">
               <div>
                <label className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">Street Size (EU Sizing)</label>
                <input 
                  type="number" 
                  step="0.5"
                  value={profile.streetSize}
                  onChange={(e) => updateProfile({ streetSize: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-orange-500 outline-none font-bold text-stone-900"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">Fit Preference</label>
                <div className="flex flex-col gap-2">
                  {(['Comfortable', 'Performance (Tight)', 'Aggressive (Downsized)'] as FitPreference[]).map(pref => (
                    <button
                      key={pref}
                      onClick={() => updateProfile({ fitPreference: pref })}
                      className={`py-3 px-4 rounded-xl border-2 font-bold text-left transition-all ${profile.fitPreference === pref ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'}`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">Closure Style</label>
                <div className="flex gap-2">
                  {(['Velcro', 'Laces', 'Slipper'] as ClosureSystem[]).map(sys => (
                    <button
                      key={sys}
                      onClick={() => updateProfile({ closureSystem: sys })}
                      className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${profile.closureSystem === sys ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'}`}
                    >
                      {sys}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button onClick={handleNext} className="w-full py-4 bg-orange-600 text-white rounded-xl font-bold shadow-lg hover:bg-orange-700 transition-colors">Finalize Profile</button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-stone-800">Review Your Profile</h2>
            <div className="bg-stone-900 rounded-2xl p-6 border border-stone-800 grid grid-cols-2 gap-y-4 gap-x-8 text-sm text-white">
              <div><span className="text-stone-400 font-bold block mb-1">EXPERIENCE</span> {profile.skillLevel}</div>
              <div><span className="text-stone-400 font-bold block mb-1">TERRAIN</span> {profile.primaryTerrain}</div>
              <div><span className="text-stone-400 font-bold block mb-1">SHAPE</span> {profile.footShape}</div>
              <div><span className="text-stone-400 font-bold block mb-1">WIDTH</span> {profile.footWidth}</div>
              <div><span className="text-stone-400 font-bold block mb-1">HEEL</span> {profile.heelVolume}</div>
              <div><span className="text-stone-400 font-bold block mb-1">INSTEP</span> {profile.instepHeight}</div>
              <div><span className="text-stone-400 font-bold block mb-1">STREET SIZE</span> EU {profile.streetSize}</div>
              <div><span className="text-stone-400 font-bold block mb-1">CLOSURE</span> {profile.closureSystem}</div>
              <div className="col-span-2"><span className="text-stone-400 font-bold block mb-1">FIT PREFERENCE</span> {profile.fitPreference}</div>
            </div>
            <button 
              onClick={handleSubmit} 
              className="w-full py-4 bg-orange-600 text-white rounded-xl font-bold shadow-xl hover:bg-orange-700 transition-all flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Get My Recommendations
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  if (result) {
    return (
      <div className="min-h-screen bg-stone-100 p-4 sm:p-8">
        <Results result={result} onReset={() => { setResult(null); setStep(0); }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-stone-50 font-sans p-4">
      {/* Header */}
      <header className="w-full max-w-4xl py-8 flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-orange-600 w-10 h-10 rounded-lg flex items-center justify-center transform rotate-12 shadow-lg">
             <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-white"><path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z" /></svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tighter leading-none text-stone-900">BETASIZER</h1>
            <p className="text-[10px] uppercase font-bold text-orange-600 tracking-widest mt-1">Climbing Shoe Guru</p>
          </div>
        </div>
        <div className="hidden sm:block text-right">
           <p className="text-xs font-bold text-stone-400">POWERED BY GEMINI SEARCH</p>
        </div>
      </header>

      {/* Main Form Area */}
      <main className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-100 relative">
        {loading && (
          <div className="absolute inset-0 bg-stone-900/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center text-white">
            <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h3 className="text-2xl font-bold mb-2">Analyzing Modern Market Trends...</h3>
            <p className="text-stone-400 max-w-xs mx-auto italic">"Our AI is scouring the web for the latest models from La Sportiva, Scarpa, and Evolv to find your perfect match."</p>
          </div>
        )}

        <div className="p-8 sm:p-12">
          <StepIndicator currentStep={step} />
          
          <div className="min-h-[400px]">
            {renderStep()}
          </div>

          <div className="mt-12 flex justify-between items-center border-t border-stone-100 pt-8">
            <button 
              onClick={handleBack}
              disabled={step === 0}
              className={`text-sm font-bold flex items-center gap-1 transition-opacity ${step === 0 ? 'opacity-0 pointer-events-none' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Back
            </button>
            <div className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">
               Step {step + 1} of {STEPS.length}
            </div>
            {step < STEPS.length - 1 ? (
              <button 
                onClick={handleNext}
                className="text-sm font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                Skip
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            ) : <div className="w-10"></div>}
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 font-medium">
              {error}
            </div>
          )}
        </div>
      </main>

      <footer className="mt-12 text-stone-400 text-xs text-center max-w-md pb-12">
        <p className="mb-2 uppercase font-bold tracking-widest">A Sizing Beta Notice</p>
        <p>BetaSizer provides AI-driven advice based on community data. Climbing shoes are highly subjective. We always recommend trying shoes on at your local shop when possible.</p>
      </footer>
    </div>
  );
};

export default App;
