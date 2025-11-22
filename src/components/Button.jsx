function Button({ children, onClick, icon, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: 'var(--colors-blue)',
        color: 'var(--colors-bg-white)',
        fontSize: '14px',
      }}
      className="h-[50px] px-[20px] py-[10px] rounded-[10px] font-primary font-medium flex items-center justify-center gap-[5px] transition-colors hover:opacity-90"
      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--colors-blue-hover)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'var(--colors-blue)'}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}

export default Button
