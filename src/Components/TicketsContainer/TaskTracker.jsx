import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const TaskTracker = ({inProgress,resolved,handleComplete}) => {
    return (
        <div className='col-span-1'>
            <div >
                <h1 className='text-xl font-semibold text-[#34485A] mb-2.5'>Task Status</h1>
                {inProgress.length === 0 ? <p className='text-[#627382] text-sm'>Select a ticket to add to Task Status</p> : 
                (
                    inProgress.map ((ticket) => (
                         <div key={ticket.id} className='bg-[#FFFFFF] rounded-md shadow-2xs md:p-4 p-2 mt-2.5'>
                <h1 className='font-semibold text-[#34485A]'>{ticket.title}</h1>
                <button onClick={() => handleComplete(ticket)} className='w-full bg-[#02A53B] rounded-md text-white md:text-sm text-xs font-semibold mt-2 py-1.5' >Complete</button>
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
                         <div key={ticket.id} className='bg-[#E0E7FF] md:px-5 px-2 py-2 rounded-md shadow-xs mb-3 text-[#001931]'>
            <p>{ticket.title}</p>
            <p className='flex flex-row items-center gap-2 mt-3 font-semibold md:text-sm text-xs'>
                <FontAwesomeIcon icon={faCheck}></FontAwesomeIcon>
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