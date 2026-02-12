/* eslint-disable react/no-unescaped-entities */
export default function PageTitle({
  title,
  children,
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 md:mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
        {title || "Dashboard"}
      </h2>
      <p className="text-gray-600 mt-1 text-sm md:text-base">
        {children || "Welcome back! Here's what's happening today."}
      </p>
    </div>
  );
}
