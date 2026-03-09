import Spinner from './Spinner.jsx';

function LoadingDialog({ message = 'Translating...' }) {
  return (
    <div className="fixed inset-0 bg-gray-200/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4">
        <Spinner size="large" />
        <p className="text-lg font-semibold text-gray-700">
          {message}
        </p>
      </div>
    </div>
  );
}

export default LoadingDialog;
