// src/components/InteractiveCodeBlock.jsx
import { useState, useEffect } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import "../css/InteractiveCodeBlock.css";

// Global cache for Pyodide instance
let pyodidePromise = null;

async function getPyodideWithMatricia() {
    if (!pyodidePromise) {
        pyodidePromise = (async () => {
            const pyodide = await window.loadPyodide({
                indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/",
            });

            // If installed via micropip:
            await pyodide.loadPackage("micropip");
            const micropip = pyodide.pyimport("micropip");
            await micropip.install("matricia");

            return pyodide;
        })();
    }
    return pyodidePromise;
}

export default function InteractiveCodeBlock({ code, language = "python" }) {
    const [output, setOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [isPreloading, setIsPreloading] = useState(true);
    const [error, setError] = useState(null);

    // Preload Pyodide in background when the page mounts
    useEffect(() => {
        let isMounted = true;
        getPyodideWithMatricia()
            .then(() => {
                if (isMounted) setIsPreloading(false);
            })
            .catch((err) => {
                console.error("Pyodide preload error:", err);
                if (isMounted) setIsPreloading(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const runPythonCode = async () => {
        setIsRunning(true);
        setError(null);
        setOutput("Executing...\n");

        try {
            const pyodide = await getPyodideWithMatricia();

            let stdoutLogs = [];
            pyodide.setStdout({
                batched: (text) => stdoutLogs.push(text),
            });

            const result = await pyodide.runPythonAsync(code);

            let consoleOutput = stdoutLogs.join("\n");
            if (result !== undefined && result !== null) {
                consoleOutput += (consoleOutput ? "\n" : "") + `=> ${result}`;
            }

            setOutput(
                consoleOutput || "Code executed successfully with no output.",
            );
        } catch (err) {
            setError(err.message);
            setOutput(`Error: ${err.message}`);
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <div className="interactive-code-container">
            {/* Header / Action Bar */}
            <div className="code-header">
                <span className="lang-tag">{language}</span>
                <button
                    className="run-btn"
                    onClick={runPythonCode}
                    disabled={isRunning || isPreloading}
                >
                    {isPreloading ? (
                        <>
                            <span className="spinner"></span> Preparing
                            Python...
                        </>
                    ) : isRunning ? (
                        <>
                            <span className="spinner"></span> Running...
                        </>
                    ) : (
                        <>
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                            Run Code
                        </>
                    )}
                </button>
            </div>

            {/* Code Highlight */}
            <SyntaxHighlighter
                style={atomDark}
                language={language}
                PreTag="div"
                customStyle={{
                    margin: 0,
                    borderRadius: "0",
                    padding: "1rem",
                    backgroundColor: "#0d0d0d",
                }}
            >
                {code}
            </SyntaxHighlighter>

            {/* Terminal Output */}
            {(output || isRunning) && (
                <div className="terminal-wrapper">
                    <div className="terminal-bar">
                        <div className="dots">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <span className="terminal-title">Terminal Output</span>
                    </div>
                    <pre
                        className={`terminal-output ${error ? "has-error" : ""}`}
                    >
                        <code>{output}</code>
                    </pre>
                </div>
            )}
        </div>
    );
}
