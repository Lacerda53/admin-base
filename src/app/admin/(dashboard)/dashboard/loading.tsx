export default function DashboardLoading() {
  return (
    <section className="flex flex-col p-5 gap-3 h-full animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-8 w-32 bg-gray-200 rounded"></div>
        <div className="h-10 w-72 bg-gray-200 rounded"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="p-6 rounded-lg bg-gray-200 h-32"></div>
        ))}
      </div>
    </section>
  );
}
