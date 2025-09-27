import React from 'react';
import Container from '../Container/Container';
import TaskTracker from './TaskTracker';

const CustomerTickets = ({tickets,inProgress,resolved,handleAddToTaskStatus, handleComplete}) => {
    return (
        <Container>
            <div className='grid grid-cols-3 md:gap-6 gap-3.5 mt-11'>
                {/* left side- customer tickets */}
          <div className='col-span-2'>
            <h1 className='text-xl font-semibold mb-2.5 text-[#34485A]'>Customer Tickets</h1>
            <div className='grid md:grid-cols-2 grid-cols-1 gap-4'>
              {tickets.map(ticket =>(
                <div key={ticket.id} onClick={() => handleAddToTaskStatus(ticket)} className='cursor-pointer ticket bg-[#ffffff] rounded-md shadow-2xs p-3.5'>
              <div className='flex justify-between pb-1.5'>
                <h3 className='font-semibold text-[#001931]'>{ticket.title}</h3>
              <button className={`py-1 px-2 flex items-center gap-1.5 rounded-2xl text-xs font-semibold ${ticket.status === "Open" ? "bg-[#B9F8CF]" : " bg-[#F8F3B9]" }`}>
                <span className={`w-3 h-3 rounded-full ${ticket.status === "Open" ? " bg-[#02A53B]" : "bg-[#FEBB0C]"}`}>{}</span> 
                <span className={` ${ticket.status === "Open" ? "text-[#0B5E06]" :"text-[#9C7700]"}`}>
                  {ticket.status}</span>
                  </button>
              </div>
              <p className='text-[#627382] text-sm pb-1.5'>{ticket.description}</p>
              <div className='flex items-center justify-between gap-6 text-[#627382] text-xs'>
                <div className='md:flex gap-3 items-center'>
                  <p className='font-semibold'>{ticket.id}</p>
                <span className={`py-2 font-semibold ${ticket.priority === "HIGH PRIORITY" ? "text-[#F83044]" : ticket.priority === "MEDIUM PRIORITY" ? "text-[#FEBB0C]" : "text-[#02A53B]"}`}>{ticket.priority}</span>
                </div>
                <div className=' md:flex gap-3 items-center'>
                  <p>{ticket.customer}</p>
                  <p className='flex flex-row items-center gap-1.5'><svg className='w-4' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M19 4h-2V3a1 1 0 0 0-2 0v1H9V3a1 1 0 0 0-2 0v1H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m1 15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7h16Zm0-9H4V7a1 1 0 0 1 1-1h2v1a1 1 0 0 0 2 0V6h6v1a1 1 0 0 0 2 0V6h2a1 1 0 0 1 1 1Z"/></svg>
                <span>{ticket.createdAt}</span></p>
                </div>

              </div>
            </div>
              ))}
            </div>
            
          </div>

          {/* right side- task status */}

         <TaskTracker inProgress={inProgress} resolved={resolved} handleComplete={handleComplete}></TaskTracker>
        
        </div>


        </Container>
    );
};

export default CustomerTickets;