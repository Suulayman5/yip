import { ActivityIndicator, Text, View } from 'react-native';

type LoadingIndicatorProps = {
  label?: string;
};

export function LoadingIndicator({ label = 'Loading' }: LoadingIndicatorProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 bg-[#fff7ed]">
      <View className="h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg">
        <ActivityIndicator size="small" color="#c026d3" />
      </View>
      <Text className="text-sm font-medium text-slate-600">{label}</Text>
    </View>
  );
}

export default LoadingIndicator;
