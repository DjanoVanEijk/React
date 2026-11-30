import React, { useEffect, useState } from 'react';

const Clock = () => {
    const [currentTime, setCurrentTime] = useState(new Date())

    useEffect(() => {
    const interval = setInterval( ()=>{
    setCurrentTime(new Date())
    }, 1000)

    return() =>{clearInterval(interval);
    };

    }, []);

    return (

        <p>{currentTime.toLocaleTimeString()}</p>
    );
}
 
export default Clock;