"use client";

import { FormContainer } from "./components/FormContainer";
import { useState } from "react";

const INITIAL_INFO = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
};

export default function Homepage() {
  const [step, setstep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);
  const [isFinished, setIsFinished] = useState(false);

  const handleOnchange = (event) => {
    const { name, value } = event.target;
    const newInfo = { ...personalInfo, [name]: value };
    setPersonalInfo(newInfo);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (step === 3) {
      setIsFinished(true);
    } else {
      setstep((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4">
      <main className="w-full max-w-[460px] bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            PineCone-д бүртгүүлэх
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Нийт 3 алхам · Одоогийн алхам {step}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isFinished === false ? (
            <FormContainer
              step={step}
              personalInfo={personalInfo}
              handleOnchange={handleOnchange}
            />
          ) : (
            <div className="my-4 p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl text-slate-700 space-y-2">
              <p className="font-semibold text-emerald-700 text-base mb-2">
                ✓ Бүртгэл амжилттай дууслаа
              </p>
              <p className="text-sm">
                <span className="text-slate-500">Нэр:</span>{" "}
                <span className="font-medium">{personalInfo.firstName}</span>
              </p>
              <p className="text-sm">
                <span className="text-slate-500">Овог:</span>{" "}
                <span className="font-medium">{personalInfo.lastName}</span>
              </p>
              <p className="text-sm">
                <span className="text-slate-500">Имэйл:</span>{" "}
                <span className="font-medium">{personalInfo.email}</span>
              </p>
              <p className="text-sm">
                <span className="text-slate-500">Утас:</span>{" "}
                <span className="font-medium">{personalInfo.phone}</span>
              </p>
            </div>
          )}

          {!isFinished && (
            <div className="mt-6 flex items-center gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setstep((prev) => prev - 1)}
                  className="px-5 h-[48px] rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition cursor-pointer"
                >
                  ← БУЦАХ
                </button>
              )}
              <button
                className="flex-1 bg-emerald-600 text-white font-medium h-[48px] rounded-xl shadow-sm transition-all duration-200 hover:bg-emerald-700 active:scale-[0.98] cursor-pointer"
                type="submit"
              >
                {step === 3 ? "ДУУСГАХ ✓" : "ДАРААГИЙН АЛХАМ →"}
              </button>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
