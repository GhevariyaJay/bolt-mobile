import  prismaClient  from 'db/client';
import cors from 'cors';
import express from 'express';
import { authMiddleware } from './middleware';

const app = express();

app.use(express.json());

app.use(cors());

app.post('/project', authMiddleware, async(req, res) => {
    const { prompt } = req.body;
    const userId = req.userId!;
    const description = prompt.split("\n")[0];
    const project = await prismaClient.project.create({
        data: {
            description,
        }
    });
    res.json({ projectId: project.id });
})

app.post('/projects', authMiddleware, async(req, res) => {
  const userId = req.userId!;
    const project = await prismaClient.project.findFirst({
        where: {
            userId
        }
    });
    res.json({ project });
})

app.get('/prompts/:projectId', authMiddleware, async(req, res) => {
    const userId = req.userId!;
    const projectId = req.params.projectId;
    const prompt = await prismaClient.project.findMany({
        where: {
            userId,
            
        }
    });
    res.json({ prompt });
})

app.get('/actions/:projectId', authMiddleware, async(req, res) => {
    const userId = req.userId!;
    const projectId = req.params.projectId;
    const actions = await prismaClient.action.findMany({
        where: {
            userId,
            
        }
    });
    res.json({ prompt });
})



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});