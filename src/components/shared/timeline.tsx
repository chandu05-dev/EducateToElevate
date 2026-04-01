type TimelineItem = {
  title: string;
  description: string;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="space-y-8">
      {items.map((item, index) => (
        <div key={item.title} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="h-4 w-4 rounded-full bg-blue-700" />
            {index !== items.length - 1 && (
              <div className="mt-2 h-full w-px bg-slate-300" />
            )}
          </div>

          <div className="pb-8">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}