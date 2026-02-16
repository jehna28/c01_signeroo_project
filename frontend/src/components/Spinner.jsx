export default function Spinner({size= 'medium', className = '' }) {
    const spinnerSize = {
        small: 'w-6 h-6',
        medium: 'w-12 h-12',
        large: 'w-16 h-16'
    }
    return (
    <div className={`flex ${className}`}>
      <div className={`animate-spin ${spinnerSize[size] || spinnerSize.medium} border-4 border-blue-500 border-t-transparent rounded-full`}></div>
    </div>
  );
}