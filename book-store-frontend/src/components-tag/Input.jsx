
function Input({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  maxLength,
  register,
  error,
}) {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="mb-1 block font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        {...register(name)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 text-amber-900"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default Input;
