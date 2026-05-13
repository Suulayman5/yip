import { View, Text } from 'react-native';

type ToastType = 'success' | 'error' | 'info';

type ToastProps = {
  visible: boolean;
  message: string;
  type?: ToastType;
};

const variantStyles: Record<ToastType, string> = {
  success: 'border-emerald-200 bg-emerald-500',
  error: 'border-rose-200 bg-rose-500',
  info: 'border-cyan-200 bg-slate-900',
};

const textStyles: Record<ToastType, string> = {
  success: 'text-white',
  error: 'text-white',
  info: 'text-white',
};

export function Toast({ visible, message, type = 'info' }: ToastProps) {
  if (!visible || !message) {
    return null;
  }

  return (
    <View className="absolute left-4 right-4 top-6 z-50">
      <View className={['rounded-3xl border px-4 py-3 shadow-lg', variantStyles[type]].join(' ')}>
        <Text className={['text-center text-sm font-semibold', textStyles[type]].join(' ')}>{message}</Text>
      </View>
    </View>
  );
}

export default Toast;
