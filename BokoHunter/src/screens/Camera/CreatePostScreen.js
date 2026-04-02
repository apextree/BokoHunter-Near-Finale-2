import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors } from '../../theme/colors';
import { supabase } from '../../../supabase';
import { submitPost } from '../../services/photoService';


const TAGS = ['#Athletics', '#Academic', '#LBJStudentCenter', '#Social', '#Event'];
const SCREEN_HEIGHT = Dimensions.get('window').height;

export default function CreatePostScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { photoUri } = route.params;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function toggleTag(tag) {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag],
    );
  }

  const canSubmit = title.trim().length > 0;

  async function handleShare() {
    setIsSubmitting(true);
    try {

      //// ============================================================
      //// THIS IS A TEMPORARY SOLUTION TO GET THE POST TO WORK
      //// ============================================================
      //// Anubhav: The Auth Needs to be implemented later - Apr 1, 2026

      // const { data: { user }, error: authError } = await supabase.auth.getUser();
      // if (authError || !user) {
      //   Alert.alert('Authentication Error', 'You must be signed in to post.');
      //   return;
      // }

      const result = await submitPost(photoUri, {
        // user_id: user.id,
        title: title.trim(),
        description: description.trim(),
        tags: selectedTags,
      });

      if (!result.success) {
        Alert.alert('Upload Failed', result.error);
        return;
      }

      Alert.alert('Post Shared!', 'Your post is now live on the feed.');
      navigation.getParent()?.navigate('Feed');
    } catch (err) {
      Alert.alert('Error', err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <TouchableOpacity
              testID="back-button"
              onPress={() => navigation.goBack()}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="arrow-back" size={26} color={colors.maroon} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>New Post</Text>
            <View style={styles.headerSpacer} />
          </View>

          <Image
            testID="post-image-preview"
            source={{ uri: photoUri }}
            style={styles.imagePreview}
          />

          <Text style={styles.label}>Title</Text>
          <TextInput
            testID="title-input"
            style={styles.titleInput}
            placeholder="Give your post a title"
            placeholderTextColor={colors.slate + '80'}
            value={title}
            onChangeText={setTitle}
            maxLength={100}
            returnKeyType="next"
          />

          <Text style={styles.label}>Tags</Text>
          <View style={styles.tagContainer}>
            {TAGS.map(tag => {
              const selected = selectedTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  testID={`tag-${tag}`}
                  style={[styles.tag, selected && styles.tagSelected]}
                  onPress={() => toggleTag(tag)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.tagText, selected && styles.tagTextSelected]}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Description</Text>
          <TextInput
            testID="description-input"
            style={styles.descriptionInput}
            placeholder="What's happening?"
            placeholderTextColor={colors.slate + '80'}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            testID="share-button"
            style={[styles.shareButton, (!canSubmit || isSubmitting) && styles.shareButtonDisabled]}
            onPress={handleShare}
            disabled={!canSubmit || isSubmitting}
            activeOpacity={0.8}
          >
            {isSubmitting ? (
              <ActivityIndicator testID="submit-spinner" color={colors.white} />
            ) : (
              <Text style={styles.shareButtonText}>Share to Feed</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cloud,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: colors.maroon,
  },
  headerSpacer: {
    width: 26,
  },
  imagePreview: {
    width: '100%',
    height: SCREEN_HEIGHT * 0.35,
    borderRadius: 14,
    backgroundColor: colors.slate,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.maroon,
    marginBottom: 6,
  },
  titleInput: {
    borderWidth: 1.5,
    borderColor: colors.maroon,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.slate,
    backgroundColor: colors.white,
    marginBottom: 18,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.slate + '30',
  },
  tagSelected: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.slate,
  },
  tagTextSelected: {
    color: colors.white,
  },
  descriptionInput: {
    borderWidth: 1.5,
    borderColor: colors.maroon,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.slate,
    backgroundColor: colors.white,
    minHeight: 110,
    marginBottom: 8,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.slate + '15',
  },
  shareButton: {
    backgroundColor: colors.maroon,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  shareButtonDisabled: {
    opacity: 0.45,
  },
  shareButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
