import { View } from 'react-native';

type ScreenBackdropProps = {
  variant?: 'dark' | 'light';
};

export function ScreenBackdrop({ variant = 'light' }: ScreenBackdropProps) {
  if (variant === 'dark') {
    return (
      <View pointerEvents="none" className="absolute inset-0 overflow-hidden bg-slate-950">
        <View className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/25" />
        <View className="absolute -right-20 top-24 h-64 w-64 rounded-full bg-cyan-400/20" />
        <View className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-amber-300/20" />
        <View className="absolute right-10 top-1/2 h-28 w-28 rounded-full bg-white/10" />
      </View>
    );
  }

  return (
    <View pointerEvents="none" className="absolute inset-0 overflow-hidden bg-[#fff7ed]">
      <View className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-fuchsia-300/35" />
      <View className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-cyan-300/30" />
      <View className="absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-amber-300/35" />
      <View className="absolute right-10 top-1/2 h-24 w-24 rounded-full bg-violet-300/30" />
    </View>
  );
}

export default ScreenBackdrop;
