import { useState } from "react";

import data from "./data/data.json";

import { Header } from "./components/Header";
import { ExtensionsFilter } from "./components/ExtensionsFilter";
import { ExtensionsContainer } from "./components/ExtensionsContainer";

export const App = () => {
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("All");

  const filteredExtensions = extensions.filter((ext) => {
    if (filter === "Active") return ext.isActive;
    if (filter === "Inactive") return !ext.isActive;
    return true;
  });

  const toggleExtension = (id) => {
    setExtensions((prev) =>
      prev.map((ext) =>
        ext.id === id ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  const removeExtension = (id) => {
    setExtensions((prev) => prev.filter((ext) => ext.id !== id));
  };

  return (
    <main className="w-full min-h-screen bg-linear-to-t dark:from-neutral-900 from-neutral-50 dark:to-neutral-950 to-neutral-150">
      <div className="max-w-294 mx-auto pt-10 pb-16 px-4 md:px-5 lg:px-0">
        <Header />
        <ExtensionsFilter filter={filter} setFilter={setFilter} />
        <ExtensionsContainer
          extensions={filteredExtensions}
          setExtensions={setExtensions}
          toggleExtension={toggleExtension}
          removeExtension={removeExtension}
        />
      </div>
    </main>
  );
};
