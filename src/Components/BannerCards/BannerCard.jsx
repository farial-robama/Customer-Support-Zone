import React from 'react';
import Container from '../Container/Container';
import './BannerCard.css';


const BannerCard = ({inProgressCount,resolvedCount}) => {
    return (
        <Container>
            <div className='flex justify-between gap-5 mt-14'>
            <div className="card  text-primary-content w-full md:h-[250px] h-[180PX] card-bg-1 ">
  <div className="card-body flex justify-center items-center">
    <h2 className="card-title text-center brightness-250 flex flex-col">In-Progress 
        <span className='text-4xl'>{inProgressCount}</span></h2>
  </div>
</div>
<div className="card text-primary-content w-full md:h-[250px] h-[180PX] card-bg-2">
  <div className="card-body flex justify-center items-center">
    <h2 className="card-title text-center brightness-250 flex flex-col">Resolved 
        <span className='text-4xl'>{resolvedCount}</span></h2>
  </div>
</div>
        </div>
        </Container>
    );
};

export default BannerCard;