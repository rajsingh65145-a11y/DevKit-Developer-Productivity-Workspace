import { useEffect, useState } from "react";
import "./CodeSniippetsManager.css";
interface Snippet {
    id: number;
    title: string;
    language: string;
    code: string;
    createdAt: string;
}

const CodeSnippetsManager = () => {
    const [snippet, setSnippet] = useState<Snippet[]>([]);
    const [title, setTitle] = useState<string>("");
    const [language, setLanguage] = useState<string>("javascript");
    const [code, setCode] = useState<string>("");
    const [edit, setEdit] = useState<number | null>(null);
    const [isLoaded, setIsLoaded] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [filterLanguage, setFilterLanguage] = useState<string>("all");
    const [copiedId, setCopiedId] = useState<number | null>(null);

    // Load snippets from LocalStorage
    useEffect(() => {
        try {
            const stored = localStorage.getItem("snippets");
            setSnippet(stored ? JSON.parse(stored) : []);
        } catch (error) {
            console.error("Snippets load nahi ho paye:", error);
            setSnippet([]);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    // Save snippets to LocalStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("snippets", JSON.stringify(snippet));
        }
    }, [snippet, isLoaded]);

    // Reset form
    const resetForm = () => {
        setTitle("");
        setLanguage("javascript");
        setCode("");
        setEdit(null);
    };

    // Save new snippet
    const handleSaveSnippet = () => {
        if (!title.trim() || !code.trim()) {
            alert("Title and code are required!");
            return;
        }

        const newSnippet: Snippet = {
            id: Date.now(),
            title,
            language,
            code,
            createdAt: new Date().toLocaleString(),
        };

        setSnippet((prev) => [...prev, newSnippet]);
        resetForm();
    };

    // Delete snippet
    const handleDeleteSnippet = (id: number) => {
        setSnippet((prev) => prev.filter((item) => item.id !== id));

        if (edit === id) {
            resetForm();
        }
    };

    // Select snippet for editing
    const handleEditSnippet = (id: number) => {
  const snippetToEdit = snippet.find((item) => item.id === id);

  if (!snippetToEdit) return;

  setTitle(snippetToEdit.title);
  setLanguage(snippetToEdit.language);
  setCode(snippetToEdit.code);
  setEdit(id);

  window.scrollTo({ top: 0, behavior: "smooth" });
};

    // Update existing snippet
    const handleUpdateSnippet = () => {
        if (!title.trim() || !code.trim()) {
            alert("Title and code are required!");
            return;
        }

        if (edit !== null) {
            setSnippet((prev) =>
                prev.map((item) =>
                    item.id === edit
                        ? { ...item, title, language, code }
                        : item
                )
            );

            resetForm();
        }
    };

    // Search and language filter
    const filteredSnippets = snippet.filter((item) => {
        const matchesSearch = item.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesLanguage =
            filterLanguage === "all" ||
            item.language === filterLanguage;

        return matchesSearch && matchesLanguage;
    });

    // Copy code
    const handleCopyCode = async (id: number, code: string) => {
        try {
            await navigator.clipboard.writeText(code);

            setCopiedId(id);

            setTimeout(() => {
                setCopiedId((current) => current === id ? null : current);
            }, 2000);
        } catch (error) {
            console.error("Copy failed:", error);
            alert("Unable to copy code!");
        }
    };

    return (
        <div className="snippets-container">

            {/* Snippet Form */}
            <form className="snippet-form" onSubmit={(e) => e.preventDefault()}>

                <h2>
                    {edit === null ? "Create Snippet" : "Edit Snippet"}
                </h2>

                <input
                    type="text"
                    placeholder="Enter title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label>Language</label>

                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                </select>

                <textarea
                    placeholder="Enter code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                />

            {edit === null ? (
  <button type="button" onClick={handleSaveSnippet}>
    Save Snippet
  </button>
) : (
  <>
    <button type="button" onClick={handleUpdateSnippet}>
      Update Snippet
    </button>

    <button type="button" onClick={resetForm}>
      Cancel Edit
    </button>
  </>
)}

            </form>

            {/* Saved Snippets */}
            <h2>Saved Snippets</h2>

            {/* Search and Language Filter */}
            <div className="snippet-controls">

                <input
                    className="search-input"
                    type="text"
                    placeholder="Search by title"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    className="filter-select"
                    value={filterLanguage}
                    onChange={(e) => setFilterLanguage(e.target.value)}
                >
                    <option value="all">All Languages</option>
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                </select>

            </div>

            {/* Empty State and Snippet List */}
            {snippet.length === 0 ? (
                <p className="empty-state">
                    No snippets saved yet! Create your first snippet.
                </p>
            ) : filteredSnippets.length === 0 ? (
                <p className="empty-state">
                    No matching snippets found!
                </p>
            ) : (
                filteredSnippets.map((item) => (
                    <div key={item.id} className="snippet-card">

                        <h3>{item.title}</h3>

                        <span>{item.language}</span>

                        <pre>
                            <code>{item.code}</code>
                        </pre>

                        <p>{item.createdAt}</p>

                        <div className="snippet-actions">

                            <button
                                type="button"
                                onClick={() =>
                                    handleCopyCode(item.id, item.code)
                                }
                            >
                                {copiedId === item.id
                                    ? "Copied! ✓"
                                    : "Copy Code"}
                            </button>

                            <button
                                type="button"
                                onClick={() => handleEditSnippet(item.id)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDeleteSnippet(item.id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))
            )}

        </div>
    );
};

export default CodeSnippetsManager;
