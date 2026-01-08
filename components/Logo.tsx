import { Cherry } from 'lucide-react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Cherry className="h-8 w-8 text-primary" />
      <span className="text-2xl font-bold text-primary">Aura Cosmetic</span>
    </div>
  );
}
