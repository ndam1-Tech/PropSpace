export const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16">
    <div className="w-10 h-10 border-4 border-green-800 border-t-transparent rounded-full animate-spin mb-3"></div>
    <p className="text-gray-500">{message}</p>
  </div>
);

export const EmptyState = ({ message = 'No results found.' }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="text-5xl mb-3">📭</div>
    <p className="text-gray-500">{message}</p>
  </div>
);

export const ErrorState = ({ message = 'Something went wrong.', onRetry }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="text-5xl mb-3">⚠️</div>
    <p className="text-red-500 mb-3">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="bg-green-800 text-white px-4 py-2 rounded-md hover:bg-green-900 transition"
      >
        Try Again
      </button>
    )}
  </div>
);