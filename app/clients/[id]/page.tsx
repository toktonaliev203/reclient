import ClientProfile from "../../components/ClientProfile";

export default async function ClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-[#FAFAF7] p-8">
      <div className="max-w-5xl mx-auto">
        <ClientProfile
          clientId={Number(id)}
        />
      </div>
    </main>
  );
}