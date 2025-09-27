
import { Suspense, useEffect, useState } from 'react'
import './App.css'
import BannerCard from './Components/BannerCards/BannerCard'
import Navbar from './Components/Navbar/Navbar'
import CustomerTickets from './Components/TicketsContainer/CustomerTickets'
import { toast, ToastContainer } from 'react-toastify'
import Footer from './Components/Footer/Footer'
import Spinner from './Components/Spinner'

function App() {

  const [tickets, setTickets] = useState([])
  const[inProgress, setInProgress] = useState([])
  const [resolved, setResolved] = useState([])



  const handleAddToTaskStatus =(ticket) => {
    if (!inProgress.find((t) => t.id === ticket.id)) {
      setInProgress([...inProgress, ticket])
      toast(`Ticket "${ticket.title}" added to Task Status`)
    }
  }


  const handleComplete = (ticket) => {
    setResolved([...resolved, ticket])
    setInProgress(inProgress.filter((t) => t.id !==ticket.id))
    setTickets(tickets.filter((t) => t.id !==ticket.id))
    toast(`Ticket "${ticket.title}" marked as Resolved`)
  }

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

      <BannerCard inProgressCount ={inProgress.length} resolvedCount={resolved.length}></BannerCard>

      <Suspense fallback={<Spinner></Spinner>}>

    <CustomerTickets tickets={tickets} setTickets={setTickets} inProgress={inProgress} resolved={resolved} handleAddToTaskStatus={handleAddToTaskStatus} handleComplete={handleComplete}></CustomerTickets>
      </Suspense>

      <Footer></Footer>

      <ToastContainer></ToastContainer>

    </>
  )
}

export default App
