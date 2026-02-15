interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-soil-900 rounded-card p-5 border border-soil-700/30 ${className}`}>
      {children}
    </div>
  );
}
