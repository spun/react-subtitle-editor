import type { ChangeEvent } from "react"
import { useEffect, useRef } from "react";
import { LineState, type SubtitleLine } from "../../models/SubtitleLine";
import "./lineEditor.css";

interface LineEditorProps {
  line: SubtitleLine;
  onLineEdit: (newLine: SubtitleLine) => void;
  onClose: () => void;
}

export function LineEditor({ line, onLineEdit, onClose }: LineEditorProps) {

  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    // Check if, after the edit, the new text is back to the original one
    const updatedLine = (line.state === LineState.MODIFIED && line.text === newText) ? {
      ...line,
      state: LineState.ENABLED,
    } : {
      ...line,
      state: LineState.MODIFIED,
      updatedText: e.target.value
    }
    onLineEdit(updatedLine)
  }

  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className="bottomSheet "
      aria-label={`Edit line ${line.id}`}
      closedby="any"
      onClose={onClose}
      /* Backdrop click-to-close fallback for Safari, where closedby="any" didn't work until recently */
      /* Safari added support in version 27.3 (Dec 2026). We are going to wait a bit before removing this onClick */
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <form method="dialog" className="lineEditor" >
        <p className="info">#{line.id} <span className="timestamp">{line.startTime}</span> ➔ <span className="timestamp">{line.endTime}</span></p>
        <textarea
          name="text"
          value={line.state === LineState.MODIFIED ? line.updatedText : line.text}
          onChange={handleTextChange}
          rows={8}
          cols={40}
          aria-label="Line text"
        />
      </form>
    </dialog>
  );
}
