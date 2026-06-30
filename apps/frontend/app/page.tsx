import { Button } from "@/components/ui/button";
import { Appbar } from "@/components/Appbar";
import  { Prompt }   from "../components/Prompt";
import { TemplateButtons } from "../components/TemplateButton"; 

export default function Home() {
  return(
    <div className = "p-4">
      <Appbar />
      <div className = "flex flex-col items-center justify-center h-screen">
        <h1 className = "text-4xl font-bold mb-4">Welcome to Bolt Mobile!</h1>
        <p className = "text-lg text-gray-600 mb-8">This is the home page of your Bolt Mobile application.</p>
        <Button size="lg">Get Started</Button>
        <div className = 'pt-4'>
          <Prompt />
        </div>
        <div className = 'pt-4'>
          <TemplateButtons />
        </div>
      </div>
      
    </div>

  )
}