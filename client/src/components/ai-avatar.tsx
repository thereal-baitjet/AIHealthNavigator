import { Bot, Sparkles } from "lucide-react";

interface AIAvatarProps {
  size?: "sm" | "md" | "lg";
  showSparkle?: boolean;
}

export function AIAvatar({ size = "md", showSparkle = false }: AIAvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  };

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  return (
    <div className="relative inline-flex">
      <div 
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg`}
        data-testid="ai-avatar"
      >
        <Bot className={`${iconSizes[size]} text-primary-foreground`} />
      </div>
      {showSparkle && (
        <Sparkles 
          className="absolute -top-1 -right-1 h-4 w-4 text-yellow-500 animate-pulse" 
          fill="currentColor"
        />
      )}
    </div>
  );
}
