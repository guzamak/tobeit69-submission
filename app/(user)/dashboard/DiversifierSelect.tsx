"use client";
import React, { useMemo, useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";
import {
  easyDiversifiers,
  mediumDiversifiers,
  hardDiversifiers,
  allDiversifiers,
  DiversifierLevel,
  DiversifierItem,
  diversifierDescriptions,
} from "@/schemas/Diversifier";

const levelOf = (name: string): DiversifierLevel | undefined => {
  if ((easyDiversifiers as readonly string[]).includes(name)) return "easy";
  if ((mediumDiversifiers as readonly string[]).includes(name)) return "medium";
  if ((hardDiversifiers as readonly string[]).includes(name)) return "hard";
  return undefined;
};

export default function DiversifierSelect({
  onChange,
  defaultValues = [],
}: {
  onChange?: (selected: string[]) => void;
  defaultValues?: string[];
}) {
  const [selected, setSelected] = useState<string[]>(defaultValues);
  const [error, setError] = useState<string | null>(null);

  const options: DiversifierItem[] = useMemo(() => {
    return allDiversifiers.map((name) => ({
      name,
      level: levelOf(name)!,
    }));
  }, []);

  useEffect(() => {
    onChange?.(selected);
  }, [selected, onChange]);


  function toggleOption(name: string) {
    const level = levelOf(name);
    if (!level) return;

    setSelected((prev) => {
      const isSelected = prev.includes(name);

      if (isSelected) {
        setError(null);
        return prev.filter((p) => p !== name);
      }

      if (prev.length >= 3) {
        setError("เลือกได้สูงสุด 3 ข้อเท่านั้น");
        return prev;
      }

      if (
        level == "hard" &&
        prev.some((s) => (hardDiversifiers as readonly string[]).includes(s))
      ) {
        setError("สามารถเลือกหัวข้อระดับยากได้เพียง 1 ข้อเท่านั้น");
        return prev;
      }

      setError(null);
      return [...prev, name];
    });
  }

  return (
    <div className="max-w-2xl p-6 bg-chart-2 rounded-xl border-chart-3 border text-chart-4 font-kmitl-2020">
      <h2 className="text-2xl font-js-chusri font-semibold mb-2">
        Diversifiers — เลือกเสริม (สูงสุด 3 ข้อ)
      </h2>
      <p className="text-sm text-chart-5 font-kmitl-2020 mb-4">
        Diversifiers เป็นหัวข้อเสริมที่จะช่วยให้น้อง ๆ ได้มีไอเดียในการพัฒนาเพิ่มเติม —
        ไม่เลือกก็ได้ แต่เลือกได้สูงสุด 3 ข้อ
        (ง่าย=1 คะแนน, ปานกลาง=3 คะแนน, ยาก=5 คะแนน, ยากเลือกได้สูงสุด 1 ข้อ)
      </p>

      <div className="h-[500px] px-5 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-chart-3 [&::-webkit-scrollbar-thumb]:rounded">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((opt) => {
            const description =
              diversifierDescriptions[
                opt.name as keyof typeof diversifierDescriptions
              ] ?? "ไม่มีคำอธิบาย";

            const isSelected = selected.includes(opt.name);
            const isDisabled =
              !isSelected &&
              selected.length >= 3;

            return (
              <label
                key={opt.name}
                className={`relative flex items-start gap-3 p-3 border border-chart-3 rounded-lg cursor-pointer transition ${
                  isSelected ? "bg-chart-3" : ""
                } ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  disabled={isDisabled && !isSelected}
                  onChange={() => toggleOption(opt.name)}
                  className="hidden"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="font-js-chusri">{opt.name}</span>
                  </div>
                  <div className="text-xs text-chart-5">
                    {opt.level.toUpperCase()}
                  </div>
                  <div className="text-xs text-chart-5 mt-1">{description}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 mt-3 font-medium">{error}</p>
      )}

      <div className="flex items-center py-5">
        <button
          type="button"
          onClick={() => {
            setSelected([]);
            setError(null);
          }}
          className="w-4 h-4 text-chart-5 hover:scale-105 duration-200 text-sm cursor-pointer"
        >
          <RefreshCw />
        </button>

        <div className="ml-auto text-sm text-chart-5">
          เลือกแล้ว: {selected.length} / 3
        </div>
      </div>
    </div>
  );
}
