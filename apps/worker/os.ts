const BASE_WORKER_DIR = process.env.BASE_WORKER_DIR || "/worker";

if(!Bun.file(BASE_WORKER_DIR).exists()) {
    Bun.write(BASE_WORKER_DIR, "");
}

export async function onFileUpdate(filePath: string, fileContent: string, projectId: string) {
    await Bun.write(`${BASE_WORKER_DIR}/${filePath}`, fileContent);
    await prismaClient.action.create({
        data: {
            projectId,
            content: `Update file ${filePath}`,
            type: "FILE_UPDATE",
        }
    
})


export async function onShellCommand(shellCommand: string,) {

    const command = shellCommand.split("&&");
    for (const cmd of command) {
        console.log(`Executing shell command: ${cmd}`);
        const result = await Bun.spawnSync({
            cmd: command.split(" "), cwd: BASE_WORKER_DIR, 
        });
       prismaClient.action.create({
        data: {
            projectId,
            content: `Execute shell command: ${cmd}`,
        }
    })
}
}
}