import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

// Small screens only. The native dialog gives us focus trapping, Esc and focus return.
const FilterDrawer = ({ onClose, resultsLabel, children }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();

    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => desktop.matches && dialog.close();
    desktop.addEventListener("change", closeOnDesktop);

    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const close = () => dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      aria-label="Filters"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="filter-drawer fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-80 max-w-[85vw] bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2 dark:border-gray-800">
          <p className="text-lg font-bold">Filters</p>
          <button
            type="button"
            onClick={close}
            aria-label="Close filters"
            className="header-btn h-11 w-11 cursor-pointer"
          >
            <FontAwesomeIcon icon={faXmark} size="lg" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain p-4">
          {children}
        </div>
        <div className="border-t border-gray-200 p-4 dark:border-gray-800">
          <button
            type="button"
            onClick={close}
            className="primary-btn !mt-0 active:scale-[0.98]"
          >
            {resultsLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default FilterDrawer;
