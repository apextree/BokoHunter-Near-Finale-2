import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import FeedCard from '../../components/FeedCard';
import { colors } from '../../theme/colors';
import { usePosts } from '../../context/PostContext';

function EmptyFeed() {
  return (
    <View style={styles.emptyContainer}>
      <Ionicons name="compass-outline" size={56} color={colors.slate + '40'} />
      <Text style={styles.emptyTitle}>No posts yet</Text>
      <Text style={styles.emptySubtitle}>Go explore campus and share what you find!</Text>
    </View>
  );
}

export default function FeedScreen() {
  const { posts } = usePosts();
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          posts.length === 0 && styles.listContentEmpty,
        ]}
        renderItem={({ item }) => <FeedCard post={item} />}
        ListHeaderComponent={
          posts.length > 0 ? <Text style={styles.label}>Campus Stories</Text> : null
        }
        ListEmptyComponent={EmptyFeed}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  listContent: { padding: 16, gap: 14 },
  listContentEmpty: { flexGrow: 1, justifyContent: 'center' },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.maroon,
    marginTop: 14,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.slate + 'AA',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
});