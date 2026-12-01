"use client";

import { Menu } from "@base-ui/react/menu";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const themes = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];
const subscribe = () => () => {};

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const selected = themes.find(({ value }) => mounted && value === theme) ?? themes[0];
  const Icon = selected.Icon;

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label="Change color theme"
        title={mounted && selected.value === "system" && resolvedTheme ? `System theme (${resolvedTheme})` : `${selected.label} theme`}
        className="header-icon-button"
      >
        <Icon aria-hidden="true" size={19} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="end" className="z-40">
          <Menu.Popup aria-label="Color themes" className="w-36 rounded-lg border bg-popover p-1.5 text-popover-foreground shadow-lg">
            <Menu.RadioGroup value={selected.value} onValueChange={setTheme}>
              {themes.map(({ value, label, Icon }) => (
                <Menu.RadioItem key={value} value={value} closeOnClick className="flex min-h-10 cursor-pointer items-center gap-2 rounded-md px-2 text-sm data-highlighted:bg-muted">
                  <Icon aria-hidden="true" size={16} />
                  {label}
                  <Menu.RadioItemIndicator className="ml-auto"><Check aria-hidden="true" size={15} /></Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
