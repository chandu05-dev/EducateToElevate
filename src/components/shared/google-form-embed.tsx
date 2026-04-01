type GoogleFormEmbedProps = {
  title: string;
  formUrl?: string;
};

export function GoogleFormEmbed({ title, formUrl }: GoogleFormEmbedProps) {
  if (!formUrl || formUrl === "#") {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-3 text-sm text-slate-600">
          Add your Google Form URL in <code>src/data/site.ts</code> to embed or link it here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <iframe
        src={formUrl}
        title={title}
        className="h-[900px] w-full"
      />
    </div>
  );
}