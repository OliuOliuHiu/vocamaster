import { BriefcaseBusiness, CalendarClock, Cpu, Dumbbell, FlaskConical, GraduationCap, Handshake, HeartPulse, House, Landmark, Leaf, MapPin, Palette, Plane, ShoppingBag, Smile, UserRound, Users, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { cx } from '@/components/ui'
import type { ThemeId } from './themes'

const ICON: Record<ThemeId, LucideIcon> = {
  self: Handshake,
  family: Users,
  home: House,
  food: UtensilsCrossed,
  shopping: ShoppingBag,
  travel: Plane,
  health: HeartPulse,
  study: GraduationCap,
  work: BriefcaseBusiness,
  leisure: Palette,
  nature: Leaf,
  tech: Cpu,
  people: UserRound,
  time: CalendarClock,
  places: MapPin,
  emotions: Smile,
  sports: Dumbbell,
  society: Landmark,
  science: FlaskConical,
}

/** Màu nền ô biểu tượng, xoay vòng theo bảng màu của app */
const TONE: Record<ThemeId, string> = {
  self: 'bg-sun-300',
  family: 'bg-seal-200',
  home: 'bg-brand-200',
  food: 'bg-sun-300',
  shopping: 'bg-jade-300',
  travel: 'bg-brand-200',
  health: 'bg-seal-200',
  study: 'bg-jade-300',
  work: 'bg-brand-200',
  leisure: 'bg-sun-300',
  nature: 'bg-jade-300',
  tech: 'bg-seal-200',
  people: 'bg-jade-300',
  time: 'bg-sun-300',
  places: 'bg-jade-300',
  emotions: 'bg-sun-300',
  sports: 'bg-seal-200',
  society: 'bg-brand-200',
  science: 'bg-jade-300',
}

export function ThemeIcon({ theme, size = 'md', muted }: { theme: ThemeId; size?: 'md' | 'lg'; muted?: boolean }) {
  const Icon = ICON[theme]
  return (
    <span
      aria-hidden
      className={cx(
        'grid shrink-0 -rotate-3 place-items-center rounded-xl border-[1.5px] border-edge text-ink-950',
        muted ? 'bg-ink-100 text-ink-400 dark:bg-ink-800' : TONE[theme],
        size === 'lg' ? 'size-14 rounded-2xl' : 'size-11',
      )}
    >
      <Icon className={size === 'lg' ? 'size-7' : 'size-5'} strokeWidth={2.2} />
    </span>
  )
}
