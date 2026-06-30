import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Send } from "lucide-react";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { BACKEND_URL } from "@/config";
import { useRouter } from "next/dist/client/components/navigation";

export  function Prompt(){
    const [prompt, setPrompt] = useState("");
    const { getToken } = useAuth();
    const router = useRouter();
    return(
        <div>
            <Textarea>
                <div className = "flex justify-end">
                <Button onClick={async () => {
                    const token = await getToken();
                    const response = await axios.post(`${BACKEND_URL}/project`, {
                        prompt: prompt,
                    },{
                        headers: {
                            "Authorization": `Bearer ${token}`
                        }
                    }
                )
                await axios.post(`${BACKEND_URL}/prompts`,{
                    projectId: response.data.projectId,
                    prompt: prompt,
                })
                router.push(`/project/${response.data.projectId}`);
                 
                 }}>
                    <Send />
                </Button>
                </div>
            </Textarea>
        </div>
    )
}