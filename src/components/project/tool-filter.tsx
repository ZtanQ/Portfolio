"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * The tool chosen in the stack that keeps its screens lit in the gallery.
 * Shared state because the two sections are siblings on the home page.
 */
type ToolFilter = {
  tool: string | null;
  setTool: (tool: string | null) => void;
};

const ToolFilterContext = createContext<ToolFilter | null>(null);

export function ToolFilterProvider({ children }: { children: ReactNode }) {
  const [tool, setTool] = useState<string | null>(null);
  return (
    <ToolFilterContext.Provider value={{ tool, setTool }}>
      {children}
    </ToolFilterContext.Provider>
  );
}

export function useToolFilter(): ToolFilter {
  const value = useContext(ToolFilterContext);
  if (!value) throw new Error("useToolFilter needs a ToolFilterProvider");
  return value;
}
