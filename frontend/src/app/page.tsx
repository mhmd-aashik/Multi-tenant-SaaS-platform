"use client";

import { useTenants, useCreateTenant } from "@/features/tenants/tenant.hooks";

export default function Home() {
  const { data, isPending, error } = useTenants();
  const createTenant = useCreateTenant();

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <main className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">TenantFlow</h1>

      <button
        disabled={createTenant.isPending}
        onClick={() =>
          createTenant.mutate({
            name: "Engineering Labs",
            slug: "engineering-labs",
          })
        }
      >
        Create Tenant
      </button>

      {createTenant.error && <p>{createTenant.error.message}</p>}

      {data?.map((tenant) => (
        <div key={tenant.id} className="border p-4 rounded">
          <h2>{tenant.name}</h2>
          <p>{tenant.role}</p>
        </div>
      ))}
    </main>
  );
}
