// src/pages/DocsPage.jsx
import { useParams, Navigate, useNavigate, Link } from "react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import { docsList, docsTree } from "../utils/loadDocs";
import SidebarTree from "../components/SidebarTree";
import InteractiveCodeBlock from "../components/InteractiveCodeBlock";
import "../css/DocsPage.css";

export default function DocsPage() {
    const params = useParams();
    const currentSlug = params["*"];
    const navigate = useNavigate();

    if (!currentSlug && docsList.length > 0) {
        return <Navigate to={`/docs/${docsList[0].slug}`} replace />;
    }

    const currentDoc = docsList.find((doc) => doc.slug === currentSlug);

    if (!currentDoc) {
        return <div className="docs-error">Document not found.</div>;
    }

    return (
        <div className="docs-container">
            {/* Sidebar with Recursive Folder Tree */}
            <aside className="docs-sidebar">
                <button className="back-btn" onClick={() => navigate("/")}>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                    </svg>
                    Return Home
                </button>

                <div className="folder-tree">
                    <SidebarTree node={docsTree} />
                </div>
            </aside>

            {/* Content Area */}
            <main className="docs-content">
                {/* Breadcrumb Bar */}
                <nav className="breadcrumbs" aria-label="Breadcrumb navigation">
                    <Link to="/docs" className="breadcrumb-link">
                        Docs
                    </Link>

                    {currentDoc.breadcrumbs.map((folder, index) => {
                        // Construct path up to the current folder index: e.g. "linear-algebra/vectors"
                        const folderPath = currentDoc.folderKeys
                            .slice(0, index + 1)
                            .join("/");

                        // Find the first document in that subfolder to navigate to
                        const targetDoc = docsList.find((doc) =>
                            doc.slug.startsWith(folderPath),
                        );

                        return (
                            <span key={index} className="breadcrumb-step">
                                <span className="separator">/</span>
                                <Link
                                    to={`/docs/${targetDoc ? targetDoc.slug : folderPath}`}
                                    className="breadcrumb-link"
                                >
                                    {folder}
                                </Link>
                            </span>
                        );
                    })}

                    <span className="separator">/</span>
                    <span className="current-page">{currentDoc.title}</span>
                </nav>

                {/* Markdown Renderer */}
                <article className="markdown-body">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            code({
                                // node,
                                inline,
                                className,
                                children,
                                ...props
                            }) {
                                const match = /language-(\w+)/.exec(
                                    className || "",
                                );
                                const language = match ? match[1] : "";
                                const codeString = String(children).replace(
                                    /\n$/,
                                    "",
                                );

                                // Render interactive runner for Python blocks
                                if (!inline && language === "python") {
                                    return (
                                        <InteractiveCodeBlock
                                            code={codeString}
                                            language={language}
                                        />
                                    );
                                }

                                // Fallback for non-Python inline/block code
                                return !inline && match ? (
                                    <SyntaxHighlighter
                                        style={vscDarkPlus}
                                        language={match[1]}
                                        PreTag="div"
                                        customStyle={{
                                            borderRadius: "8px",
                                            padding: "1rem",
                                            backgroundColor: "#0d0d0d",
                                        }}
                                        {...props}
                                    >
                                        {codeString}
                                    </SyntaxHighlighter>
                                ) : (
                                    <code className="inline-code" {...props}>
                                        {children}
                                    </code>
                                );
                            },
                        }}
                    >
                        {currentDoc.content}
                    </ReactMarkdown>
                </article>
            </main>
        </div>
    );
}
