// src/utils/loadDocs.js

const docFiles = import.meta.glob("../docs/**/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
});

export const docsList = Object.entries(docFiles).map(([filepath, content]) => {
    // Relative path e.g. "linear-algebra/vectors/01-addition.md"
    const relativePath = filepath.replace("../docs/", "").replace(".md", "");
    const parts = relativePath.split("/");

    const filename = parts.pop().replace(/^\d+-/, "");

    // Raw folder keys without numbers: ["linear-algebra", "vectors"]
    const folderKeys = parts.map((part) => part.replace(/^\d+-/, ""));

    // Formatted breadcrumb names for display: ["Linear Algebra", "Vectors"]
    const breadcrumbs = folderKeys.map((folder) =>
        folder.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    );

    const title = filename
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    // Full unique slug: "linear-algebra/vectors/addition"
    const fullSlug =
        folderKeys.length > 0
            ? `${folderKeys.join("/")}/${filename}`
            : filename;

    return {
        slug: fullSlug,
        title,
        breadcrumbs: breadcrumbs.length > 0 ? breadcrumbs : ["General"],
        folderKeys,
        content,
    };
});

/**
 * Builds a nested folder tree for the sidebar
 */
function buildTree(docs) {
    const root = { name: "root", children: {}, files: [] };

    docs.forEach((doc) => {
        let current = root;

        // Walk through each subfolder level
        doc.folderKeys.forEach((key, index) => {
            if (!current.children[key]) {
                current.children[key] = {
                    name: doc.breadcrumbs[index],
                    children: {},
                    files: [],
                };
            }
            current = current.children[key];
        });

        // Store file at its target folder level
        current.files.push(doc);
    });

    return root;
}

export const docsTree = buildTree(docsList);
