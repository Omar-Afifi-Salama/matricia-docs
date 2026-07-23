// src/pages/AboutPage.jsx
import { Link } from "react-router";
import "../css/AboutPage.css";

export default function AboutPage() {
    return (
        <div className="about-page">
            <div className="about-container">
                {/* Hero / Header Section */}
                <header className="about-header">
                    <span className="about-badge">
                        Linear Algebra for Python
                    </span>
                    <h1>About Matricia</h1>
                    <p className="about-subtitle">
                        A lightweight, intuitive, and high-performance Python
                        library designed to make vector and matrix operations
                        simple and expressive.
                    </p>
                </header>

                {/* Features Grid */}
                <section className="about-section">
                    <h2>Key Features</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">📐</div>
                            <h3>Vector Math</h3>
                            <p>
                                Expressive support for N-dimensional vectors
                                with clean syntax for dot products, cross
                                products, and norms.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🔢</div>
                            <h3>Matrix Operations</h3>
                            <p>
                                Intuitive matrix addition, multiplication,
                                determinants, inversions, and transformations.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🚀</div>
                            <h3>Zero Dependencies</h3>
                            <p>
                                Built with clean Python fundamentals, keeping
                                setup fast, lightweight, and easy to run
                                anywhere.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Quick Start CTA */}
                <section className="about-cta">
                    <h2>Ready to get started?</h2>
                    <p>
                        Explore the full interactive documentation and run code
                        snippets right in your browser.
                    </p>
                    <div className="cta-buttons">
                        <Link to="/docs" className="cta-btn primary">
                            Explore Docs
                        </Link>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cta-btn secondary"
                        >
                            GitHub Repository
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
}
