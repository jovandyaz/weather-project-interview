import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudRain,
  Snowflake,
  CloudLightning,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ConditionKind } from '@/domain/weather';

interface IconMeta {
  Icon: LucideIcon;
  halo: string;
  tint: string;
}

const ICONS: Record<ConditionKind, IconMeta> = {
  clear: {
    Icon: Sun,
    halo: 'shadow-[0_0_0_6px_rgba(251,191,36,0.12)]',
    tint: 'text-amber-500',
  },
  partly: {
    Icon: CloudSun,
    halo: 'shadow-[0_0_0_6px_rgba(251,191,36,0.08)]',
    tint: 'text-amber-400',
  },
  cloudy: {
    Icon: Cloud,
    halo: 'shadow-[0_0_0_6px_rgba(148,163,184,0.12)]',
    tint: 'text-slate-400',
  },
  fog: {
    Icon: CloudFog,
    halo: 'shadow-[0_0_0_6px_rgba(148,163,184,0.10)]',
    tint: 'text-slate-400',
  },
  rain: {
    Icon: CloudRain,
    halo: 'shadow-[0_0_0_6px_rgba(96,165,250,0.12)]',
    tint: 'text-blue-400',
  },
  snow: {
    Icon: Snowflake,
    halo: 'shadow-[0_0_0_6px_rgba(186,230,253,0.18)]',
    tint: 'text-sky-300',
  },
  thunder: {
    Icon: CloudLightning,
    halo: 'shadow-[0_0_0_6px_rgba(167,139,250,0.14)]',
    tint: 'text-violet-400',
  },
};

interface ConditionIconProps {
  kind: ConditionKind;
  className?: string;
}

export function ConditionIcon({ kind, className }: ConditionIconProps) {
  const { Icon, halo, tint } = ICONS[kind];
  return (
    <Icon
      aria-hidden="true"
      className={cn(
        'rounded-full transition-shadow duration-300',
        halo,
        tint,
        className,
      )}
    />
  );
}
