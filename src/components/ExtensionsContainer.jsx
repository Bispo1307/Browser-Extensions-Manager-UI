export const ExtensionsContainer = ({
  extensions,
  toggleExtension,
  removeExtension,
}) => {
  return (
    <div className="w-full h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {extensions.map((ext) => (
        <div
          key={ext.id}
          className="p-4.5 rounded-2xl dark:border space-y-10 shadow-md dark:border-neutral-600 bg-neutral-0 dark:bg-neutral-800"
        >
          <div className="flex gap-4 items-start">
            <img src={ext.logo} alt="Logo Extension" />
            <div className="flex flex-col gap-1">
              <h4 className="text-neutral-900 dark:text-neutral-0 font-bold text-xl">
                {ext.name}
              </h4>
              <p className="text-base/5 text-neutral-700 dark:text-neutral-300">
                {ext.description}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <button
              onClick={() => removeExtension(ext.id)}
              className="py-1.5 px-5 rounded-3xl cursor-pointer font-medium transition-all border border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-neutral-0 bg-neutral-0 dark:bg-neutral-800 hover:border-none hover:text-neutral-0 dark:hover:text-neutral-900 hover:bg-red-700 focus:border-3 focus:border-red-400 focus:bg-neutral-600"
            >
              Remover
            </button>
            <button
              onClick={() => toggleExtension(ext.id)}
              className={`cursor-pointer relative w-10 h-5 rounded-xl transition ${
                ext.isActive
                  ? "bg-red-700"
                  : "bg-neutral-300 dark:bg-neutral-700"
              }`}
            >
              <div
                className={`absolute top-[5%] left-0.5 w-4.5 h-4.5 rounded-full bg-neutral-0 dark:bg-neutral-50 transition-transform duration-300 ${
                  ext.isActive ? "translate-x-4.5" : "translate-x-0"
                }`}
              ></div>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
