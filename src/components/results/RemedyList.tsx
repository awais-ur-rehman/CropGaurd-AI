interface RemedyListProps {
  remedies: string[];
  region: string;
  critical?: boolean;
}

export default function RemedyList({ remedies, region, critical = false }: RemedyListProps) {
  if (remedies.length === 0) {
    return (
      <p className="text-soil-600 text-sm italic">
        No specific remedies available for {region}.
      </p>
    );
  }

  return (
    <div className={critical ? 'border-l-[3px] border-blight-red pl-4' : ''}>
      <div className="stagger-children">
        {remedies.map((remedy, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-3"
            style={{ borderBottom: i < remedies.length - 1 ? '1px solid rgba(68,57,46,0.5)' : 'none' }}
          >
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-soil-700 flex items-center justify-center text-xs font-mono font-semibold text-soil-200">
              {i + 1}
            </span>
            <p className="text-base text-soil-200 leading-relaxed pt-0.5">{remedy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
