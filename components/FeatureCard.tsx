import { Card } from "./Card";
import * as Icons from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  iconName: string;
}

export function FeatureCard({ title, description, iconName }: FeatureCardProps) {
  // @ts-ignore
  const Icon = Icons[iconName] || Icons.Zap;

  return (
    <Card className="flex flex-col items-start group">
      <div className="p-4 bg-white text-black mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </Card>
  );
}
