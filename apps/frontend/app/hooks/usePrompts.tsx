import { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_URL } from '@/config';
import { useAuth } from '@clerk/nextjs';

interface Prompt {
    id: string;
    text: string;
    createdAt: Date;
    type: 'user' | 'assistant' | 'system';
}

export function usePrompts(projectId: string) {
    const [prompts, setPrompts] = useState<Prompt[]>([]);
    const { getToken } = useAuth();

    useEffect(() => {
        async function getPrompts() {
        axios.get(`${BACKEND_URL}/prompts/${projectId}`).then((res)=>{
            setPrompts(res.data);
        });
        
        }    
    getPrompts();
    let interval = setInterval(getPrompts, 1000);
    return () => clearInterval(interval);
    
       
    }, []);

    return prompts;
}
