export default function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1110px] px-5 xl:px-0 ${className}`}>{children}</div>
}
