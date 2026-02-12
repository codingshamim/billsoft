export default function TableHeader({
  headerData,
}: Readonly<{ headerData: { id: number; headerName: string }[] }>) {
  return (
    <thead className="bg-gray-50  border-b border-gray-200">
      <tr className="hidden  md:table-row">
        {headerData.length > 0 &&
          headerData.map((headerItem) => (
            <th
              key={headerItem.id}
              className={`px-3 md:px-6 py-3 md:py-4 text-left ${headerItem?.headerName === "Actions" && "text-center"} text-xs font-semibold text-gray-600 uppercase tracking-wider`}
            >
              {headerItem.headerName}
            </th>
          ))}
      </tr>
    </thead>
  );
}
