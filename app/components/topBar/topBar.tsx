import { TextButton } from "../buttons/buttons";
import type { Theme } from "~/utils/useTheme";
import './topBar.css'

interface TopBarProps {
  theme: Theme,
  setTheme: (theme: Theme) => void,
  isFileOpen: boolean,
  onClose: () => void;
}

export function TopBar({ theme, setTheme, isFileOpen, onClose }: TopBarProps) {

  return (
    <nav className="topBar">
      <fieldset className="themeSelect">
        <legend className="srOnly">Theme</legend>
        {(["system", "light", "dark"] satisfies Theme[]).map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="theme"
              className="srOnly"
              checked={theme === value}
              onChange={() => setTheme(value)}
            />
            {value[0].toUpperCase() + value.slice(1)}
          </label>
        ))}
      </fieldset>
      {isFileOpen &&
        <TextButton onClick={onClose}>Close</TextButton>
      }
    </nav >
  )
}
