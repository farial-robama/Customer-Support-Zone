import React from 'react';

const TaskTracker = ({inProgress,resolved,handleComplete}) => {
    return (
        <div className='col-span-1'>
            <div >
                <h1 className='text-xl font-semibold text-[#34485A] mb-2.5'>Task Status</h1>
                {inProgress.length === 0 ? <p className='text-[#627382] text-sm'>Select a ticket to add to Task Status</p> : 
                (
                    inProgress.map ((ticket) => (
                         <div className='bg-[#FFFFFF] rounded-md shadow-2xs p-4'>
                <h1 className='font-semibold text-[#34485A]'>{ticket.title}</h1>
                <button onClick={() => handleComplete(ticket)} className='w-full bg-[#02A53B] rounded-md text-white mt-2 py-1.5' >Complete</button>
            </div>

                ))
            )
            }
                
            </div>
            
            <div className='mt-4'>
                <h1 className='text-xl font-semibold text-[#34485A] mb-2.5'>Resolved Task</h1>

                {resolved.length === 0 ? (
                     <p className='text-[#627382] text-sm'>No resolved tasks yet.</p>
                ) :
                (
                    resolved.map((ticket) => (
                         <div className='bg-[#E0E7FF] px-5 py-2 rounded-md mb-3'>
            <p>{ticket.title}</p>
        </div>
                    ))
                )
            }
                
            </div>

        </div>
    );
};

export default TaskTracker;