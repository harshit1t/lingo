import { Button } from "@/components/ui/button";

export default function ButtonPage() {
  return (
    <div className="text-3xl font-bold flex flex-col  gap-4">
      <Button variant="default" size="lg">Click Me</Button>
      <Button variant="default" size="lg">Click Me</Button>
    </div>
  );
}
