import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter,faFacebook,faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Container from '../Container/Container';

const Footer = () => {
    return (
        
        <div className=' bg-black mt-10'>
            <Container>
                <div className='grid md:grid-cols-5 grid-cols-3 gap-10 pt-10 pb-8 items-start'>
            <div className='space-y-2 md:mr-5'>
                <h3 className='text-[#FFFFFF] font-semibold text-md'>CS — Ticket System</h3>
                <p className='text-[#A1A1AA] text-xs font-light'>A reliable helpdesk solution that makes it easy to organize support tickets, improve response times and deliver better customer service.It serves as the unified dashboard where all customer interactions are managed and tracked.</p>

            </div>
            <div className='space-y-2 md:ml-5'>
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
                    <li><a href=""><FontAwesomeIcon className='text-white pr-1.5' icon={faXTwitter}></FontAwesomeIcon>
                        @CS — Ticket System</a></li>
                    <li><a href=""><FontAwesomeIcon className='text-white pr-1.5' icon={faLinkedin}></FontAwesomeIcon>
                        @CS — Ticket System</a></li>
                    <li><a href=""><FontAwesomeIcon className='text-white pr-1.5' icon={faFacebook}></FontAwesomeIcon>
                        @CS — Ticket System</a></li>
                    <li><a href=""><FontAwesomeIcon className='text-white pr-1.5' icon={faEnvelope}></FontAwesomeIcon>
                    support@cst.com</a></li>
                </ul>
            </div>

        </div>

        <p className='text-[#FAFAFA] text-xs border-t border-t-[#E5E7EB]/30 py-4 mt-3 text-center'>© 2025 CS — Ticket System. All rights reserved.</p>

            </Container>
            
        </div>
        
    );
};

export default Footer;
