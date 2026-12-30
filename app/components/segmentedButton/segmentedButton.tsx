import { useId } from "react";
import "./segmentedButton.css";

interface SegmentedButtonOption<T> {
  id: T;
  key: string;
  text: string;
}

interface SegmentedButtonProps<T> {
  options: SegmentedButtonOption<T>[];
  selected: string;
  onSelected: (option: T) => void;
}

export function SegmentedButton<T>({ options, selected, onSelected: onOptionSelected }: SegmentedButtonProps<T>) {

  const groupName = useId();

  const handleOptionSelected = (option: T) => {
    onOptionSelected(option)
  }

  return (
    <fieldset className="segmentedButton">
      <legend className="srOnly">Options</legend>
      {options.map((option) => (
        <label key={option.key}>
          <input
            type="radio"
            name={groupName}
            className="srOnly"
            checked={option.id === selected}
            onChange={() => handleOptionSelected(option.id)}
          />
          {option.text}
        </label>
      ))}
    </fieldset>
  );
}
