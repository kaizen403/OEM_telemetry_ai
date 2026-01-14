export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6 px-16 py-32 bg-white text-center dark:bg-black sm:items-start sm:text-left">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Building OEM telemetry workflows.
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Agentic AI workflow and data intelligence for OEM telemetry devices.
        </p>
      </main>
    </div>
  );
}
