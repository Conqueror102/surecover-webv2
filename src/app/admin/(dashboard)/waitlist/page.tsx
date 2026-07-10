import { getPrisma } from "@/lib/prisma";
import Link from "next/link";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default async function WaitlistPage() {
  const prisma = getPrisma();
  const allEntries = await prisma.waitlistEntry.findMany({
    orderBy: { createdAt: "desc" },
  });

  // Calculate Stats
  const totalSignups = allEntries.length;
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const newThisWeek = allEntries.filter((e) => e.createdAt >= oneWeekAgo).length;

  const roleCount = allEntries.reduce((acc, entry) => {
    acc[entry.role] = (acc[entry.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Waitlist Dashboard</h1>

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6 border border-gray-100">
          <dt className="truncate text-sm font-medium text-gray-500">Total Signups</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-tight text-brand-600">{totalSignups}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6 border border-gray-100">
          <dt className="truncate text-sm font-medium text-gray-500">New This Week</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-tight text-brand-600">{newThisWeek}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6 border border-gray-100">
          <dt className="truncate text-sm font-medium text-gray-500">Pharmacies</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-tight text-brand-600">{roleCount["pharmacy"] || 0}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6 border border-gray-100">
          <dt className="truncate text-sm font-medium text-gray-500">Doctors</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-tight text-brand-600">{roleCount["doctor"] || 0}</dd>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white shadow rounded-lg border border-gray-200">
        <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
          <h3 className="text-base font-semibold leading-6 text-gray-900">Recent Entries</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="hidden sm:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th scope="col" className="hidden md:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date Joined
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {allEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <Link href={`/admin/waitlist/${entry.id}`} className="hover:text-brand-600 hover:underline">
                      {entry.fullName}
                    </Link>
                  </td>
                  <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {entry.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                    {entry.role}
                  </td>
                  <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {dateFormatter.format(entry.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset capitalize ${
                      entry.status === 'approved' ? 'bg-green-50 text-green-700 ring-green-600/20' :
                      entry.status === 'rejected' ? 'bg-red-50 text-red-700 ring-red-600/20' :
                      entry.status === 'contacted' ? 'bg-yellow-50 text-yellow-700 ring-yellow-600/20' :
                      'bg-blue-50 text-blue-700 ring-blue-700/10'
                    }`}>
                      {entry.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link
                      href={`/admin/waitlist/${entry.id}`}
                      className="text-brand-600 hover:text-brand-900 font-semibold"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {allEntries.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-500">
                    No waitlist entries yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
