import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function EpisodePicker({ seasons = [], seasonDetails = [], season, episode, onChange }) {
  const options = seasonDetails.length
    ? seasonDetails
    : seasons.map((episodeCount, index) => ({ number: index + 1, name: `Season ${index + 1}`, episodeCount }));
  const selectedSeason = options.find((option) => option.number === season);
  const seasonIndex = options.findIndex((option) => option.number === season);
  const count = selectedSeason?.episodeCount || 1;
  const previousSeason = options[seasonIndex - 1];
  const nextSeason = options[seasonIndex + 1];
  const canPrevious = episode > 1 || Boolean(previousSeason);
  const canNext = episode < count || Boolean(nextSeason);
  const goPrevious = () => {
    if (episode > 1) onChange(season, episode - 1);
    else if (previousSeason) onChange(previousSeason.number, previousSeason.episodeCount || 1);
  };
  const goNext = () => {
    if (episode < count) onChange(season, episode + 1);
    else if (nextSeason) onChange(nextSeason.number, 1);
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        aria-label="Previous episode"
        disabled={!canPrevious}
        onClick={goPrevious}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#151515] text-white transition hover:border-teev-lime/60 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <Select value={String(season)} onValueChange={(v) => onChange(Number(v), 1)}>
        <SelectTrigger aria-label="Season" className="h-10 w-36 rounded-full border-white/10 bg-[#151515]"><SelectValue /></SelectTrigger>
        <SelectContent className="border-white/10 bg-[#151515]">
          {options.map((option) => <SelectItem key={option.number} value={String(option.number)}>{option.name}</SelectItem>)}
        </SelectContent>
      </Select>
      <Select value={String(episode)} onValueChange={(v) => onChange(season, Number(v))}>
        <SelectTrigger aria-label="Episode" className="h-10 w-36 rounded-full border-white/10 bg-[#151515]"><SelectValue /></SelectTrigger>
        <SelectContent className="max-h-72 border-white/10 bg-[#151515]">
          {Array.from({ length: count }).map((_, i) => <SelectItem key={i} value={String(i + 1)}>Episode {i + 1}</SelectItem>)}
        </SelectContent>
      </Select>
      <button
        type="button"
        aria-label="Next episode"
        disabled={!canNext}
        onClick={goNext}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#151515] text-white transition hover:border-teev-lime/60 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
