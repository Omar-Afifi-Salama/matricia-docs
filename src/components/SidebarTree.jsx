// src/components/SidebarTree.jsx
import { NavLink } from "react-router";

import "../css/SidebarTree.css";

export default function SidebarTree({ node }) {
    if (!node) return null;

    return (
        <div className="folder-node">
            {/* Folder Header (Hidden for root) */}
            {node.name !== "root" && (
                <div className="folder-header">
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                    <span>{node.name}</span>
                </div>
            )}

            <div className={node.name !== "root" ? "folder-children" : ""}>
                {/* 1. Direct Files in this folder */}
                {node.files.length > 0 && (
                    <ul className="folder-links">
                        {node.files.map((doc) => (
                            <li key={doc.slug}>
                                <NavLink
                                    to={`/docs/${doc.slug}`}
                                    className={({ isActive }) =>
                                        isActive
                                            ? "sidebar-link active"
                                            : "sidebar-link"
                                    }
                                >
                                    {doc.title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                )}

                {/* 2. Recursively Render Subfolders */}
                {Object.values(node.children).map((childFolder) => (
                    <SidebarTree key={childFolder.name} node={childFolder} />
                ))}
            </div>
        </div>
    );
}
