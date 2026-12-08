import React from 'react';
import { Table2 } from 'lucide-react';

interface Props {
  totalAppsCount: number;
  onOpenHome?: () => void;
  onOpenMatrix?: () => void;
  currentTab?: 'home' | 'matrix';
  activeSection?: string | null;
}

export const Header: React.FC<Props> = ({ 
  totalAppsCount, 
  onOpenHome, 
  onOpenMatrix, 
  currentTab = 'home',
  activeSection = null
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Title & Brand */}
          <button
            type="button"
            onClick={onOpenHome}
            className="flex items-center gap-3 cursor-pointer group text-left"
            title="2×2 메인 홈으로 이동"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-amber-500 flex items-center justify-center text-white shadow-xs font-bold text-lg shrink-0 group-hover:scale-105 transition-transform">
              은
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight group-hover:text-indigo-900 transition-colors">
                  2026학년도 은쩡샘의 에듀테크
                </h1>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                3학년 수학 교과 · 전환기 수업 · 학급경영 &amp; 소통 · 2026년 업무와 협업 (총 {totalAppsCount}종)
              </p>
            </div>
          </button>

          {/* Header Right Actions */}
          <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
            {onOpenHome && (currentTab !== 'home' || activeSection !== null) && (
              <button
                type="button"
                onClick={onOpenHome}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold transition-all shadow-2xs hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                2×2 메인 홈
              </button>
            )}

            {onOpenMatrix && (
              <button
                type="button"
                onClick={onOpenMatrix}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border whitespace-nowrap shrink-0 cursor-pointer ${
                  currentTab === 'matrix'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
                }`}
              >
                <Table2 className={`w-3.5 h-3.5 ${currentTab === 'matrix' ? 'text-white' : 'text-emerald-600'}`} />
                <span>전체 특징 비교표</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
