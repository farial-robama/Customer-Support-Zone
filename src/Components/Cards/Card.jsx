import React from 'react';
import Container from '../Container/Container';



const Card = () => {
    return (
        <Container>
            <div className='flex justify-between gap-5'>
            <div className="card bg-primary text-primary-content w-full mt-5">
  <div className="card-body flex justify-center items-center">
    <h2 className="card-title text-center">In-Progress</h2>
  </div>
</div>
<div className="card bg-primary text-primary-content w-full mt-5">
  <div className="card-body flex justify-center items-center">
    <h2 className="card-title text-center">Resolved</h2>
  </div>
</div>
        </div>
        </Container>
    );
};

export default Card;