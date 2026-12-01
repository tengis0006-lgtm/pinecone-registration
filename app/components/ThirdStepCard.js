export const ThirdStepCard = ({ personalInfo }) => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-slate-700">
        3. Баталгаажуулах хэсэг
      </p>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 border-b border-slate-200/60 pb-3">
          <div>
            <span className="block text-xs font-medium text-slate-500">
              Нэр
            </span>
            <p className="text-sm font-semibold text-slate-800 mt-0.5">
              {personalInfo?.firstName || "Оруулаагүй"}
            </p>
          </div>
          <div>
            <span className="block text-xs font-medium text-slate-500">
              Овог
            </span>
            <p className="text-sm font-semibold text-slate-800 mt-0.5">
              {personalInfo?.lastName || "Оруулаагүй"}
            </p>
          </div>
        </div>

        <div className="border-b border-slate-200/60 pb-3">
          <span className="block text-xs font-medium text-slate-500">
            Имэйл хаяг
          </span>
          <p className="text-sm font-semibold text-slate-800 mt-0.5">
            {personalInfo?.email || "Оруулаагүй"}
          </p>
        </div>

        <div>
          <span className="block text-xs font-medium text-slate-500">
            Утасны дугаар
          </span>
          <p className="text-sm font-semibold text-slate-800 mt-0.5">
            {personalInfo?.phone || "Оруулаагүй"}
          </p>
        </div>
      </div>
    </div>
  );
};
