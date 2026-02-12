import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface StatsCardProps {
  icon: IconDefinition;
  title: string;
  value: string | number;
  iconBg: string;
  iconColor: string;
  prefix?: string;
}

export default function StatsCard({
  icon,
  title,
  value,
  iconBg,
  iconColor,
  prefix,
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
            {prefix && <span className="mr-1">{prefix}</span>}
            {value}
          </h3>
        </div>
        <div
          className={`${iconBg} ${iconColor} w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0`}
        >
          <FontAwesomeIcon icon={icon} className="text-xl md:text-2xl" />
        </div>
      </div>
    </div>
  );
}
