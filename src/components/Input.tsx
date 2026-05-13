import { forwardRef } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';

type InputProps = TextInputProps & {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, helperText, error, required, editable = true, style, ...props },
  ref,
) {
  const isDisabled = editable === false;

  return (
    <View className="gap-2">
      {label ? (
        <Text className="text-sm font-semibold text-slate-700">
          {label}
          {required ? <Text className="text-rose-600"> *</Text> : null}
        </Text>
      ) : null}
      <TextInput
        ref={ref}
        editable={editable}
        placeholderTextColor="#94a3b8"
        className={[
          'min-h-12 rounded-3xl border px-4 py-3 text-base text-slate-900 shadow-sm',
          error ? 'border-rose-400 bg-rose-50' : 'border-slate-200 bg-white/90',
          isDisabled ? 'bg-slate-100 text-slate-400' : 'focus:border-fuchsia-400',
        ].join(' ')}
        style={style}
        {...props}
      />
      {error ? <Text className="text-sm font-medium text-rose-600">{error}</Text> : null}
      {!error && helperText ? <Text className="text-sm text-slate-500">{helperText}</Text> : null}
    </View>
  );
});

export default Input;
