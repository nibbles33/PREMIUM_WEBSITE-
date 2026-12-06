"use client";

import {
  Children,
  createElement,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  AlertTriangle,
  CalendarClock,
  CloudRain,
  Droplet,
  FileBadge,
  Flame,
  House,
  Lock,
  Scale,
  Shield,
  Snowflake,
  Truck,
  UserRound,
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
