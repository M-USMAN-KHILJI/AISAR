import React from 'react';
import { COLORS, FONT_FAMILY, FONT_SIZE } from '../Const/Display';

/**
 * CustomInput
 * Accessible dark-glass input field with optional label, label icon, and leading input icon.
 */
export function CustomInput({
  id,
  label,
  labelIcon,
  leadingIcon,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  autoComplete,
}) {
  return (
    <div className="w-full text-left">
      {label && (
        <label
          htmlFor={id}
          className="mb-2 flex items-center gap-1.5 font-medium"
          style={{
            color: COLORS.primaryText,
            fontFamily: FONT_FAMILY.sans,
            fontSize: FONT_SIZE.sm,
          }}
        >
          <span>{label}</span>
          {labelIcon && (
            <span className="inline-flex items-center opacity-75" aria-hidden="true">
              {labelIcon}
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute left-4 flex items-center"
            style={{ color: COLORS.secondaryText }}
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className="w-full rounded-xl py-4 pr-4 text-base transition-all duration-200 outline-none placeholder:opacity-70 focus:ring-2"
          style={{
            paddingLeft: leadingIcon ? '2.75rem' : '1rem',
            backgroundColor: COLORS.inputBg,
            border: `1px solid ${COLORS.inputBorder}`,
            color: COLORS.primaryText,
            fontFamily: FONT_FAMILY.sans,
            fontSize: FONT_SIZE.sm,
            '--tw-ring-color': COLORS.inputFocusBorder,
          }}
        />
      </div>
    </div>
  );
}
