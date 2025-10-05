import {useState, useEffect} from "react";
import styles from "./Typewriter.module.css"

const codeLines = [
    'System.out.println("Hello World!");',
    'print("Hello World!")',
    'return(<h1>Hello World!</h1>)',
    'console.log("Hello world!")'
]

export default function Typewriter(){
    const [displayedText, setDisplayedText] = useState("");
    const [lineIndex, setLineIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        const currentLine = codeLines[lineIndex]
        const typingSpeed = 80

        //ANIMATION
        if (charIndex < currentLine.length) {
        const timeout = setTimeout(() => {
            setDisplayedText((prev) => prev + currentLine[charIndex]);
            setCharIndex((prev) => prev + 1);
        }, typingSpeed);
        return () => clearTimeout(timeout);
        } else {
        // after finishing the line, wait 1.5s then clear and go to next
        const pause = setTimeout(() => {
            setDisplayedText("");
            setCharIndex(0);
            setLineIndex((prev) => (prev + 1) % codeLines.length);
        }, 2000);
        return () => clearTimeout(pause);
        }
    }, [charIndex, lineIndex]);

    const safeHtml = highlightHelloWorld(escapeHtml(displayedText));

    return (
    <pre className={styles.codeLine}>
        <code>
        <span
            className={styles.text}
            dangerouslySetInnerHTML={{ __html: safeHtml }}  /* safeHtml = escape + highlight */
        />
        <span className={styles.caret} />
        </code>
    </pre>
    );

    
}

/* --- helpers --- */

// Escape HTML so tags like <h1> render as text, not real elements
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Highlight the phrase Hello World 
function highlightHelloWorld(str) {
  return str.replace(/Hello World!?/gi, (m) => `<span class="accent">${m}</span>`);
}