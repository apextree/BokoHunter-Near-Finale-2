import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import FeedCard from '../../components/FeedCard';
import { colors } from '../../theme/colors';
import { fetchPosts } from '../../services/photoService';
import { usePosts } from '../../context/PostContext';
import {useRoute, useNavigation} from '@react-navigation/native';

function EmptyFeed() {
  return (
    <View style={styles.emptyContainer}>
      <Ionicons name="compass-outline" size={56} color={colors.slate + '40'} />
      <Text style={styles.emptyTitle}>No posts yet</Text>
      <Text style={styles.emptySubtitle}>Go explore campus and share what you find!</Text>
    </View>
  );
}

function FooterSpinner() {
  return (
    <View style={styles.footerSpinner}>
      <ActivityIndicator size="small" color={colors.maroon} />
    </View>
  );
}

export default function FeedScreen() {
  const { posts } = usePosts();
  const route = useRoute();
  const navigation = useNavigation();
  // const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadPosts = useCallback(async (pageIndex = 0) => {
    const isFirstPage = pageIndex === 0;
    if (isFirstPage) setLoading(true);
    else setLoadingMore(true);

    const result = await fetchPosts(pageIndex);

    if (result.success) {
      setPosts(prev => isFirstPage ? result.data : [...prev, ...result.data]);
      setHasMore(result.hasMore);
      setPage(pageIndex);
    }

    if (isFirstPage) setLoading(false);
    else setLoadingMore(false);
  }, []);

  useEffect(() => {
    loadPosts(0);
  }, [loadPosts]);

  function handleLoadMore() {
    if (!loadingMore && hasMore) {
      loadPosts(page + 1);
    }
  }

  // if (loading) {
  //   return (
  //     <SafeAreaView style={styles.screenContainer}>
  //       <SnapchatTopBar />
  //       <View style={styles.centeredLoader}>
  //         <ActivityIndicator size="large" color={colors.maroon} />
  //       </View>
  //     </SafeAreaView>
  //   );
  // }


  useEffect(() => {
    if (route.params?.checkInSuccess) {
      Alert.alert(
        "Check-In Shared!",
        "Others can now see that you attended this event in their campus feed.",
        [
          { 
            text: "Got it", 
            onPress: () => {
              // Clear the parameter so the alert doesn't show again 
              // if the user navigates away and back to the feed.
              navigation.setParams({ checkInSuccess: undefined });
            } 
          }
        ]
      );
    }
  }, [route.params?.checkInSuccess]);

  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <FlatList
        data={posts} 
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <FeedCard post={item} />}
        
        
        ListHeaderComponent={
          posts.length > 0 ? <Text style={styles.label}>Campus Stories</Text> : null
        }
        
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="compass-outline" size={56} color={colors.slate + '40'} />
            <Text style={styles.emptyTitle}>No posts yet</Text>
            <Text style={styles.emptySubtitle}>
              Check in at a campus location on the Map to start the feed!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  listContent: { padding: 16, gap: 14 },
  listContentEmpty: { flexGrow: 1, justifyContent: 'center' },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  centeredLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerSpinner: {
    paddingVertical: 20,
    alignItems: 'center',
  },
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