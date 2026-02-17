
import React from 'react';
import { STEPS } from '../constants';

interface StepIndicatorProps {
  currentStep: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-stone-200 -z-10 transform -translate-y-1/2"></div>
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-orange-600 -z-10 transition-all duration-300 transform -translate-y-1/2"
          style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
        ></div>
        
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-sm
                ${index <= currentStep 
                  ? 'bg-orange-600 border-orange-600 text-white' 
                  : 'bg-white border-stone-200 text-stone-400'}`}
            >
              {index + 1}
            </div>
            <span className={`text-[10px] uppercase tracking-wider mt-2 font-bold hidden sm:block
              ${index <= currentStep ? 'text-orange-700' : 'text-stone-400'}`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;
