import React, { useState } from 'react';
import { AppFeatureTable } from '../types';
import { Copy, Check, Sparkles, Monitor, Users, Compass, BookOpen, Layers } from 'lucide-react';

interface Props {
  table: AppFeatureTable;
  title: string;
  url: string;
  compact?: boolean;
}

export const AppFeatureTableCard: React.FC<Props> = ({ table, title, url, compact = false }) => {
  const [copied, setCopied] = useState(false);

  const copyTableAsText = () => {
    const text = `[${title} - 웹앱 특징 규격서]
접속 URL: ${url}
1. AI & 디지털 도구: ${table.aiAndDigitalTools}
2. 디벗 OS 지원: ${table.deviceOs}
3. 수업 대상(관련 단원): ${table.targetAudience}
4. 수학과 영역 / 교육과정: ${table.subjectArea}
5. 수업 설명:
${table.description}
6. 핵심 특징:
${table.keyFeatures.map((f, i) => `  ${i + 1}) ${f}`).join('\n')}
`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-slate-800 tracking-tight">
            {compact ? '핵심 특징 요약 표' : `${title} 상세 특징 규격서`}
          </h4>
        </div>
        <button
          type="button"
          onClick={copyTableAsText}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition-all shadow-2xs shrink-0 cursor-pointer"
          title="표 내용 전체 복사하기 (수업지도안용)"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">복사 완료</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>지도안용 표 복사</span>
            </>
          )}
        </button>
      </div>

      <div className="divide-y divide-slate-150 text-xs sm:text-sm">
        {/* Row 1: AI & 디지털 도구 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 bg-white">
          <div className="sm:col-span-1 bg-slate-50/70 p-3 sm:py-3.5 font-semibold text-slate-700 flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-slate-200">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>AI &amp; 디지털 도구</span>
          </div>
          <div className="sm:col-span-3 p-3 sm:py-3.5 text-slate-800 font-medium">
            {table.aiAndDigitalTools}
          </div>
        </div>

        {/* Row 2: 디벗 OS */}
        <div className="grid grid-cols-1 sm:grid-cols-4 bg-slate-50/30">
          <div className="sm:col-span-1 bg-slate-50/70 p-3 sm:py-3.5 font-semibold text-slate-700 flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-slate-200">
            <Monitor className="w-4 h-4 text-blue-500 shrink-0" />
            <span>디벗 OS 지원</span>
          </div>
          <div className="sm:col-span-3 p-3 sm:py-3.5 text-slate-800">
            <span className="font-medium text-slate-900">{table.deviceOs}</span>
          </div>
        </div>

        {/* Row 3: 수업 대상 (관련 단원) */}
        <div className="grid grid-cols-1 sm:grid-cols-4 bg-white">
          <div className="sm:col-span-1 bg-slate-50/70 p-3 sm:py-3.5 font-semibold text-slate-700 flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-slate-200">
            <Users className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>수업 대상 (관련 단원)</span>
          </div>
          <div className="sm:col-span-3 p-3 sm:py-3.5 text-slate-800 font-medium">
            {table.targetAudience}
          </div>
        </div>

        {/* Row 4: 수학과 영역 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 bg-slate-50/30">
          <div className="sm:col-span-1 bg-slate-50/70 p-3 sm:py-3.5 font-semibold text-slate-700 flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-slate-200">
            <Compass className="w-4 h-4 text-purple-500 shrink-0" />
            <span>교과 및 영역</span>
          </div>
          <div className="sm:col-span-3 p-3 sm:py-3.5 text-slate-800 font-medium">
            {table.subjectArea}
          </div>
        </div>

        {/* Row 5: 수업 설명 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 bg-white">
          <div className="sm:col-span-1 bg-slate-50/70 p-3 sm:py-3.5 font-semibold text-slate-700 flex items-start gap-2 border-b sm:border-b-0 sm:border-r border-slate-200">
            <BookOpen className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <span>수업/활동 설명</span>
          </div>
          <div className="sm:col-span-3 p-3 sm:py-3.5 text-slate-700 leading-relaxed text-xs sm:text-sm">
            {table.description}
          </div>
        </div>

        {/* Row 6: 핵심 특징 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 bg-slate-50/30">
          <div className="sm:col-span-1 bg-slate-50/70 p-3 sm:py-3.5 font-semibold text-slate-700 flex items-start gap-2 border-b sm:border-b-0 sm:border-r border-slate-200">
            <Layers className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <span>핵심 특징</span>
          </div>
          <div className="sm:col-span-3 p-3 sm:py-3.5">
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {table.keyFeatures.map((feat, idx) => {
                const colonIndex = feat.indexOf(':');
                if (colonIndex !== -1) {
                  const boldPart = feat.slice(0, colonIndex + 1);
                  const restPart = feat.slice(colonIndex + 1);
                  return (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>
                        <strong className="text-slate-900 font-semibold">{boldPart}</strong>
                        {restPart}
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{feat}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
