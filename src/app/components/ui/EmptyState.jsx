import { Inbox } from "lucide-react";

export default function EmptyState({ title, description, action }) {
  return (
    <div className="grid min-h-56 place-items-center border border-dashed border-slate-300 bg-white p-8 text-center">
      <div>
        <Inbox className="mx-auto mb-4 h-8 w-8 text-slate-400" aria-hidden="true" />
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}
