import '../styles/accordion.css';

function Accordion({ title, content }) {
  return (
    <details className="w-4/5 lg:w-3/5 bg-white rounded-lg">
      <summary className="font-semibold text-night-blue text-lg p-4 flex items-center justify-between gap-3">
        <span>{title}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="icon ml-auto shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </summary>
      <p className="text-night-blue pl-4 pr-4 pb-4">{content}</p>
    </details>
  )
}

export default Accordion;