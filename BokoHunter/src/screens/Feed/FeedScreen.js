import React from 'react';
import { Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import FeedCard from '../../components/FeedCard';
import { colors } from '../../theme/colors';

import { SafeAreaView } from 'react-native-safe-area-context';
import { usePosts } from '../../context/PostContext';


export default function FeedScreen() {
  const { posts } = usePosts();
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <FeedCard post={item} />}
        ListHeaderComponent={<Text style={styles.label}>Campus Stories</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  listContent: { padding: 16, gap: 14 },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
});