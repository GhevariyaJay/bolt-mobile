"use client";
import { BACKEND_URL, WORKER_URL } from "@/config";
import { Appbar } from "@/components/Appbar";
import App from "next/app";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePrompts } from "@/app/hooks/usePrompts";
import { useActions } from "@/app/hooks/useActions";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";

export default function ProjectPage({ params }: { params: { projectId: string } }) {

const { prompts } = usePrompts(params.projectId);
const { actions } = useActions(params.projectId);
const [prompt, setPrompt] = useState("");
const { getToken } = useAuth();

    return <div className="flex flex-col items-center justify-center h-full">
        <Appbar />
        <div className="flex flex-col items-center justify-center h-full">
            Chat history
                {prompts.filter((prompt)=> prompt.type === "USER").map((prompt) => (
                    <div key={prompt.id}>
                        {prompt.content}
                    </div>
                ))}
                {actions.map((action) => (
                <div key={action.id}>
                    {action.content}
                </div>
            ))}
        </div>
        <div className= ''>
            <Input value={prompt} onChange={(e) => setPrompt(e.target.value)} />
            <Button onClick={async() => {
                const token = await getToken();
                axios.post(`${BACKEND_URL}/actions`, {
                    projectId: params.projectId,
                    prompt: prompt,
                },{
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
            }}>
                <Send />
            </Button>
        </div>
        <div>
            <iframe src={`${WORKER_URL}/`} width={"100%"} height={"100%"} />
        </div>
    </div>
}