import {
  Activity,
  Hand,
  Microscope,
  ScanLine,
  Waves,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  LifeBuoy,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  Plane,
  Scale,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * Explicit icon registry.
 *
 * Content files reference icons by string name; this map turns those strings
 * into components at build time. Keeping it explicit (rather than a dynamic
 * import) means the bundler only ships the icons actually listed here.
 */
export const iconMap = {
  Activity,
  Hand,
  Microscope,
  ScanLine,
  Waves,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  LifeBuoy,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  Plane,
  Scale,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export function Icon({
  name,
  className,
  ...props
}: { name: string; className?: string } & React.ComponentProps<LucideIcon>) {
  const Component = iconMap[name as IconName] ?? Sparkles;
  return <Component aria-hidden="true" className={className} {...props} />;
}
