
function DateInput({
  label = 'Date of Birth',
  name = 'dob',
  required = false,
  register,
  error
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
        type="date"
        required={required}
        {...register(name)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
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

export default DateInput;
