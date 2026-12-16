import React from 'react';
import {
  FileText, Droplets, Wind, Zap, ArrowDownUp, RotateCw, ShieldAlert, Ruler, Wrench, Sparkles, Layers3
} from 'lucide-react';
import { ISOTopic } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getTopicShortSummary, translateHighlightText, formatUnit } from '../utils/i18nHelpers';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Droplets, Wind, Zap, ArrowDownUp, RotateCw, ShieldAlert, Ruler, Wrench, Sparkles, Layers3
};

/** A topic at a glance: category, title, summary, every key parameter, linked clauses and fixtures. */
export const TopicSummaryCard: React.FC<{ topic: ISOTopic }> = ({ topic }) => {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const Icon = ICONS[topic.iconName] || FileText;

  return (
    <section className="neo-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center space-x-2.5">
        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shadow-2xs shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[13px] font-bold text-blue-600 uppercase tracking-wide">
            {isEn ? topic.category : topic.categoryZh}
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
            {isEn ? (topic.titleEn || topic.titleZh) : topic.titleZh}
          </h2>
        </div>
      </div>

      <p className="text-[13px] text-slate-600 leading-relaxed">{getTopicShortSummary(topic, isEn)}</p>

      {topic.keyParameters.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 text-xs font-mono">
          {topic.keyParameters.map((param, i) => (
            <div key={i} className="neo-tray p-2 rounded-xl">
              <span className="text-[13px] text-slate-400 block font-sans break-words">
                {isEn ? (param.labelEn || translateHighlightText(param.label, true)) : param.label}
              </span>
              <span className="font-bold text-slate-800 text-[13px] block break-words">
                {isEn ? (param.valueEn || translateHighlightText(param.value, true)) : param.value}{' '}
                <span className="font-normal text-[13px] text-slate-500">{formatUnit(param.unit, isEn)}</span>
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="pt-3 border-t border-[var(--neo-border)] flex flex-wrap items-center gap-1">
        {topic.relatedISO7Clauses.map(c => (
          <span key={c} className="bg-blue-50 text-blue-800 border border-blue-200 font-mono px-1.5 py-0.5 rounded text-[13px] font-bold">
            §{c}
          </span>
        ))}
        {topic.relatedISO20Annexes.map(a => (
          <span key={a} className="bg-indigo-50 text-indigo-800 border border-indigo-200 font-mono px-1.5 py-0.5 rounded text-[13px] font-bold">
            {a.replace('Annex ', 'Anx.')}
          </span>
        ))}
        {topic.relatedRefConnectors.map(r => (
          <span key={r} className="bg-amber-50 text-amber-800 border border-amber-200 font-mono px-1.5 py-0.5 rounded text-[13px] font-bold">
            {r}
          </span>
        ))}
      </div>
    </section>
  );
};
