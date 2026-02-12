export default function Table({
  header,
  children,
}: Readonly<{ header?: React.ReactNode; children?: React.ReactNode }>) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          {header || ""}
          <tbody className="divide-y divide-gray-200">{children || ""}</tbody>
        </table>
      </div>
      {/* Pagination */}
    </div>
  );
}
