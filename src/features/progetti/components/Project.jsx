function Project({ title, desc }) {
  return (
    <div className="flex w-full flex-col items-center overflow-hidden rounded-lg border-2 border-orange-200 text-neutral-700">
      <div className="h-[150px] w-full bg-orange-200"></div>
      <div className="py-4 text-center">
        <h2 className="text-xl font-thin uppercase italic">{title}</h2>
        <div className="mx-auto mt-3 h-[1px] w-[90%] bg-neutral-400"></div>
        <p className="mt-3 font-medium">{desc}</p>
      </div>
    </div>
  );
}

export { Project };
