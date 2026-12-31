"use client";
import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { Decoration } from "@codemirror/view";
import {
  StreamLanguage,
  syntaxHighlighting,
  HighlightStyle,
} from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { verilog } from "@codemirror/legacy-modes/mode/verilog";

const extensions = [StreamLanguage.define(verilog)];

export default function Editor({
  value,
  onChange,
  label,
  dark,
  errorLine,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  dark: boolean;
  errorLine?: number;
}) {
  const themeColors = dark
    ? {
        bg: "#161616",
        gutterBg: "#222222",
        gutterText: "#AAA7A0",
        border: "#E6E2DA",
        text: "#E6E2DA",
        caret: "#E2231A",
        selection: "#3A2220",
        keyword: "#FF6B62",
        comment: "#AAA7A0",
        variable: "#E6E2DA",
      }
    : {
        bg: "#F7F5F0",
        gutterBg: "#EAE6DD",
        gutterText: "#4E4C47",
        border: "#161616",
        text: "#161616",
        caret: "#E2231A",
        selection: "#FADAD8",
        keyword: "#B81912",
        comment: "#4E4C47",
        variable: "#161616",
      };

  return (
    <CodeMirror
      aria-label={label}
      value={value}
      height="340px"
      theme={EditorView.theme(
        {
          "&": {
            backgroundColor: themeColors.bg,
            color: themeColors.text,
            fontFamily: 'var(--font-jetbrains-mono), "Courier New", monospace',
            fontSize: "14px",
          },
          ".cm-content": { caretColor: themeColors.caret },
          ".cm-scroller": {
            fontFamily: 'var(--font-jetbrains-mono), "Courier New", monospace',
            lineHeight: "1.55",
            overflow: "auto",
          },
          ".cm-gutters": {
            backgroundColor: themeColors.gutterBg,
            color: themeColors.gutterText,
            borderRight: `2px solid ${themeColors.border}`,
          },
          ".cm-cursor": { borderLeftColor: themeColors.caret },
          "&.cm-focused": { outline: "3px solid #E2231A" },
          ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": {
            backgroundColor: themeColors.selection,
          },
        },
        { dark },
      )}
      extensions={[
        ...extensions,
        syntaxHighlighting(
          HighlightStyle.define([
            { tag: [tags.keyword, tags.number, tags.bool], color: themeColors.keyword },
            { tag: [tags.comment, tags.string], color: themeColors.comment },
            {
              tag: [tags.variableName, tags.operator, tags.punctuation],
              color: themeColors.variable,
            },
          ]),
        ),
        EditorView.decorations.compute(["doc"], (state) =>
          errorLine && errorLine <= state.doc.lines
            ? Decoration.set([
                Decoration.line({ class: "compile-error-line" }).range(
                  state.doc.line(errorLine).from,
                ),
              ])
            : Decoration.none,
        ),
        EditorView.contentAttributes.of({ "aria-label": label }),
      ]}
      onCreateEditor={(view) => {
        view.scrollDOM.tabIndex = 0;
      }}
      onChange={onChange}
      basicSetup={{
        lineNumbers: true,
        foldGutter: true,
        highlightActiveLine: false,
      }}
    />
  );
}
