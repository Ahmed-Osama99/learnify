const ResultsMessage = ({ title, text, actionLabel, onAction, role }) => (
  <div
    role={role}
    className="mt-6 rounded-2xl border border-gray-300 bg-white px-6 py-12 text-center dark:border-gray-800 dark:bg-gray-900"
  >
    <h2 className="text-xl font-bold">{title}</h2>
    <p className="mt-2 text-gray-600 dark:text-gray-400">{text}</p>
    <button
      type="button"
      onClick={onAction}
      className="mt-6 cursor-pointer rounded-full bg-primary-600 px-6 py-3 font-semibold text-white transition duration-150 hover:bg-primary-700 active:scale-95"
    >
      {actionLabel}
    </button>
  </div>
);

export default ResultsMessage;
