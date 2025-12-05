import React from "react";

const countdown = (expiry) => {

    const expiryTime = expiry - Date.now();

    if (expiryTime <= 0) 
        return "";

    if (!expiryTime)
        return ""
    
const hours = Math.floor (expiryTime / (1000 * 60 * 60))
    const minutes = Math.floor((expiryTime / (1000 * 60)) % 60)
    const seconds = Math.floor((expiryTime / 1000) % 60);

  return `${hours}h ${minutes}m ${seconds}s`


}

export default countdown;
