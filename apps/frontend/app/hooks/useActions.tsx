import { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_URL } from '@/config';
import { useAuth } from '@clerk/nextjs';

interface Action {
    id: string;
    text: string;
    createdAt: Date;
    type: 'user' | 'assistant' | 'system';
}

export function useActions(projectId: string) {
    const [actions, setActions] = useState<Action[]>([]);
    const { getToken } = useAuth();

    useEffect(() => {
        async function getActions() {
        axios.get(`${BACKEND_URL}/actions/${projectId}`).then((res)=>{
            setActions(res.data.actions);
        });
       
        }    
    getActions();
    let interval = setInterval(getActions, 1000);
    return () => clearInterval(interval);
    
       
    }, []);

    return actions;
}
