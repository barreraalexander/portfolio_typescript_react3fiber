"use client";
import { useState, useEffect } from 'react'


import "./Header.css";


export default function Header(){

    const [currentTime, setCurrentTime] = useState<
        string
    >(getCurrentLocalTimeFormatted())
    
    useEffect(() => {
        const interval = setInterval(() => {

            
            setCurrentTime(
                getCurrentLocalTimeFormatted()
            );



        }, 60*1000); // Update every 60 seconds

        return () => clearInterval(interval);
    }, []);




    return (
        <div className='d-flex align-items-center justify-content-evenly p-4'>
            <div className="time-container">
                <p> Miami, FL {currentTime}</p>
            </div>
            <div className='d-none d-md-block typo-3'>
                <h1>
                    BARRERA
                </h1>
            </div>
            <div>
                <a
                    href={`tel:9548828507`}
                    target="_blank"
                    className="link"
                >
                    954-882-8507
                </a>
            </div>
                
        </div>
    )

    
}



const getCurrentLocalTimeFormatted = function (): string {

    const current_time = new Date();
    
    const formatted_time = current_time.toLocaleTimeString(
        'en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });


  
    return formatted_time;
};
