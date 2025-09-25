import React from 'react';
import Container from '../Container/Container';

const CustomerTickets = ({tickets, setTickets,inProgress,resolved,handleAddToTaskStatus, handleComplete}) => {
    return (
        <Container>
            <div className='grid grid-cols-3 gap-4 p-4 mt-6'>
          <div className='right-side col-span-2'>
            <h1 className='text-xl font-bold mb-2.5'>Customer Tickets</h1>
            <div className='grid md:grid-cols-2 grid-cols-1 gap-4'>
              {tickets.map(ticket =>(
                <div key={ticket.id} onClick={() => handleAddToTaskStatus(ticket)} className='cursor-pointer ticket bg-[#ffffff] rounded-md shadow-2xs p-3.5'>
              <div className='flex justify-between'>
                <h3 className='font-semibold'>{ticket.title}</h3>
              <button className={`py-1 px-2 flex items-center gap-1.5 rounded-2xl ${ticket.status === "Open" ? "bg-[#B9F8CF]" : ticket.status === "In Progress"? " bg-[#F8F3B9]" : "bg-[#eed9db]" }`}>
                <span className={`w-3 h-3 rounded-full ${ticket.status === "Open" ? " bg-[#02A53B]" : ticket.status === "In Progress"? "bg-[#FEBB0C]" : "bg-[#f0616f]" }`}>{}</span> 
                <span className={` ${ticket.status === "Open" ? "text-[#0B5E06]" : ticket.status === "In Progress"? "text-[#9C7700]" : "text-[#F83044] " }`}>
                  {ticket.status}</span>
                  </button>
              </div>
              <p className='text-[#627382] text-sm'>{ticket.description}</p>
              <div className='flex gap-5 items-center text-[#627382] text-xs'>
                <p>{ticket.id}</p>
                <span className={`py-2 text-2xs ${ticket.priority === "HIGH PRIORITY" ? "text-[#F83044]" : ticket.priority === "MEDIUM PRIORITY" ? "text-[#FEBB0C]" : "text-[#02A53B]"}`}>{ticket.priority}</span>
                <p>{ticket.customer}</p>
                <p>{ticket.createdAt}</p>
              </div>
            </div>
              ))}
            </div>
            
          </div>
        <div className='left-side col-span-1'>
            <div >
                <h1 className='text-xl font-bold'>Task Status</h1>
                {inProgress.length === 0 ? <p className='text-[#627382] text-sm'>Select a ticket to add to Task Status</p> : 
                (
                    inProgress.map ((ticket) => (
                         <div>
                <h1>{ticket.title}</h1>
                <button onClick={() => handleComplete(ticket)} className='w-full bg-[#02A53B] rounded-md' bg->Complete</button>
            </div>

                ))
            )
            }
                
            </div>
            

            <div className='mt-4'>
                <h1 className='text-xl font-bold'>Resolved Task</h1>

                {resolved.length === 0 ? (
                     <p className='text-[#627382] text-sm'>No resolved tasks yet.</p>
                ) :
                (
                    resolved.map((ticket) => (
                         <div className='bg-[#E0E7FF] px-5 py-2 rounded-md'>
            <p>{ticket.title}</p>
        </div>
                    ))
                )
            }
                
            </div>

        </div>
        
        </div>


       


        




        </Container>
    );
};

export default CustomerTickets;