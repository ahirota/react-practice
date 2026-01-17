'use client';

import { useState } from "react";

export default function LikeButton() {
    // States/Props
    const [likes, setLikes] = useState(0); 

    // Handlers
    function handleClick() {
        setLikes(likes + 1);
    }

    // Component
    return (
        <button onClick={handleClick}>Like ({likes})</button>
    );
}