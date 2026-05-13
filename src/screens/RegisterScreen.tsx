import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Button } from '@/components/Button';
import Input from '@/components/Input';
import ScreenBackdrop from '@/components/ScreenBackdrop';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function RegisterScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { signUp, signInWithGoogle, googleAuthAvailable } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailSubmitting, setEmailSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSignUp = async () => {
    try {
      setEmailSubmitting(true);
      setError('');

      if (password !== confirmPassword) {
        throw new Error('Passwords do not match.');
      }

      await signUp(email, password);
      showToast('Account created successfully', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to create account';
      setError(message);
      showToast(message, 'error');
    } finally {
      setEmailSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setGoogleSubmitting(true);
      setError('');
      await signInWithGoogle();
      showToast('Account created with Google', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to create account with Google';
      setError(message);
      showToast(message, 'error');
    } finally {
      setGoogleSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-slate-950"
    >
      <ScreenBackdrop variant="dark" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: 20, paddingVertical: 32 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-5 rounded-[32px] border border-white/10 bg-white/10 p-5 shadow-2xl">
          <View className="mb-4 flex-row items-center justify-between">
            <View className="rounded-full bg-cyan-500/20 px-3 py-1">
              <Text className="text-xs font-bold uppercase tracking-[3px] text-cyan-100">Join the vibe</Text>
            </View>
            <Text className="text-xs font-semibold uppercase tracking-[2px] text-amber-100">New account</Text>
          </View>
          <Text className="text-4xl font-black leading-tight text-white">Create account</Text>
          <Text className="mt-3 text-base leading-6 text-slate-200">
            Set up your workspace with a bright, playful inventory view that stays fast and tidy.
          </Text>

          <View className="mt-4 flex-row flex-wrap gap-2">
            <View className="rounded-full bg-white/10 px-3 py-2">
              <Text className="text-xs font-semibold text-white">Simple setup</Text>
            </View>
            <View className="rounded-full bg-white/10 px-3 py-2">
              <Text className="text-xs font-semibold text-white">Colorful flow</Text>
            </View>
            <View className="rounded-full bg-white/10 px-3 py-2">
              <Text className="text-xs font-semibold text-white">No clutter</Text>
            </View>
          </View>
        </View>

        <View className="gap-4 rounded-[32px] bg-white/95 p-5 shadow-2xl">
          <Input
            label="Email"
            placeholder="you@example.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Input
            label="Password"
            placeholder="Choose a password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <Input
            label="Confirm password"
            placeholder="Repeat your password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <Button title="Create account" loading={emailSubmitting} onPress={handleEmailSignUp} />

          <View className="flex-row items-center gap-3">
            <View className="h-px flex-1 bg-slate-200" />
            <Text className="text-xs font-bold uppercase tracking-[1px] text-slate-400">or</Text>
            <View className="h-px flex-1 bg-slate-200" />
          </View>

          <Button
            title={googleSubmitting ? 'Connecting...' : 'Create account with Google'}
            loading={googleSubmitting}
            variant="secondary"
            onPress={handleGoogleSignIn}
            disabled={!googleAuthAvailable}
          />
          <Pressable className="items-center rounded-full py-2" onPress={() => navigation.goBack()}>
            <Text className="text-base font-semibold text-slate-700">Back to sign in</Text>
          </Pressable>

          {error ? <Text className="text-sm font-medium text-rose-600">{error}</Text> : null}
          {!googleAuthAvailable ? (
            <Text className="text-sm font-medium text-amber-600">
              Add `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` to show the Google option.
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
