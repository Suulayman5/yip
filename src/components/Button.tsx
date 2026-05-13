import { ActivityIndicator, Pressable, Text, View } from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';

type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  accessibilityLabel?: string;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-fuchsia-600 border border-fuchsia-500',
  secondary: 'bg-cyan-50 border border-cyan-200',
  destructive: 'bg-rose-500 border border-rose-400',
  ghost: 'bg-transparent',
};

const textStyles: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-slate-900',
  destructive: 'text-white',
  ghost: 'text-slate-900',
};

export function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  fullWidth = true,
  accessibilityLabel,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      disabled={isDisabled}
      onPress={onPress}
      className={[
        'min-h-12 flex-row items-center justify-center rounded-3xl px-4 py-3 shadow-sm',
        variantStyles[variant],
        fullWidth ? 'w-full' : 'self-start',
        isDisabled ? 'opacity-60' : 'active:opacity-80',
      ].join(' ')}
    >
      <View className="flex-row items-center gap-2">
        {loading ? <ActivityIndicator color={variant === 'secondary' ? '#0f172a' : '#ffffff'} /> : null}
        <Text className={['text-base font-bold tracking-wide', textStyles[variant]].join(' ')}>{title}</Text>
      </View>
    </Pressable>
  );
}

export default Button;
