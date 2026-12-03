// features/feed/FeedSection.tsx
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pause,
  Play,
  Share2,
} from "lucide-react-native";

import { color as colors } from "@/constants/theme";
import { MetaRow } from "@/components/MetaRow";
import { ALL_POSTS, PREVIEW_COUNT } from "@/constants/data";
import type {
  DoublePostData,
  Post,
  SinglePostData,
  VideoPostData,
} from "@/constants/types";

const AVATAR_URL =
  "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=100&q=80";

// ── Helpers ────────────────────────────────────────────────────────────────
const formatCount = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);

type PostProps<T extends Post> = {
  post: T;
  liked: boolean;
  onLike: () => void;
};

// ── Shared sub-components ──────────────────────────────────────────────────
function PostHeader({ post }: { post: Post }) {
  return (
    <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
      <View className="flex-row items-center gap-2.5">
        <Image
          source={{ uri: AVATAR_URL }}
          className="w-9 h-9 rounded-full border-2 border-blue-100"
        />
        <View>
          <View className="flex-row items-center gap-1">
            <Text className="text-[13px] font-black text-gray-900">Washman John</Text>
            <BadgeCheck size={13} color={colors.primaryLight} fill={colors.primarySoft} />
          </View>
          <MetaRow
            items={[post.timeAgo, post.location]}
            textClassName="text-[11px] text-gray-400"
          />
        </View>
      </View>
      <Pressable className="p-1.5 rounded-full active:bg-gray-100">
        <MoreHorizontal size={18} color={colors.muted} />
      </Pressable>
    </View>
  );
}

function PostFooter({ post, liked, onLike }: PostProps<Post>) {
  return (
    <View className="px-4 pb-4">
      <Text className="text-[13px] text-gray-800 leading-5 mt-2">
        <Text className="font-black text-gray-900">Washman John </Text>
        {post.caption}
      </Text>
      <Text className="text-[12px] text-blue-500 font-medium mt-1">
        {post.tags.join(" ")}
      </Text>

      <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <View className="flex-row items-center gap-4">
          <Pressable onPress={onLike} className="flex-row items-center gap-1.5">
            <Heart
              size={18}
              color={liked ? colors.danger : colors.muted}
              fill={liked ? colors.danger : "transparent"}
            />
            <Text className="text-[12px] font-semibold text-gray-500">
              {formatCount(post.likes + (liked ? 1 : 0))}
            </Text>
          </Pressable>

          <Pressable className="flex-row items-center gap-1.5">
            <MessageCircle size={18} color={colors.muted} />
            <Text className="text-[12px] font-semibold text-gray-500">{post.comments}</Text>
          </Pressable>

          <Pressable>
            <Share2 size={17} color={colors.muted} />
          </Pressable>
        </View>

        {post.cta && (
          <Pressable className="active:opacity-80">
            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 999, paddingHorizontal: 16, paddingVertical: 6 }}
            >
              <Text className="text-[12px] font-bold text-white">{post.cta}</Text>
            </LinearGradient>
          </Pressable>
        )}
      </View>
    </View>
  );
}

function PostCard({ children }: { children: React.ReactNode }) {
  return (
    <View className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
      {children}
    </View>
  );
}

// ── Post type components ───────────────────────────────────────────────────
function SinglePost(props: PostProps<SinglePostData>) {
  return (
    <PostCard>
      <PostHeader post={props.post} />
      <Image source={{ uri: props.post.image }} className="w-full h-[210px]" resizeMode="cover" />
      <PostFooter {...props} />
    </PostCard>
  );
}

function DoublePost(props: PostProps<DoublePostData>) {
  return (
    <PostCard>
      <PostHeader post={props.post} />
      <View className="flex-row gap-0.5">
        {props.post.images.map((uri, i) => (
          <Image
            key={i}
            source={{ uri }}
            className="flex-1 h-[160px]"
            resizeMode="cover"
          />
        ))}
      </View>
      <PostFooter {...props} />
    </PostCard>
  );
}

function VideoPost(props: PostProps<VideoPostData>) {
  const [playing, setPlaying] = useState(false);

  return (
    <PostCard>
      <PostHeader post={props.post} />
      <Pressable onPress={() => setPlaying((v) => !v)}>
        <Image
          source={{ uri: props.post.thumbnail }}
          className="w-full h-[210px]"
          resizeMode="cover"
        />
        {!playing ? (
          <View className="absolute inset-0 bg-black/30 items-center justify-center">
            <View className="w-14 h-14 rounded-full bg-white/90 items-center justify-center shadow-lg">
              <Play
                size={22}
                color={colors.ink}
                fill={colors.ink}
                style={{ marginLeft: 4 }}
              />
            </View>
            <View className="absolute bottom-3 right-3 bg-black/50 px-2 py-0.5 rounded-md">
              <Text className="text-white text-[11px] font-bold">
                {props.post.duration}
              </Text>
            </View>
          </View>
        ) : (
          <View className="absolute inset-0 bg-black/60 items-center justify-center">
            <View className="w-14 h-14 rounded-full bg-white/20 items-center justify-center">
              <Pause size={22} color={colors.white} fill={colors.white} />
            </View>
          </View>
        )}
      </Pressable>
      <PostFooter {...props} />
    </PostCard>
  );
}

// ── FeedSection (default export) ───────────────────────────────────────────
export default function FeedSection() {
  const [showAll, setShowAll] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const visiblePosts = showAll ? ALL_POSTS : ALL_POSTS.slice(0, PREVIEW_COUNT);

  const toggleLike = (id: string) =>
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));

  const renderPost = (post: Post) => {
    const common = {
      liked: !!likedPosts[post.id],
      onLike: () => toggleLike(post.id),
    };

    switch (post.type) {
      case "single":
        return <SinglePost key={post.id} post={post} {...common} />;
      case "double":
        return <DoublePost key={post.id} post={post} {...common} />;
      case "video":
        return <VideoPost key={post.id} post={post} {...common} />;
    }
  };

  const ToggleIcon = showAll ? ChevronUp : ChevronDown;

  return (
    <View className="px-1 pb-6">
      <Text className="text-[17px] font-black text-gray-900 mb-3 px-2">Feeds</Text>

      <View className="gap-4">{visiblePosts.map(renderPost)}</View>

      {ALL_POSTS.length > PREVIEW_COUNT && (
        <Pressable
          onPress={() => setShowAll((v) => !v)}
          className="w-full mt-4 py-3 rounded-2xl border-2 border-blue-100 bg-blue-50 active:bg-blue-100 flex-row items-center justify-center gap-2"
        >
          <Text className="text-[13px] font-bold text-blue-600">
            {showAll ? "Show Less" : "See All Posts"}
          </Text>
          <ToggleIcon size={15} color={colors.primary} />
        </Pressable>
      )}
    </View>
  );
}