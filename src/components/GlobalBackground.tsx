/** Quiet static backdrop: one soft light at the top of the page, so text always stays readable. */
const GlobalBackground = () => (
  <div
    aria-hidden="true"
    className="absolute inset-x-0 top-0 h-[900px] pointer-events-none z-0"
    style={{
      background:
        "radial-gradient(60% 70% at 75% 0%, rgba(34, 211, 238, 0.10) 0%, rgba(56, 130, 246, 0.05) 45%, transparent 100%)",
    }}
  />
);

export default GlobalBackground;
