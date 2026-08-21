import * as icons from 'lucide-react';
import { HelpCircle } from 'lucide-react';

function toPascalCase(name) {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

export default function Icon({ name, className = 'w-6 h-6', ...props }) {
  const LucideIcon = icons[toPascalCase(name || '')] || HelpCircle;
  return <LucideIcon className={className} {...props} />;
}
