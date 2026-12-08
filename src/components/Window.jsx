/** macOS-style window chrome used for the terminal, code editor and image frames. */
export default function Window({ title, className = '', bodyClassName = '', children }) {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="window-title">{title}</span>
      </div>
      <div className={`window-body ${bodyClassName}`}>{children}</div>
    </div>
  )
}
