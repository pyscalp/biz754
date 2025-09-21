import { useFormContext } from 'react-hook-form';

/**
 * FormField component for consistent input rendering with validation feedback.
 * Integrates with react-hook-form.
 * @param {object} props - Component props.
 * @param {string} props.name - The name of the input field (used for react-hook-form registration).
 * @param {string} props.label - The label text for the input field.
 * @param {string} [props.type='text'] - The HTML input type (e.g., 'text', 'email', 'password', 'textarea').
 * @param {string} [props.placeholder=''] - The placeholder text for the input.
 * @param {object} [props.validationRules={}] - React Hook Form validation rules.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for the input.
 */
function FormField({ name, label, type = 'text', placeholder = '', validationRules = {}, className = '' }) {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name];

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name, validationRules)}
          placeholder={placeholder}
          rows="4"
          className={`block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm ${className} ${error ? 'border-red-500' : ''}`}
        ></textarea>
      ) : (
        <input
          id={name}
          type={type}
          {...register(name, validationRules)}
          placeholder={placeholder}
          className={`block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm ${className} ${error ? 'border-red-500' : ''}`}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  );
}

export default FormField;