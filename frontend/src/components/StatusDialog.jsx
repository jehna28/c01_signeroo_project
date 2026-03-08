function StatusDialog({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="fixed inset-0 bg-gray-200/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4 max-w-md w-full mx-4">
        <p className="text-lg font-semibold text-gray-700 text-center">
          {message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-blue-950 text-white text-base py-2 px-4 hover:opacity-90 cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default StatusDialog;
