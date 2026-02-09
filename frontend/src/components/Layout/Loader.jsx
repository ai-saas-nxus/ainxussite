export default function Loader() {
  return (
    <div className="loader-overlay fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center font-mono text-xs tracking-widest">
      <div className="w-48 h-[1px] bg-border relative overflow-hidden mb-4">
        <div
          className="absolute inset-0 bg-accent animate-[loading_2s_ease-in-out_infinite]"
          style={{ width: '50%' }}
        />
      </div>
      <span className="text-accent animate-pulse">INITIALIZING NEURAL NEXUS...</span>
    </div>
  )
}
