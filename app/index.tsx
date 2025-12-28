import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useHabit } from '../context/HabitContext';

export default function Index() {
  const { isLoading } = useHabit();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      // Navigate immediately to home screen after data loads
      router.replace('/home');
    }
  }, [isLoading]);

  // Return null - the native splash screen will show while loading
  return null;
}
