import { useRole } from "@/context/RoleContext";
import { Switch } from "@/components/ui/switch";
import { Shield, Eye } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const RoleToggle = () => {
  const { role, toggleRole, isAdmin } = useRole();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
          <Eye
            className={`h-4 w-4 transition-colors ${!isAdmin ? "text-primary" : "text-muted-foreground"}`}
          />
          <Switch checked={isAdmin} onCheckedChange={toggleRole} />
          <Shield
            className={`h-4 w-4 transition-colors ${isAdmin ? "text-primary" : "text-muted-foreground"}`}
          />
          <span className="text-sm font-medium capitalize">{role}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>Switch between Admin and Viewer roles</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default RoleToggle;
