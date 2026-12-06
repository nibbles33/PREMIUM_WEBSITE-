"use client";

import {
  Children,
  createElement,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  Accessibility,
  AlertTriangle,
  Ambulance,
  Anchor,
  Apple,
  Armchair,
  ArrowLeftRight,
  ArrowUpDown,
  Baby,
  Banknote,
  Bed,
  Bike,
  Biohazard,
  Briefcase,
  BriefcaseMedical,
  Building2,
  Bus,
  Calculator,
  CalendarClock,
  CircleHelp,
  Car,
  CarFront,
  Clock,
  CloudHail,
  CloudLightning,
  CloudRain,
  Cog,
  Coins,
  Croissant,
  Droplet,
  Dumbbell,
  Factory,
  Flag,
  Forklift,
  FilePen,
  FileBadge,
  FileText,
  FileWarning,
  Flame,
  FlaskConical,
  Footprints,
  Fuel,
  Gem,
  HardHat,
  Gavel,
  HeartHandshake,
  HeartPulse,
  History,
  Hand,
  House,
  HousePlus,
  Landmark,
  Leaf,
  LogOut,
  Lock,
  LockOpen,
  Luggage,
  MapPin,
  MessageCircle,
  MessageSquareWarning,
  MailWarning,
  OctagonAlert,
  Package,
  PersonStanding,
  Plane,
  Presentation,
  PartyPopper,
  Pill,
  Refrigerator,
  Replace,
  Route,
  Ruler,
  Scale,
  Settings,
  ShieldCheck,
  Ship,
  SlidersHorizontal,
  Smile,
  Sprout,
  Stethoscope,
  Sun,
  Shield,
  ShipWheel,
  Snowflake,
  Soup,
  Store,
  Thermometer,
  Tractor,
  TreePine,
  Truck,
  User,
  UserRound,
  UserX,
  Warehouse,
  Users,
  Utensils,
  VenetianMask,
  Waves,
  Wind,
  Wine,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useCoverageTabKeyboard } from "@/hooks/useCoverageTabKeyboard";

const SCENARIO_ICONS: Record<string, LucideIcon> = {
  droplet: Droplet,
  flame: Flame,
  glass: Wine,
  snowflake: Snowflake,
  "alert-triangle": AlertTriangle,
  tools: Wrench,
  "calendar-time": CalendarClock,
  "file-certificate": FileBadge,
  wind: Wind,
  "user-exclamation": UserRound,
  "home-x": House,
  shield: Shield,
  truck: Truck,
  zap: Zap,
  "cloud-rain": CloudRain,
  lock: Lock,
  scale: Scale,
  armchair: Armchair,
  barbell: Dumbbell,
  bolt: Zap,
  bottle: Wine,
  bread: Croissant,
  building: Building2,
  "building-factory-2": Factory,
  "building-store": Store,
  car: Car,
  "car-crash": CarFront,
  "cloud-storm": CloudLightning,
  coin: Coins,
  confetti: PartyPopper,
  elevator: ArrowUpDown,
  engine: Cog,
  "file-alert": FileWarning,
  "file-text": FileText,
  flask: FlaskConical,
  fridge: Refrigerator,
  "gas-station": Fuel,
  gavel: Gavel,
  "hand-stop": Hand,
  home: House,
  "home-cog": HousePlus,
  "lock-open": LockOpen,
  "mail-exclamation": MailWarning,
  mask: VenetianMask,
  "mood-sick": Thermometer,
  package: Package,
  pill: Pill,
  "shield-lock": Shield,
  soup: Soup,
  stairs: Footprints,
  suitcase: Luggage,
  tool: Wrench,
  "tools-kitchen-2": Utensils,
  "truck-delivery": Truck,
  users: Users,
  settings: Settings,
  "alert-octagon": OctagonAlert,
  "car-garage": Warehouse,
  clock: Clock,
  flag: Flag,
  forklift: Forklift,
  hail: CloudHail,
  replace: Replace,
  route: Route,
  "steering-wheel": ShipWheel,
  wrench: Wrench,
  adjustments: SlidersHorizontal,
  ambulance: Ambulance,
  anchor: Anchor,
  apple: Apple,
  "arrows-exchange": ArrowLeftRight,
  "arrows-up-down": ArrowUpDown,
  "baby-carriage": Baby,
  "brand-airbnb": Bed,
  briefcase: Briefcase,
  "building-bank": Landmark,
  "building-community": Building2,
  "building-warehouse": Warehouse,
  bus: Bus,
  calculator: Calculator,
  cash: Banknote,
  dental: Smile,
  diamond: Gem,
  "door-exit": LogOut,
  "file-pencil": FilePen,
  "first-aid-kit": BriefcaseMedical,
  "heart-handshake": HeartHandshake,
  heartbeat: HeartPulse,
  helmet: HardHat,
  history: History,
  "home-dollar": House,
  luggage: Luggage,
  "map-pin": MapPin,
  "message-circle": MessageCircle,
  "message-report": MessageSquareWarning,
  motorbike: Bike,
  "plane-off": Plane,
  plant: Sprout,
  "plant-2": Leaf,
  pool: Waves,
  presentation: Presentation,
  ripple: Waves,
  road: Route,
  ruler: Ruler,
  seeding: Sprout,
  "shield-check": ShieldCheck,
  ship: Ship,
  slide: PersonStanding,
  stethoscope: Stethoscope,
  sun: Sun,
  tractor: Tractor,
  tree: TreePine,
  user: User,
  "user-question": CircleHelp,
  "user-x": UserX,
  virus: Biohazard,
  wheelchair: Accessibility,
};

export type ScenarioTab = {
  id: string;
  icon: string;
  situation: string;
};

export default function ProductScenariosSwitch({
  tabs,
  children,
}: {
  tabs: ScenarioTab[];
  children: ReactNode;
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const onDesktopKeyDown = useCoverageTabKeyboard(
    tabs,
    activeId,
    setActiveId,
    "scenario",
  );
  const panels = Children.toArray(children);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (!mobile) {
      onDesktopKeyDown(event, index);
      return;
    }
    const count = tabs.length;
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;
    else return;
    if (nextIndex === null) return;
    event.preventDefault();
    document.getElementById(`scenario-tab-${tabs[nextIndex].id}`)?.focus();
  }

  return (
    <div className="pilot-scenarios-layout">
      <div className="pilot-scenarios-tabs" role="tablist" aria-orientation="vertical">
        {tabs.map((tab, index) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              id={`scenario-tab-${tab.id}`}
              className="pilot-scenarios-tab"
              role="tab"
              aria-selected={selected}
              aria-expanded={selected}
              aria-controls={`scenario-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              {createElement(SCENARIO_ICONS[tab.icon] ?? AlertTriangle, {
                size: 20,
                "aria-hidden": true,
                className: "pilot-scenarios-tab-icon",
              })}
              <span>{tab.situation}</span>
            </button>
          );
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`scenario-panel-${tab.id}`}
          aria-labelledby={`scenario-tab-${tab.id}`}
          hidden={tab.id !== activeId}
          className="pilot-scenarios-panel"
        >
          {panels[index]}
        </div>
      ))}
    </div>
  );
}
