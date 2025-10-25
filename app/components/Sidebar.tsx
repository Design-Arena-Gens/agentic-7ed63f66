"use client";

import { Page } from "../types";
import { Plus, FileText, Trash2, Menu, X } from "lucide-react";

interface SidebarProps {
  pages: Page[];
  currentPage: Page | null;
  onSelectPage: (page: Page) => void;
  onAddPage: () => void;
  onDeletePage: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({
  pages,
  currentPage,
  onSelectPage,
  onAddPage,
  onDeletePage,
  isOpen,
  onToggle,
}: SidebarProps) {
  return (
    <>
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition lg:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } fixed lg:relative lg:translate-x-0 z-40 w-64 h-full bg-gray-50 border-r border-gray-200 transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-xl font-bold text-gray-900">Notion Clone</h1>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <button
              onClick={onAddPage}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition mb-4"
            >
              <Plus size={16} />
              <span>New Page</span>
            </button>

            <div className="space-y-1">
              {pages.map((page) => (
                <div
                  key={page.id}
                  className={`group flex items-center justify-between px-3 py-2 rounded-lg transition cursor-pointer ${
                    currentPage?.id === page.id
                      ? "bg-gray-200"
                      : "hover:bg-gray-200"
                  }`}
                  onClick={() => onSelectPage(page)}
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <FileText size={16} className="flex-shrink-0 text-gray-600" />
                    <span className="text-sm truncate">
                      {page.title || "Untitled"}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        confirm(`Delete "${page.title || "Untitled"}"?`)
                      ) {
                        onDeletePage(page.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-300 rounded transition"
                  >
                    <Trash2 size={14} className="text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 text-xs text-gray-500">
            <p>{pages.length} page{pages.length !== 1 ? "s" : ""}</p>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
}
