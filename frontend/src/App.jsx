import { useState, useEffect } from 'react'
import './App.css'
import { callApi } from './services/api'

function App() {
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const data = await callApi();
      setMessage(data.message);
    } catch (err) {
      console.log('Error fetching data from api');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h1>hello world</h1>
      {message && <p>API Response: {message}</p>}
    </div>
  )
}

export default App
