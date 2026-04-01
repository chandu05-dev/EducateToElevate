export function DivisionSteps() {
  const steps = [
    "Learn about the mission and goals of the nonprofit.",
    "Complete the school division interest form.",
    "Identify how you would build support at your school.",
    "Prepare to organize volunteers and local service efforts.",
    "Work with the nonprofit to launch your division.",
  ];

  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li
          key={step}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
            {index + 1}
          </span>
          <span className="text-sm font-medium text-slate-700">{step}</span>
        </li>
      ))}
    </ol>
  );
}