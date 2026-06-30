import { Button } from "@/components/ui/button";

export function TemplateButtons() {
    return (
        <div className="flex space-x-4">
            <Button variant="outline">Chess</Button>
            <Button variant="outline">Weather</Button>
            <Button variant="outline">Todo List</Button>
        </div>
    );
}