import { useState } from 'react'
import Pagination from './Pagination';
import './App.css'

function App() {
  
  // set data
  const data = Array.from({length: 50}, (_, i) => `item ${i + 1}`);



  return (
    <>
      <div>
        <h1>Pagination</h1>
        <Pagination data={data} itemsPerPage={5}/>
      </div>
    </>
  )
}

export default App
