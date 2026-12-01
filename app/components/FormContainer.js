import { SecondStepCard } from "./SecondStepCard";
import { ThirdStepCard } from "./ThirdStepCard";
import { FirstStepCard } from "./FirstStepCard";

export const FormContainer = ({ step, personalInfo, handleOnchange }) => {
  const progressPercent = (step / 3) * 100;

  return (
    <div className="flex flex-col gap-5">
      {/* Дээд талын саарал -> ногоон болж дүүрдэг явцын зураас */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
            Алхам {step} / 3
          </span>
          <span className="text-xs font-medium text-slate-400">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {step === 1 && (
        <FirstStepCard
          step={step}
          personalInfo={personalInfo}
          handleOnchange={handleOnchange}
        />
      )}
      {step === 2 && (
        <SecondStepCard
          step={step}
          personalInfo={personalInfo}
          handleOnchange={handleOnchange}
        />
      )}
      {step === 3 && (
        <ThirdStepCard
          step={step}
          personalInfo={personalInfo}
          handleOnchange={handleOnchange}
        />
      )}
    </div>
  );
};
