/**
 * @file app/(tabs)/bookings.tsx
 * @description My Bookings tab with status filters and booking history cards.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { BookingCard } from '../../components/bookings/BookingCard';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import {
  useMyBookings,
  type MyBookingsFilter,
} from '../../hooks/useBookings';
import { useAuthStore } from '../../store/authStore';
import type { BookingSummary } from '../../types';

type BookingTab = 'all' | MyBookingsFilter;

const FILTER_TABS: { key: BookingTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
];

const EMPTY_COPY: Record<BookingTab, { title: string; subtitle: string }> = {
  all: {
    title: 'No adventures yet',
    subtitle: 'Start exploring and book your first trip!',
  },
  upcoming: {
    title: 'No upcoming trips',
    subtitle: 'Your next adventure is just a search away.',
  },
  completed: {
    title: 'No completed trips yet',
    subtitle: 'Complete a trip and it will show up here.',
  },
  cancelled: {
    title: 'No cancelled bookings',
    subtitle: 'All your bookings are active — great!',
  },
};

function SkeletonCard(): React.ReactElement {
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View style={[styles.skeletonCard, { opacity }]}>
      <View style={styles.skeletonImage} />
      <View style={styles.skeletonBody}>
        <View style={styles.skeletonShortLine} />
        <View style={styles.skeletonTitleLine} />
        <View style={styles.skeletonMediumLine} />
        <View style={styles.skeletonMetaLine} />
      </View>
    </Animated.View>
  );
}

function LoadingSkeletons(): React.ReactElement {
  return (
    <View accessibilityElementsHidden>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </View>
  );
}

interface EmptyStateProps {
  tab: BookingTab;
}

function EmptyState({ tab }: EmptyStateProps): React.ReactElement {
  const browsePackages = useCallback(() => {
    router.push('/(tabs)/search' as never);
  }, []);

  const copy = EMPTY_COPY[tab];

  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Ionicons name="calendar-outline" size={32} color="#0F766E" />
      </View>
      <Text style={styles.emptyTitle}>{copy.title}</Text>
      <Text style={styles.emptySubtitle}>{copy.subtitle}</Text>
      {tab === 'all' ? (
        <Button
          label="Browse Packages"
          onPress={browsePackages}
          fullWidth
          style={styles.emptyButton}
        />
      ) : null}
    </View>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }): React.ReactElement {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Ionicons name="cloud-offline-outline" size={32} color="#0F766E" />
      </View>
      <Text style={styles.emptyTitle}>Bookings could not be loaded</Text>
      <Text style={styles.errorCopy}>Pull to refresh or try again.</Text>
      <Button label="Retry" variant="outline" onPress={onRetry} fullWidth />
    </View>
  );
}

function AuthGuard(): React.ReactElement {
  const handleLogin = useCallback(() => {
    router.push('/(auth)/login' as never);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.guard}>
        <View style={styles.guardIcon}>
          <Ionicons name="lock-closed-outline" size={30} color="#0F766E" />
        </View>
        <Text style={styles.guardTitle}>Login to view bookings</Text>
        <Button label="Login" onPress={handleLogin} fullWidth style={styles.guardButton} />
      </View>
    </SafeAreaView>
  );
}

export default function MyBookingsScreen(): React.ReactElement {
  const [activeTab, setActiveTab] = useState<BookingTab>('all');
  const user = useAuthStore((state) => state.user);
  const authLoading = useAuthStore((state) => state.isLoading);
  const filter = activeTab === 'all' ? undefined : activeTab;
  const bookingsQuery = useMyBookings(filter);

  const handleRefresh = useCallback(() => {
    void bookingsQuery.refetch();
  }, [bookingsQuery]);

  const handleRetry = useCallback(() => {
    void bookingsQuery.refetch();
  }, [bookingsQuery]);

  const renderBooking: ListRenderItem<BookingSummary> = useCallback(
    ({ item }) => <BookingCard booking={item} />,
    []
  );

  const renderHeader = useCallback(
    () => (
      <>
        {/* ── Page header ───────────────────────────────── */}
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <Text style={styles.screenTitle}>My Bookings</Text>
            <Text style={styles.headerEmoji}>✈️</Text>
          </View>
          <Text style={styles.headerSubtitle}>Track your adventures</Text>
        </View>

        {/* ── Filter chips ──────────────────────────────── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScrollContent}
          style={styles.tabsScroll}
          accessibilityRole="tablist"
        >
          {FILTER_TABS.map((tab) => {
            const selected = tab.key === activeTab;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={({ pressed }) => [
                  styles.tab,
                  selected ? styles.tabSelected : styles.tabUnselected,
                  pressed ? styles.tabPressed : null,
                ]}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                accessibilityLabel={`${tab.label} bookings`}
              >
                <Text
                  style={[
                    styles.tabLabel,
                    selected ? styles.tabLabelSelected : styles.tabLabelUnselected,
                  ]}
                  numberOfLines={1}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </>
    ),
    [activeTab]
  );

  const renderEmpty = useCallback(() => {
    if (bookingsQuery.isLoading || authLoading) return <LoadingSkeletons />;
    if (bookingsQuery.isError) return <ErrorState onRetry={handleRetry} />;
    return <EmptyState tab={activeTab} />;
  }, [
    activeTab,
    authLoading,
    bookingsQuery.isError,
    bookingsQuery.isLoading,
    handleRetry,
  ]);

  if (!authLoading && !user) {
    return <AuthGuard />;
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <FlatList
        data={bookingsQuery.isLoading ? [] : bookingsQuery.data ?? []}
        renderItem={renderBooking}
        keyExtractor={(booking) => booking.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={bookingsQuery.isRefetching && !bookingsQuery.isLoading}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        initialNumToRender={6}
        windowSize={7}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 128,
    paddingHorizontal: 20,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    paddingBottom: 16,
    paddingTop: 20,
  },
  headerTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  screenTitle: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  headerEmoji: {
    fontSize: 22,
  },
  headerSubtitle: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },

  // ── Filter chip tabs (horizontal scroll) ──────────────────────────────────
  tabsScroll: {
    marginBottom: 16,
    marginHorizontal: -20,
  },
  tabsScrollContent: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 2,
  },
  tab: {
    alignItems: 'center',
    borderRadius: 999,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tabSelected: {
    backgroundColor: '#0F766E',
  },
  tabUnselected: {
    backgroundColor: '#F0FDFA',
  },
  tabPressed: {
    opacity: 0.8,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    textAlign: 'center',
  },
  tabLabelSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  tabLabelUnselected: {
    color: '#0F172A',
  },

  // ── Skeleton cards ────────────────────────────────────────────────────────
  skeletonCard: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 20,
    flexDirection: 'row',
    marginBottom: 12,
    minHeight: 142,
    padding: 14,
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  skeletonImage: {
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    height: 80,
    marginRight: 14,
    width: 80,
  },
  skeletonBody: {
    flex: 1,
  },
  skeletonShortLine: {
    backgroundColor: '#E2E8F0',
    borderRadius: 5,
    height: 10,
    marginBottom: 8,
    width: '34%',
  },
  skeletonTitleLine: {
    backgroundColor: '#E2E8F0',
    borderRadius: 5,
    height: 16,
    marginBottom: 8,
    width: '88%',
  },
  skeletonMediumLine: {
    backgroundColor: '#E2E8F0',
    borderRadius: 5,
    height: 11,
    marginBottom: 10,
    width: '55%',
  },
  skeletonMetaLine: {
    backgroundColor: '#E2E8F0',
    borderRadius: 5,
    height: 12,
    width: '70%',
  },

  // ── Empty / error states ──────────────────────────────────────────────────
  emptyState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 360,
    paddingHorizontal: 22,
    paddingVertical: 36,
  },
  emptyIcon: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 24,
    height: 72,
    justifyContent: 'center',
    marginBottom: 18,
    width: 72,
  },
  emptyTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: 6,
  },
  errorCopy: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 18,
    textAlign: 'center',
  },

  // ── Auth guard ────────────────────────────────────────────────────────────
  guard: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  guardIcon: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 24,
    height: 72,
    justifyContent: 'center',
    marginBottom: 16,
    width: 72,
  },
  guardTitle: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    marginBottom: 18,
    textAlign: 'center',
  },
  guardButton: {
    minWidth: 160,
  },
});
