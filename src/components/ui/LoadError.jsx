import ResultsMessage from "./ResultsMessage";

// Place inside a container with tabIndex={-1}: this button disappears on retry,
// so keyboard focus moves to that container instead of being lost.
const LoadError = ({ what, onRetry }) => {
  const retry = (e) => {
    e.currentTarget.closest('[tabindex="-1"]')?.focus({ preventScroll: true });
    onRetry();
  };

  return (
    <ResultsMessage
      role="alert"
      title={`We couldn't load the ${what}`}
      text="Check your connection, then try again."
      actionLabel="Try again"
      onAction={retry}
    />
  );
};

export default LoadError;
