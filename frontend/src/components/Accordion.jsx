import '../styles/accordion.css';

function Accordion({ title, content }) {
  return (
    <details className="w-full max-w-4xl rounded-lg bg-white shadow-sm">
      <summary className="flex items-center justify-between gap-3 p-3 text-base font-semibold text-night-blue sm:p-4 sm:text-lg">
        <span>{title}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="icon ml-auto shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </summary>
      <p className="px-3 pb-3 text-sm text-night-blue sm:px-4 sm:pb-4 sm:text-base">{content}</p>
    </details>
  )
}

export default Accordion;