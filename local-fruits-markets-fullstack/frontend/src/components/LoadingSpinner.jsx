export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="flex min-h-[220px] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600" />
        <p className="mt-4 text-slate-600">{text}</p>
      </div>
    </div>
  );
}
