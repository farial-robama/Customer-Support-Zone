

import { Suspense, useEffect, useState } from 'react'
import './App.css'
import Card from './Components/Cards/Card'
import Navbar from './Components/Navbar/Navbar'

function App() {

  const [tickets, setTickets] = useState([])

  useEffect(() => {
    fetch('/data.json')
    .then(res => res.json())
  .then(data => {
    setTickets(data)
  })
  }, [])

  return (
    <>
      <Navbar></Navbar>

      <Card></Card>

      <Suspense fallback='loading..'>

        <div>
          <div>
            <h1>Customer Tickets</h1>
            <div className='grid md:grid-cols-2 grid-cols-1 gap-4'>
              {tickets.map(ticket =>(
                <div className='ticket bg-[#ffffff] rounded-xl shadow-2xs p-3.5'>
              <div className='flex justify-between'>
                <h3>{ticket.title}</h3>
              <button className='btn'>{ticket.status}</button>
              </div>
              <p>{ticket.description}</p>
              <div className='flex gap-5'>
                <p>{ticket.id}</p>
                <p>{ticket.priority}</p>
                <p>{ticket.customer}</p>
                <p>{ticket.createdAt}</p>
              </div>
            </div>
              ))}
            </div>
            
          </div>
        </div>
      </Suspense>



    </>
  )
}

export default App
