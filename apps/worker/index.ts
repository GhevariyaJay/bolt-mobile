import cors from 'cors';
import express from 'express';
import { prismaClient } from 'db/client';
import { authMiddleware } from '../primary-backend/middleware';
import Anthropic from '@anthropic-ai/sdk';
import { systemPrompt } from './systemPrompt';
import { ArtifactProcessor } from './parser'
import { onFileUpdate, onShellCommand } from './os'

const app = express();
app.use(cors());
app.use(express.json());

app.post('/prompt',  async(req, res) => {
    cosnt { prompt, projectId } = req.body;
    const client = new Anthropic()

    await prismaClient.prompt.update({
        data: {
            content: prompt,
            projectId,
            type: 'user'
        }
    })
    const allPrompts = await prismaClient.prompt.findMany({
        where:{
            projectId
        },
        orderedBy:{
            createdAt: 'asc'
        }
    })

    let artifactProcess = new ArtifactProces("", (filePath, fileContent) => onFileUpdate(filePath, fileContent, projectId), (shellCommand) => onShellCommand(shellCommand));
    let artifact = "";

    console.log(allPrompts.map(p)=> ({
        role: p.type === 'user' ? 'user' : 'assistant',
        content: p.content,
    })
)
    system: sytemPrompt,
    model: "claude-3.0",
    max_tokens: 8000
}).on('text', (text)=>{
    artifactProcessor.append(text);
    ArtifactProcessor.parse()
    artifact+=text;
})
.on('finalMessage', async (message)=>{
    console.log("done!");
    await prismaClient.prompt.create({
        data: {
            content: artifact,
            projectId,
            type: 'SYSTEM'
        }
    })
    await prismaClient.action.create({
        data: {
            content: `System response: 
            done`,
            projectId,
        }
    })
})
.on('error', (error)=>{
    console.error("Error occurred:", error);
})

app.listen(3001, () => {
    console.log('Server is running on port 3001');
})
        
