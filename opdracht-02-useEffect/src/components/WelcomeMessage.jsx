import React, { useEffect, useState } from 'react';

const WelcomeMessage = () => {
    const [message, setMessage] = useState('');

    useEffect(() => {
        const updateWelcomeMessage = () => {
            const currentTime = new Date();
            const hours = currentTime.getHours();
            let newMessage = '';

            if (hours < 12) {
                newMessage = 'Goedemorgen';
            } else if (hours < 18) {
                newMessage = 'Goedemiddag';
            } else {
                newMessage = 'Goedenavond';
            }

            setMessage(newMessage);
        };

        updateWelcomeMessage();
        const welcomeInterval = setInterval(updateWelcomeMessage, 1000);

        return () => clearInterval(welcomeInterval);
    }, []);

    return <p>{message}</p>;
}
 
export default WelcomeMessage;