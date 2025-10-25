"use client";

import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";
import { Page } from "./types";

export default function Home() {
  const [pages, setPages] = useState<Page[]>([]);
  const [currentPage, setCurrentPage] = useState<Page | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const savedPages = localStorage.getItem("notion-pages");
    if (savedPages) {
      const parsedPages = JSON.parse(savedPages);
      setPages(parsedPages);
      if (parsedPages.length > 0) {
        setCurrentPage(parsedPages[0]);
      }
    } else {
      const defaultPage: Page = {
        id: Date.now().toString(),
        title: "Untitled",
        content: "",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setPages([defaultPage]);
      setCurrentPage(defaultPage);
    }
  }, []);

  useEffect(() => {
    if (pages.length > 0) {
      localStorage.setItem("notion-pages", JSON.stringify(pages));
    }
  }, [pages]);

  const addPage = () => {
    const newPage: Page = {
      id: Date.now().toString(),
      title: "Untitled",
      content: "",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setPages([...pages, newPage]);
    setCurrentPage(newPage);
  };

  const deletePage = (id: string) => {
    const updatedPages = pages.filter((p) => p.id !== id);
    setPages(updatedPages);
    if (currentPage?.id === id) {
      setCurrentPage(updatedPages[0] || null);
    }
  };

  const updatePage = (id: string, updates: Partial<Page>) => {
    setPages(
      pages.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
      )
    );
    if (currentPage?.id === id) {
      setCurrentPage({ ...currentPage, ...updates, updatedAt: Date.now() });
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar
        pages={pages}
        currentPage={currentPage}
        onSelectPage={setCurrentPage}
        onAddPage={addPage}
        onDeletePage={deletePage}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="flex-1 overflow-hidden">
        {currentPage ? (
          <Editor page={currentPage} onUpdate={updatePage} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <p className="text-xl mb-4">No pages yet</p>
              <button
                onClick={addPage}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Create your first page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
