import { faReceipt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Branding() {
  return (
    <div className="p-6 gradient-bg">
      <h1 className="text-2xl font-bold text-white flex items-center">
        <FontAwesomeIcon icon={faReceipt} className="w-5 mr-3" />
        BillSoft Pro
      </h1>
      <p className="text-gray-100 text-sm mt-1">Billing Management</p>
    </div>
  );
}
