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
                         <div className='bg-[#E0E7FF] px-5 py-2 rounded-md mb-3 text-[#001931]'>
            <p>{ticket.title}</p>
            <p className='flex flex-row items-center gap-2'>
                <svg className='w-6' xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M42 20v19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h21"/><path d="m16 20l10 8L41 7"/></g></svg>
                <span>Completed</span>
            </p>
        </div>
                    ))
                )
            }
                
            </div>

        </div>
    );
};

export default TaskTracker;