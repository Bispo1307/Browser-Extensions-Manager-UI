export const ExtensionsFilter = ({ filter, setFilter }) => {
  return (
    <div className="w-full h-auto flex items-center justify-between flex-col sm:flex-row gap-5 sm:gap-0 mt-18 mb-10 font-noto">
      <h1 className="dark:text-shadow-neutral-900 dark:text-neutral-0 text-4xl font-bold">
        Lista de Extensões
      </h1>
      <div className="flex gap-2.5">
        <button
          onClick={() => setFilter("All")}
          className={`py-2 px-5 rounded-3xl cursor-pointer font-medium transition text-neutral-900 dark:text-neutral-100 bg-neutral-0 shadow-sm dark:bg-neutral-700 dark:border-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-600 focus:border-3 focus:border-red-400 ${
            filter === "All"
              ? "bg-red-500 text-neutral-0 dark:bg-red-500 dark:text-neutral-900 hover:bg-red-700 dark:hover:bg-red-700"
              : "bg-neutral-0 text-neutral-900"
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setFilter("Active")}
          className={`py-2 px-5 rounded-3xl cursor-pointer font-medium transition text-neutral-900 dark:text-neutral-100 bg-neutral-0 shadow-sm dark:bg-neutral-700 dark:border-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-600 focus:border-3 focus:border-red-400 ${
            filter === "Active"
              ? "bg-red-500 text-neutral-0 dark:bg-red-500 dark:text-neutral-900 hover:bg-red-700 dark:hover:bg-red-700"
              : "bg-neutral-0 text-neutral-900"
          }`}
        >
          Ativo
        </button>
        <button
          onClick={() => setFilter("Inactive")}
          className={`py-2 px-5 rounded-3xl cursor-pointer font-medium transition text-neutral-900 dark:text-neutral-100 bg-neutral-0 shadow-sm dark:bg-neutral-700 dark:border-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-600 focus:border-3 focus:border-red-400 ${
            filter === "Inactive"
              ? "bg-red-500 text-neutral-0 dark:bg-red-500 dark:text-neutral-900 hover:bg-red-700 dark:hover:bg-red-700"
              : "bg-neutral-0 text-neutral-900"
          }`}
        >
          Inativo
        </button>
      </div>
    </div>
  );
};
