import { Link } from "react-router";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";

import HeroMatrixShowcase from "../components/HeroMatrixShowcase";
import "../css/HomePage.css";

const vectorSnippet = `from matricia import Vector

v = Vector(1, 2, 3)     # < 1, 2, 3 >
u = Vector(x=3, z=5)    # < 3, 0, 5 >

dot_product = u * v     # 18`;

const matrixSnippet = `from matricia import Matrix

m = Matrix([[1, 2, 3], [4, 5, 6]])
n = Matrix([[15, -4, 0], [-12, 6, 1.3]])

k = m + n
# [[16, -2, 3], [-8, 11, 7.3]]`;

export default function HomePage() {
    return (
        <div className="home-container">
            <section className="section-dark hero-section">
                <div className="section-container hero-grid">
                    <div className="hero-visual">
                        <HeroMatrixShowcase />
                    </div>

                    {/* 2. Text Content ON THE RIGHT */}
                    <div className="hero-content">
                        <span className="badge">v1.0.0 Release</span>
                        <h1 className="hero-title">
                            Linear algebra, <br />
                            <span className="highlight">simplified.</span>
                        </h1>
                        <p className="hero-subtitle">
                            A simple, straightforward Python library for linear
                            algebra computations with intuitive operator
                            overloading.
                        </p>

                        <div className="hero-actions">
                            <Link to="/docs" className="btn btn-primary">
                                Get Started
                                {/* Right Arrow Icon */}
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </Link>

                            <a
                                href="https://github.com/Omar-Afifi-Salama/Matricia"
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-secondary"
                            >
                                {/* GitHub Icon */}
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-light">
                <div className="section-container">
                    <div className="section-header">
                        <h2>Built for Native Python Workflows</h2>
                        <p>
                            Expressive linear algebra data types designed around
                            Python's data model and object-oriented
                            architecture.
                        </p>
                    </div>

                    <div className="feature-grid">
                        <div className="feature-card">
                            <h3>📦 5 Core Data Types</h3>
                            <p>
                                Native primitives for <code>Vector</code>,{" "}
                                <code>Matrix</code>, <code>Point</code>,{" "}
                                <code>Line</code>, and <code>Plane</code>{" "}
                                operations.
                            </p>
                        </div>
                        <div className="feature-card">
                            <h3>🐍 Pythonic Syntax</h3>
                            <p>
                                Overloaded dunder methods allow natural
                                arithmetic operators like <code>u * v</code> for
                                dot products and <code>m + n</code> for matrix
                                addition.
                            </p>
                        </div>
                        <div className="feature-card">
                            <h3>⚡ Linear Complexity</h3>
                            <p>
                                Efficient calculations optimized mostly to O(n)
                                time and space complexity.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Quick Start / Installation Block (Dark) */}
            <section className="section-dark">
                <div className="section-container text-center">
                    <h2>Quickstart & Installation</h2>
                    <p className="section-subtitle">
                        Install via pip and start performing linear algebra
                        operations in seconds.
                    </p>

                    <div className="code-box">
                        <code>pip install matricia</code>
                    </div>

                    <div className="code-preview-grid">
                        <div className="code-card">
                            <h4>Vector Operations</h4>
                            <SyntaxHighlighter
                                language="python"
                                style={dracula}
                                customStyle={{
                                    borderRadius: "8px",
                                    padding: "1rem",
                                    fontSize: "0.9rem",
                                    backgroundColor: "#0d0d0d",
                                }}
                            >
                                {vectorSnippet}
                            </SyntaxHighlighter>
                        </div>

                        <div className="code-card">
                            <h4>Matrix Addition</h4>
                            <SyntaxHighlighter
                                language="python"
                                style={dracula}
                                customStyle={{
                                    borderRadius: "8px",
                                    padding: "1rem",
                                    fontSize: "0.9rem",
                                    backgroundColor: "#0d0d0d",
                                }}
                            >
                                {matrixSnippet}
                            </SyntaxHighlighter>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
