/* White marker-style highlight used to pull the eye to the key wins.
   Pass `sweep` (its place in a sequence) to make it keep redrawing itself. */
const Mark = ({ children, sweep }) => {
  const animated = sweep !== undefined;
  return (
    <mark
      className={`rounded-[3px] px-1 py-[1px] font-medium ${
        animated ? "marker-sweep" : "bg-white text-black"
      }`}
      style={animated ? { animationDelay: `${sweep * 0.3}s` } : undefined}
    >
      {children}
    </mark>
  );
};

export default Mark;
