// Page width (1200px) with consistent side padding.
export default function Container({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 print:max-w-none print:px-0 ${className}`}>
      {children}
    </div>
  )
}
