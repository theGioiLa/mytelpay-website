import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const phoneFrame = '/assets/images/phone-frame.png';

type Step = {
  no: number;
  text: string;
  textMm: string;
  image: string;
};

type SliderProps = {
  title: string;
  titleMm: string;
  steps: Step[];
};

export function Slider({ title, titleMm, steps }: SliderProps) {
  const { i18n } = useTranslation();
  const [selected, setSelected] = useState<Step>(steps[0]);
  const [imgKey, setImgKey] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const touchStartX = useRef(0);
  const currentLang = i18n.language;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextStep();
      else prevStep();
    }
  };

  const selectItem = (step: Step) => {
    if (step.no !== selected.no) {
      const fromIdx = steps.findIndex((s) => selected.no === s.no);
      const toIdx = steps.findIndex((s) => step.no === s.no);
      setDirection(toIdx > fromIdx ? 'right' : 'left');
      setImgKey((k) => k + 1);
      setSelected(step);
    }
  };

  const nextStep = () => {
    const idx = steps.findIndex((s) => selected.no === s.no);
    const next = idx + 1 >= steps.length ? steps[0] : steps[idx + 1];
    setDirection('right');
    setImgKey((k) => k + 1);
    setSelected(next);
  };

  const prevStep = () => {
    const idx = steps.findIndex((s) => selected.no === s.no);
    const prev = idx <= 0 ? steps[steps.length - 1] : steps[idx - 1];
    setDirection('left');
    setImgKey((k) => k + 1);
    setSelected(prev);
  };

  const slideClass = direction === 'right' ? 'slide-in-from-right-1/4' : 'slide-in-from-left-1/4';

  const navBtn = (onClick: () => void, icon: 'prev' | 'next') => (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md hover:bg-gray-100 hover:scale-110 transition-all duration-200"
    >
      {icon === 'prev' ? (
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      ) : (
        <ChevronRight className="w-5 h-5 text-gray-700" />
      )}
    </button>
  );

  const phoneSlot = (
    <div
      className="relative"
      style={{ width: 200, height: 406 }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        key={imgKey}
        className={`animate-in ${slideClass} duration-300`}
      >
        <img
          src={selected.image}
          alt=""
          className="w-[200px] h-[406px] rounded-[30px] object-cover"
        />
        <img
          src={phoneFrame}
          alt=""
          className="w-[200px] h-[406px] absolute top-0 pointer-events-none"
        />
      </div>
    </div>
  );

  const stepIndicator = (
    <div className="flex items-center justify-center space-x-1.5 mt-3">
      {steps.map((s) => (
        <button
          key={s.no}
          onClick={() => selectItem(s)}
          className={`rounded-full transition-all duration-300 ${
            s.no === selected.no
              ? 'w-6 h-2 bg-primary'
              : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
          }`}
        />
      ))}
    </div>
  );

  const phoneSlotMobile = (
    <div
      className="relative w-[233px] max-w-[270px] h-[463px]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        key={imgKey}
        className={`animate-in ${slideClass} duration-300`}
      >
        <img
          src={selected.image}
          alt=""
          className="w-[233px] max-w-[270px] h-[463px] rounded-[30px] object-cover"
        />
        <img
          src={phoneFrame}
          alt=""
          className="w-[233px] max-w-[270px] h-[463px] absolute top-0 pointer-events-none"
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block">
        <div className="flex space-x-12">
          <div className="flex items-center space-x-1">
            {navBtn(prevStep, 'prev')}
            <div>
              {phoneSlot}
              {stepIndicator}
            </div>
            {navBtn(nextStep, 'next')}
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-lg font-semibold text-gray-900">
              {currentLang === 'en' ? title : titleMm}
            </h4>
            <div className="mt-5 space-y-2">
              {steps.map((step) => {
                const isActive = selected.no === step.no;
                return (
                  <button
                    key={step.no}
                    onClick={() => selectItem(step)}
                    className={`flex items-center space-x-4 w-full text-left p-2.5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-[var(--primary-soft)]/60 shadow-sm'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div
                      className={`flex-none flex items-center justify-center rounded-full w-8 h-8 text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {step.no}
                    </div>
                    <p className={`text-sm leading-relaxed transition-all duration-300 ${
                      isActive ? 'text-primary font-medium' : 'text-gray-600'
                    }`}>
                      {currentLang === 'en' ? step.text : step.textMm}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Tablet sm */}
      <div className="hidden sm:block md:hidden">
        <div className="flex space-x-4">
          <div className="w-1/2 flex flex-col items-center">
            <div className="flex items-center space-x-1">
              {navBtn(prevStep, 'prev')}
              {phoneSlot}
              {navBtn(nextStep, 'next')}
            </div>
            {stepIndicator}
          </div>
          <div className="w-1/2 min-w-0">
            <h4 className="text-lg font-semibold text-gray-900">
              {currentLang === 'en' ? title : titleMm}
            </h4>
            <div className="mt-5 space-y-2">
              {steps.map((step) => {
                const isActive = selected.no === step.no;
                return (
                  <button
                    key={step.no}
                    onClick={() => selectItem(step)}
                    className={`flex items-center space-x-4 w-full text-left p-2.5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-[var(--primary-soft)]/60 shadow-sm'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div
                      className={`flex-none flex items-center justify-center rounded-full w-8 h-8 text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {step.no}
                    </div>
                    <p className={`text-sm leading-relaxed transition-all duration-300 ${
                      isActive ? 'text-primary font-medium' : 'text-gray-600'
                    }`}>
                      {currentLang === 'en' ? step.text : step.textMm}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile xs */}
      <div className="block sm:hidden">
        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-1">
            {navBtn(prevStep, 'prev')}
            {phoneSlotMobile}
            {navBtn(nextStep, 'next')}
          </div>
          {stepIndicator}
        </div>
        <div className="mt-5 mx-4">
          <div className="flex items-center space-x-4 p-3.5 bg-[var(--primary-soft)]/60 rounded-xl border border-primary/20">
            <div className="flex-none flex items-center justify-center text-white font-bold rounded-full w-9 h-9 bg-primary shadow-md">
              {selected.no}
            </div>
            <p className="text-sm font-medium text-primary">
              {currentLang === 'en' ? selected.text : selected.textMm}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
