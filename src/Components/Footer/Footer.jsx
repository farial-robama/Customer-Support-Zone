import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter,faFacebook,faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Container from '../Container/Container';

const Footer = () => {
    return (
        
        <div className=' bg-black mt-10'>
            <Container>
                <div className='grid grid-cols-5 gap-10 pt-10 pb-6 items-start'>
            <div className='space-y-2 mr-5'>
                <h3 className='text-[#FFFFFF] font-semibold text-md'>CS — Ticket System</h3>
                <p className='text-[#A1A1AA] text-xs font-light'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

            </div>
            <div className='space-y-2 ml-5'>
                <h4 className='text-[#FFFFFF] text-sm'>Company</h4>
                <ul className='text-[#A1A1AA] text-xs font-light space-y-2'>
                    <li>About Us</li>
                    <li>Our Mission</li>
                    <li>Contact Sales</li>
                </ul>
            </div>
            <div className='space-y-2'>
                <h4 className='text-[#FFFFFF] text-sm'>Services</h4>
                <ul className='text-[#A1A1AA] text-xs font-light space-y-2'>
                    <li>Products & Services</li>
                    <li>Customer Stories</li>
                    <li>Download Apps</li>
                </ul>

            </div>
            <div className='space-y-2'>
                <h4 className='text-[#FFFFFF] text-sm'>Information</h4>
                <ul className='text-[#A1A1AA] text-xs font-light space-y-2'>
                    <li>Privacy Policy</li>
                    <li>Terms & Conditions</li>
                    <li>Join Us</li>
                </ul>

            </div>
            <div className='space-y-2'>
                <h4 className='text-[#FFFFFF] text-sm'>Social Links</h4>
                <ul className='text-[#A1A1AA] text-xs font-light space-y-2'>
                    <li><a href=""><FontAwesomeIcon className='text-white' icon={faTwitter}></FontAwesomeIcon>
                        @CS — Ticket System</a></li>
                    <li><a href=""><FontAwesomeIcon className='text-white' icon={faLinkedin}></FontAwesomeIcon>
                        @CS — Ticket System</a></li>
                    <li><a href=""><FontAwesomeIcon className='text-white' icon={faFacebook}></FontAwesomeIcon>
                        @CS — Ticket System</a></li>
                    <li><a href=""><FontAwesomeIcon className='text-white' icon={faEnvelope}></FontAwesomeIcon>
                    support@cst.com</a></li>
                </ul>
            </div>

        </div>

        <p className='text-[#FAFAFA] text-xs border-t-1 border-[#A1A1AA] pt-3 pb-3 mt-3 text-center'>© 2025 CS — Ticket System. All rights reserved.</p>

            </Container>
            
        </div>
        
    );
};

export default Footer;
