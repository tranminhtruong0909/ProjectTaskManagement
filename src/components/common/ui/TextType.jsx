import { useEffect, useState } from "react";

export default function TextType({
  text = [],
  texts = [],
  typingSpeed = 75,
  deletingSpeed = 50,
  pauseDuration = 1500,
  showCursor = true,
  cursorCharacter = "|",
  cursorBlinkDuration = 0.5,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
}) {
  const list = texts.length ? texts : text;
  const safeList = Array.isArray(list) ? list.filter(Boolean) : [];

  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  const getSpeed = () => {
    if (!variableSpeedEnabled) return deleting ? deletingSpeed : typingSpeed;
    return Math.floor(
      Math.random() * (variableSpeedMax - variableSpeedMin + 1) +
        variableSpeedMin
    );
  };

  useEffect(() => {
    if (!safeList.length) return;

    const current = safeList[index % safeList.length];
    if (!current) return;

    let timer;

    if (!deleting) {
      if (display.length < current.length) {
        timer = setTimeout(
          () => setDisplay(current.slice(0, display.length + 1)),
          getSpeed()
        );
      } else {
        timer = setTimeout(() => setDeleting(true), pauseDuration);
      }
    } else {
      if (display.length > 0) {
        timer = setTimeout(
          () => setDisplay(current.slice(0, display.length - 1)),
          deletingSpeed
        );
      } else {
        setDeleting(false);
        setIndex((i) => i + 1);
      }
    }

    return () => clearTimeout(timer);
  }, [display, deleting, index, safeList]);

  useEffect(() => {
    if (!showCursor) return;
    const blink = setInterval(
      () => setCursorVisible((v) => !v),
      cursorBlinkDuration * 1000
    );
    return () => clearInterval(blink);
  }, [showCursor, cursorBlinkDuration]);

  return (
    <span className="inline-flex items-center">
      {display}
      {showCursor && (
        <span
          className={`ml-1 transition-opacity ${
            cursorVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  );
}
