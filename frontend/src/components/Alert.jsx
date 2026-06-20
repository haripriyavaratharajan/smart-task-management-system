import { CheckCircle2, XCircle } from "lucide-react";

export default function Alert({ type = "success", message }) {
  if (!message) return null;

  const success = type === "success";

  return (
    <div
      className={`flex items-center gap-2 rounded-md border px-4 py-3 text-sm ${
        success
          ? "border-green-200 bg-green-50 text-green-800"
          : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      {success ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
      <span>{message}</span>
    </div>
  );
}
