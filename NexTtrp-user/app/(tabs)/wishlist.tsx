/**
 * @file app/(tabs)/wishlist.tsx
 * @description Wishlist tab backed by the shared wishlist store and API query.
 */

import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Button } from '../../components/ui/Button';
import { PackageListCard } from '../../components/search/PackageListCard';
import { useWishlistPackages } from '../../hooks/useWishlist';
import { useWishlistStore } from '../../store/wishlistStore';
import { Colors } from '../../constants/colors';
import { Shadows } from '../../constants/shadows';
import type { Location } from '../../types';

interface DestinationWishlistCardProps {
  destination: Location;
  onRemove: (destinationId: string) => void;
}

function DestinationWishlistCard({
  destination,
  onRemove,
}: DestinationWishlistCardProps): React.ReactElement {
  const handlePress = useCallback(() => {
    router.push({
      pathname: '/(tabs)/search' as never,
      params: { destination: destination.city, state: destination.state },
    });
  }, [destination.city, destination.state]);

  const handleRemove = useCallback(
    (event: GestureResponderEvent) => {
      event.stopPropagation();
      onRemove(destination.id);
    },
    [destination.id, onRemove]
  );

  return (
    <Pressable
      style={[styles.destinationCard, Shadows.card]}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`Explore saved destination ${destination.city}`}
    >
      <View style={styles.destinationIcon}>
        <Ionicons name="location" size={22} color="#0F766E" />
      </View>

      <View style={styles.destinationBody}>
        <Text style={styles.destinationTitle} numberOfLines={1}>
          {destination.city}
        </Text>
        <Text style={styles.destinationMeta} numberOfLines={1}>
          {[destination.state, destination.region].filter(Boolean).join(', ')}
        </Text>
      </View>

      <Pressable
        style={styles.removeButton}
        onPress={handleRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remove ${destination.city} from wishlist`}
        hitSlop={8}
      >
        <Ionicons name="heart" size={20} color={Colors.error} />
      </Pressable>
    </Pressable>
  );
}

export default function WishlistScreen(): React.ReactElement {
  const wishlistPackagesQuery = useWishlistPackages();
  const packageCount = useWishlistStore((state) => state.wishlistedIds.size);
  const destinations = useWishlistStore((state) => state.wishlistedDestinations);
  const removeDestinationFromWishlist = useWishlistStore(
    (state) => state.removeDestinationFromWishlist
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  const packages = wishlistPackagesQuery.data ?? [];
  const destinationCount = destinations.length;
  const totalCount = packageCount + destinationCount;
  const hasPackagePlaceholders =
    packageCount > 0 && packages.length === 0 && !wishlistPackagesQuery.isLoading;

  const handleBrowse = useCallback(() => {
    router.push('/(tabs)/search' as never);
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await wishlistPackagesQuery.refetch();
    } finally {
      setIsRefreshing(false);
    }
  }, [wishlistPackagesQuery]);

  return (
    <ScreenWrapper withPadding={false}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => void handleRefresh()}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ──────────────────────────────────────────────── */}
        <View style={styles.header}>
          <Text style={styles.title}>Wishlist</Text>
          <View style={styles.subtitleRow}>
            <Ionicons
              name={totalCount > 0 ? 'heart' : 'heart-outline'}
              size={15}
              color={totalCount > 0 ? '#FF6B6B' : '#64748B'}
              style={styles.subtitleIcon}
            />
            <Text style={styles.subtitle}>
              {totalCount === 0
                ? 'Save packages and destinations for later'
                : `${totalCount} saved item${totalCount === 1 ? '' : 's'}`}
            </Text>
          </View>
        </View>

        {totalCount === 0 && wishlistPackagesQuery.isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator color="#0F766E" />
            <Text style={styles.loadingText}>Loading wishlist...</Text>
          </View>
        ) : null}

        {totalCount === 0 && !wishlistPackagesQuery.isLoading ? (
          <View style={styles.emptyState}>
            {/* Heart icon in teal circle */}
            <View style={styles.emptyIconCircle}>
              <Ionicons name="heart-outline" size={32} color="#0F766E" />
            </View>
            <Text style={styles.emptyTitle}>Nothing saved yet</Text>
            <Text style={styles.emptySubtitle}>
              Tap the heart on any package or destination to save it here for later.
            </Text>
            <View style={styles.emptyButtonWrap}>
              <Button
                label="Browse packages"
                onPress={handleBrowse}
                size="small"
                variant="navy"
                fullWidth
                leftIcon={<Ionicons name="search-outline" size={16} color="#FFFFFF" />}
                style={styles.emptyButton}
              />
            </View>
          </View>
        ) : null}

        {totalCount > 0 ? (
          <View style={styles.sections}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Packages</Text>
              <View style={styles.sectionBadge}>
                <Text style={styles.sectionBadgeText}>{packageCount}</Text>
              </View>
            </View>

            {wishlistPackagesQuery.isLoading && packageCount > 0 ? (
              <View style={styles.inlineState}>
                <ActivityIndicator color="#0F766E" />
                <Text style={styles.inlineStateText}>Loading saved packages...</Text>
              </View>
            ) : null}

            {wishlistPackagesQuery.isError ? (
              <View style={styles.inlineState}>
                <Ionicons name="cloud-offline-outline" size={22} color="#94A3B8" />
                <Text style={styles.inlineStateText}>Saved packages could not be loaded.</Text>
                <Button
                  label="Retry"
                  variant="outline"
                  size="small"
                  onPress={() => void wishlistPackagesQuery.refetch()}
                />
              </View>
            ) : null}

            {!wishlistPackagesQuery.isLoading &&
            !wishlistPackagesQuery.isError &&
            hasPackagePlaceholders ? (
              <View style={styles.inlineState}>
                <Ionicons name="sync-outline" size={22} color="#94A3B8" />
                <Text style={styles.inlineStateText}>
                  Saved packages will appear here after sync.
                </Text>
              </View>
            ) : null}

            {packages.map((pkg) => (
              <PackageListCard key={pkg.id} item={pkg} />
            ))}

            {destinationCount > 0 ? (
              <>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Destinations</Text>
                  <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>{destinationCount}</Text>
                  </View>
                </View>

                {destinations.map((destination) => (
                  <DestinationWishlistCard
                    key={destination.id}
                    destination={destination}
                    onRemove={removeDestinationFromWishlist}
                  />
                ))}
              </>
            ) : null}
          </View>
        ) : null}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flexGrow: 1,
    paddingBottom: 128,
    paddingHorizontal: 20,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    paddingBottom: 18,
    paddingTop: 20,
  },
  title: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
  },
  subtitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 6,
  },
  subtitleIcon: {
    marginRight: 5,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },

  // ── Loading state ─────────────────────────────────────────────────────────
  loadingState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 360,
  },
  loadingText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 12,
  },

  // ── Empty state ───────────────────────────────────────────────────────────
  emptyState: {
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'flex-start',
    maxWidth: 340,
    paddingHorizontal: 20,
    paddingTop: 100,
    width: '100%',
  },
  emptyIconCircle: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 40,
    height: 80,
    justifyContent: 'center',
    marginBottom: 20,
    width: 80,
  },
  emptyTitle: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 28,
    maxWidth: 280,
    textAlign: 'center',
  },
  emptyButton: {
    borderRadius: 16,
    minHeight: 48,
    paddingHorizontal: 18,
  },
  emptyButtonWrap: {
    alignSelf: 'center',
    width: 226,
  },

  // ── Content sections ──────────────────────────────────────────────────────
  sections: {
    paddingBottom: 16,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 22,
  },
  sectionBadge: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    minWidth: 28,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  sectionBadgeText: {
    color: '#0F766E',
    fontSize: 12,
    fontWeight: '800',
  },

  // ── Inline states (error / sync) ──────────────────────────────────────────
  inlineState: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderColor: '#E2E8F0',
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
    marginBottom: 16,
    padding: 18,
  },
  inlineStateText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    textAlign: 'center',
  },

  // ── Destination card ──────────────────────────────────────────────────────
  destinationCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    marginBottom: 12,
    padding: 14,
  },
  destinationIcon: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    marginRight: 12,
    width: 44,
  },
  destinationBody: {
    flex: 1,
  },
  destinationTitle: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  destinationMeta: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 2,
  },
  removeButton: {
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    borderRadius: 16,
    height: 34,
    justifyContent: 'center',
    marginLeft: 12,
    width: 34,
  },
});
