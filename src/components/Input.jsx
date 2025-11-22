function Input({ type = "text", placeholder, value, onChange, label, icon }) {
  return (
    <div>
      {label && (
        <label
          className="block mb-2 font-primary font-medium"
          style={{ color: 'var(--colors-fonts-second)', fontSize: '14px' }}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            borderColor: 'var(--colors-grey-mid)',
            color: 'var(--colors-fonts-second)',
            fontSize: '14px',
          }}
          className="w-full h-[50px] px-[15px] py-[10px] border-[1.4px] rounded-[10px] font-primary font-medium focus:outline-none transition-colors"
          onFocus={(e) => e.currentTarget.style.borderColor = 'var(--colors-blue)'}
          onBlur={(e) => e.currentTarget.style.borderColor = 'var(--colors-grey-mid)'}
        />
        {icon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

export default Input
