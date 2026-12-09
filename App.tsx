import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const INITIAL_SECONDS = 5 * 60;

export function Countdown() {
  const [remainingSeconds, setRemainingSeconds] = useState(INITIAL_SECONDS);
  const [endTime, setEndTime] = useState<number | null>(null);
  const isRunning = endTime !== null;

  useEffect(() => {
    if (endTime === null) return;

    const interval = setInterval(() => {
      const nextRemaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      setRemainingSeconds(nextRemaining);

      if (nextRemaining === 0) setEndTime(null);
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const start = () => {
    if (remainingSeconds > 0) setEndTime(Date.now() + remainingSeconds * 1000);
  };

  const pause = () => {
    if (endTime === null) return;

    setRemainingSeconds(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)));
    setEndTime(null);
  };

  const reset = () => {
    setEndTime(null);
    setRemainingSeconds(INITIAL_SECONDS);
  };

  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
  const seconds = (remainingSeconds % 60).toString().padStart(2, '0');
  const progress = ((INITIAL_SECONDS - remainingSeconds) / INITIAL_SECONDS) * 100;
  const status = isRunning
    ? 'FOCUS IN PROGRESS'
    : remainingSeconds === 0
      ? 'SESSION COMPLETE'
      : remainingSeconds === INITIAL_SECONDS
        ? 'READY WHEN YOU ARE'
        : 'PAUSED';

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.brand}>MOMENT</Text>
        <View style={styles.sessionTag}>
          <View style={[styles.statusDot, isRunning && styles.statusDotActive]} />
          <Text style={styles.sessionTagText}>FOCUS SESSION</Text>
        </View>
      </View>

      <View style={styles.timerSection}>
        <Text style={styles.eyebrow}>A LITTLE SPACE TO THINK</Text>
        <Text style={styles.timer} accessibilityLiveRegion="polite">
          {minutes}:{seconds}
        </Text>
        <Text style={styles.status}>{status}</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <View style={styles.scaleLabels}>
          <Text style={styles.scaleLabel}>START</Text>
          <Text style={styles.scaleLabel}>05 MIN</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Start countdown"
          disabled={isRunning || remainingSeconds === 0}
          onPress={start}
          style={({ pressed }) => [
            styles.primaryButton,
            (isRunning || remainingSeconds === 0) && styles.buttonDisabled,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.primaryButtonText}>Start</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Pause countdown"
          disabled={!isRunning}
          onPress={pause}
          style={({ pressed }) => [
            styles.secondaryButton,
            !isRunning && styles.buttonDisabled,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.secondaryButtonText}>Pause</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reset countdown"
          onPress={reset}
          style={({ pressed }) => [styles.resetButton, pressed && styles.buttonPressed]}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerRule} />
        <Text style={styles.footerText}>ONE THING AT A TIME</Text>
        <View style={styles.footerRule} />
      </View>
    </View>
  );
}

export default function App() {
  return <Countdown />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4EC',
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  header: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: '#183B35',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0,
  },
  sessionTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#D7DCCF',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E2A36B',
  },
  statusDotActive: {
    backgroundColor: '#348A70',
  },
  sessionTagText: {
    color: '#52665C',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0,
  },
  timerSection: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  eyebrow: {
    color: '#748078',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0,
    marginBottom: 20,
  },
  timer: {
    color: '#183B35',
    fontSize: 88,
    fontVariant: ['tabular-nums'],
    fontWeight: '300',
    includeFontPadding: false,
    lineHeight: 104,
  },
  status: {
    color: '#64756C',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 12,
    marginBottom: 40,
  },
  progressTrack: {
    width: '100%',
    height: 4,
    overflow: 'hidden',
    backgroundColor: '#DCE1D5',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3D8B70',
  },
  scaleLabels: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  scaleLabel: {
    color: '#8A948B',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0,
  },
  controls: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  primaryButton: {
    minHeight: 58,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#183B35',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    minHeight: 58,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#BBC7BB',
    backgroundColor: '#F3F4EC',
  },
  secondaryButtonText: {
    color: '#183B35',
    fontSize: 15,
    fontWeight: '700',
  },
  resetButton: {
    minHeight: 58,
    minWidth: 72,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5E8DE',
  },
  resetButtonText: {
    color: '#52665C',
    fontSize: 14,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  footer: {
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  footerRule: {
    height: 1,
    flex: 1,
    maxWidth: 44,
    backgroundColor: '#CBD2C6',
  },
  footerText: {
    color: '#849087',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0,
  },
});
