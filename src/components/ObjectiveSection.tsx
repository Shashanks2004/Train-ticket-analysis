import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

interface KeyResult {
  text: string;
  progress: number;
}

interface ObjectiveSectionProps {
  objective: string;
  keyResults: KeyResult[];
}

export const ObjectiveSection = ({ objective, keyResults }: ObjectiveSectionProps) => {
  return (
    <Card className="backdrop-blur-md bg-card/80 border-border/50 p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2">OBJECTIVE</h3>
          <p className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {objective}
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">KEY RESULTS</h4>
          {keyResults.map((kr, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                <p className="text-sm">{kr.text}</p>
              </div>
              <div className="ml-7">
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                    style={{ width: `${kr.progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{kr.progress}% Complete</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
