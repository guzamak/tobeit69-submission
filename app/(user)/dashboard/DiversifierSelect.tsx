"use client";
import React, { useMemo, useState, useEffect } from "react";
import { RefreshCw } from 'lucide-react';
import { z } from "zod";
import {
  easyDiversifiers,
  mediumDiversifiers,
  hardDiversifiers,
  allDiversifiers,
  DiversifierLevel,
  DiversifierItem,
  diversifierDescriptions,
  AllDiversifier,
} from "@/schemas/Diversifier";
import { Info } from "lucide-react";

type Props = {
  onChange?: (selected: string[]) => void;
  defaultValues?: string[]; // add defaultValues prop
};

const levelOf = (name: string): DiversifierLevel | undefined => {
  if ((easyDiversifiers as readonly string[]).includes(name)) return "easy";
  if ((mediumDiversifiers as readonly string[]).includes(name)) return "medium";
  if ((hardDiversifiers as readonly string[]).includes(name)) return "hard";
  return undefined;
};

export default function DiversifierSelect({ onChange, defaultValues = [] }: Props) {
  const [selected, setSelected] = useState<string[]>(defaultValues);
  const [error, setError] = useState<string | null>(null);

  const options: DiversifierItem[] = useMemo(() => {
    return allDiversifiers.map((name) => ({ name, level: levelOf(name)! }));
  }, []);


  useEffect(() => {
    onChange?.(selected);
  }, [selected, onChange]);

  useEffect(() => {
    setSelected(defaultValues);
  }, [defaultValues]);

  function toggleOption(name: string) {
    setError(null);

    setSelected((prev) => {
      let updated: string[];

      if (prev.includes(name)) {
        updated = prev.filter((p) => p !== name);
      } else {
        const lvl = levelOf(name);
        if (prev.length >= 3) return prev;
        if (lvl === "hard" && prev.some((s) => hardDiversifiers.includes(s as string))) {
          return prev;
        }
        updated = [...prev, name];
      }

      return updated;
    });
  }

  return (
    <div className="max-w-2xl p-6 bg-chart-2 rounded-xl border-chart-3 border transition-transform text-chart-4 font-kmitl-2020 ob">
      <h2 className="text-2xl text-chart-4 font-js-chusri font-semibold mb-2">
        Diversifiers — เลือกเสริม (สูงสุด 3 ข้อ)
      </h2>
      <p className="text-sm text-chart-5 font-kmitl-2020 mb-4">
        Diversifiers เป็นหัวข้อเสริมที่จะช่วยให้น้อง ๆ ได้มีไอเดียในการพัฒนาเพิ่มเติม —
        ไม่เลือกก็ได้ แต่ถ้าเลือกได้สูงสุด 3 ข้อ
        (ง่าย=1 คะแนน, ปานกลาง=3 คะแนน, ยาก=5 คะแนน, ยากเลือกได้สูงสุด 1 ข้อ)
      </p>

      <div className="h-96 px-5 overflow-y-scroll [&::-webkit-scrollbar]:[width:4px] [&::-webkit-scrollbar-thumb]:bg-chart-3 overflow-y-auto [&::-webkit-scrollbar-thumb]:[border-radius:3px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
          {options.map((opt) => {
            const description =
              diversifierDescriptions[
                opt.name as keyof typeof diversifierDescriptions
              ] ?? "ไม่มีคำอธิบาย";
            const disabled =
              !selected.includes(opt.name) &&
              selected.length >= 3 &&
              levelOf(opt.name) !== "hard";

            return (
              <label
                key={opt.name}
                className={`group relative flex items-start gap-3 p-3 border  border-chart-3 rounded-lg cursor-pointer transition
                  ${
                    selected.includes(opt.name)
                      ? " bg-chart-3"
                      : ""
                  }
                  ${disabled ? "opacity-50 cursor-not-allowed" : ""}
                `}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(opt.name)}
                  disabled={disabled && !selected.includes(opt.name)}
                  onChange={() => toggleOption(opt.name)}
                  className="hidden"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="font-js-chusri">{opt.name}</span>
                  </div>
                  <div className="text-xs text-chart-5">{opt.level.toUpperCase()}</div>
                </div>
              </label>
            );
          })}
        </div>

        {error && (
          <p className="text-sm text-red-600 mb-3 font-medium">{error}</p>
        )}

      </div >
        <div className="flex items-center py-5">
          <button
            type="button"
            onClick={() => {
              setSelected([]);
              setError(null);
            }}
            className="w-4 h-4 text-chart-5 hover:scale-[102%] hover:opacity-90 duration-200 text-sm cursor-pointer"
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
