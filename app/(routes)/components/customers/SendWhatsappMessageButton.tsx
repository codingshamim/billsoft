import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function SendWhatsappMessageButton() {
  return (
    <button
      className="p-1.5 md:p-2 text-green-600 hover:bg-blue-50 rounded-lg transition-colors"
      title="Edit"
    >
      <FontAwesomeIcon icon={faWhatsapp} className="text-xs md:text-sm" />
    </button>
  );
}
