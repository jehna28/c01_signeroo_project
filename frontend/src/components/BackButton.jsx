import { useNavigate } from 'react-router-dom';
import backButtonImg from '../assets/back_button.png';

function BackButton({ fallbackPath = '/translate' }) {
  const navigate = useNavigate();

  const handleBack = () => {
    // Check if there's history to go back to
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(fallbackPath);
    }
  };

  return (
    <button
      onClick={handleBack}
      className="fixed top-24 left-4 z-50 flex items-center justify-center w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 border border-gray-200 cursor-pointer group md:top-28 md:left-6"
      aria-label="Go back"
    >
      <img 
        src={backButtonImg} 
        alt="Back" 
        className="w-5 h-5 object-contain group-hover:scale-110 transition-transform"
      />
    </button>
  );
}

export default BackButton;