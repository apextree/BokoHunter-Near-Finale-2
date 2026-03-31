import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { supabase } from '../../supabase';
import { toggleLike, fetchLikeStatus, fetchCommentCount } from '../services/postInteractionService';

export default function FeedCard({ post }) {
  const { imageUri, title, description, tags, studentName } = post;

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>

        {studentName ? (
          <Text style={styles.studentName}>{studentName}</Text>
        ) : null}

        {tags && tags.length > 0 ? (
          <View style={styles.tagRow}>
            {tags.map(tag => (
              <View key={tag} style={styles.tagChip}>
                <Text style={styles.tagChipText}>{tag}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {description ? (
          <Text style={styles.description} numberOfLines={4}>
            {description}
          </Text>
        ) : null}

        <View style={styles.actionRow}>
          <LikeButton postId={post.id} />
          <CommentCount postId={post.id} />
        </View>
      </View>
    </View>
  );
}

function LikeButton({ postId }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || cancelled) return;
      const result = await fetchLikeStatus(postId, user.id);
      if (result.success && !cancelled) {
        setLiked(result.likedByUser);
        setCount(result.count);
      }
    })();
    return () => { cancelled = true; };
  }, [postId]);

  async function handlePress() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    setLiked(prev => !prev);
    setCount(prev => prev + (liked ? -1 : 1));

    const result = await toggleLike(postId, user.id);
    if (!result.success) {
      setLiked(prev => !prev);
      setCount(prev => prev + (liked ? 1 : -1));
    }
  }

  return (
    <TouchableOpacity style={styles.likeRow} onPress={handlePress} activeOpacity={0.7}>
      <Ionicons
        name={liked ? 'heart' : 'heart-outline'}
        size={22}
        color={liked ? colors.maroon : colors.slate}
      />
      <Text style={[styles.likeCount, liked && styles.likeCountActive]}>{count}</Text>
    </TouchableOpacity>
  );
}

function CommentCount({ postId }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const result = await fetchCommentCount(postId);
      if (result.success && !cancelled) setCount(result.count);
    })();
    return () => { cancelled = true; };
  }, [postId]);

  return (
    <View style={styles.commentRow}>
      <Ionicons name="chatbubble-outline" size={20} color={colors.slate} />
      <Text style={styles.commentCount}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cloud,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.slate + '15',
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: colors.slate,
  },
  body: {
    padding: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.maroon,
  },
  studentName: {
    fontSize: 13,
    color: colors.slate + 'AA',
    marginTop: 2,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  tagChip: {
    backgroundColor: colors.gold,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.slate,
  },
  description: {
    fontSize: 14,
    color: colors.slate,
    lineHeight: 20,
    marginTop: 8,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    marginTop: 12,
  },
  likeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  likeCount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.slate,
  },
  likeCountActive: {
    color: colors.maroon,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  commentCount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.slate,
  },
});