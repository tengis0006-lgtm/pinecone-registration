export const FirstStepCard = ({ handleOnchange, personalInfo }) => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-slate-700">
        1. Хувийн болон холбоо барих мэдээлэл
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Нэр
          </label>
          <input
            placeholder="Бат"
            name="firstName"
            value={personalInfo?.firstName || ""}
            onChange={handleOnchange}
            className="w-full border border-slate-200 rounded-xl h-[46px] px-3.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
            type="text"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Овог
          </label>
          <input
            placeholder="Дорж"
            name="lastName"
            value={personalInfo?.lastName || ""}
            onChange={handleOnchange}
            className="w-full border border-slate-200 rounded-xl h-[46px] px-3.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
            type="text"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1.5">
          Имэйл хаяг
        </label>
        <input
          placeholder="bat@gmail.com"
          name="email"
          value={personalInfo?.email || ""}
          onChange={handleOnchange}
          className="w-full border border-slate-200 rounded-xl h-[46px] px-3.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
          type="email"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1.5">
          Утасны дугаар
        </label>
        <input
          placeholder="80688880"
          name="phone"
          value={personalInfo?.phone || ""}
          onChange={handleOnchange}
          className="w-full border border-slate-200 rounded-xl h-[46px] px-3.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition"
          type="number"
        />
      </div>
    </div>
  );
};
