function TechBadge({ name }) {
  return (
    <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-1 
    text-sm font-medium text-sky-300 transition hover:bg-sky-500 hover:text-white">
      {name}
    </span>
  );
}

export default TechBadge;