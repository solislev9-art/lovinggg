export const ScanLines = () => {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-50 opacity-10">
        <div className="absolute w-full h-0.5 bg-primary animate-scan-line" 
             style={{ animationDelay: '0s' }} />
        <div className="absolute w-full h-0.5 bg-primary animate-scan-line" 
             style={{ animationDelay: '4s' }} />
      </div>
      <div className="fixed inset-0 pointer-events-none z-40 bg-gradient-glow opacity-30" />
    </>
  );
};
