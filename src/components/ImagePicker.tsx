import { useEffect, useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import * as ExpoImagePicker from 'expo-image-picker';

import { Button } from './Button';

type ImagePickerProps = {
  value?: string;
  onChange?: (uri: string) => void;
  error?: string;
  label?: string;
};

export function ImagePicker({ value = '', onChange, error, label = 'Image' }: ImagePickerProps) {
  const [uri, setUri] = useState(value);
  const [picking, setPicking] = useState(false);

  useEffect(() => {
    setUri(value);
  }, [value]);

  const handlePickImage = async () => {
    try {
      setPicking(true);

      const permission = await ExpoImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Permission needed', 'Please allow photo library access to choose an image.');
        return;
      }

      const result = await ExpoImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 4],
        quality: 0.8,
      });

      if (result.canceled) {
        return;
      }

      const pickedUri = result.assets[0]?.uri;

      if (!pickedUri) {
        Alert.alert('Image unavailable', 'We could not read the selected image.');
        return;
      }

      setUri(pickedUri);
      onChange?.(pickedUri);
    } finally {
      setPicking(false);
    }
  };

  const handleRemoveImage = () => {
    setUri('');
    onChange?.('');
  };

  return (
    <View className="gap-3">
      <Text className="text-sm font-semibold text-slate-700">{label}</Text>
      <View className="overflow-hidden rounded-[28px] border border-dashed border-fuchsia-200 bg-white/85">
        {uri ? (
          <Image className="h-56 w-full" source={{ uri }} />
        ) : (
          <View className="items-center justify-center px-6 py-12">
            <Text className="text-base font-bold text-slate-800">No image selected</Text>
            <Text className="mt-2 text-center text-sm text-slate-500">
              Choose a product photo from your device.
            </Text>
          </View>
        )}
      </View>

      <Button
        title={picking ? 'Opening library...' : uri ? 'Change Image' : 'Choose Image'}
        onPress={handlePickImage}
        loading={picking}
        variant="secondary"
      />
      {uri ? (
        <Text className="text-sm text-slate-500">
          Image selected. It will upload when you submit the product form.
        </Text>
      ) : null}
      {uri ? <Button title="Remove Image" onPress={handleRemoveImage} variant="ghost" /> : null}
      {error ? <Text className="text-sm text-rose-600">{error}</Text> : null}
    </View>
  );
}

export default ImagePicker;
