import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { Avatar, ChatInput, MessageBubble } from "../components";
import { useMatchStore } from "../store";
import { colors, spacing, typography } from "../theme";
import { Message } from "../types";

interface ChatScreenProps {
  route: { params: { conversationId: string } };
  navigation: any;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  route,
  navigation,
}) => {
  const { conversationId } = route.params;
  const { conversations, sendMessage, markAsRead, setActiveConversation } =
    useMatchStore();
  const flatListRef = useRef<FlatList>(null);
  const translateY = useSharedValue(0);

  const conversation = conversations.find((c) => c.id === conversationId);

  useEffect(() => {
    if (conversation) {
      setActiveConversation(conversationId);
      markAsRead(conversationId);
    }
    return () => setActiveConversation(null);
  }, [conversationId]);

  const handleSend = (content: string) => {
    sendMessage(conversationId, content);
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  if (!conversation) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Conversation not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { match, messages } = conversation;
  const { user } = match;

  const renderMessage = ({ item }: { item: Message }) => (
    <MessageBubble message={item} isOwn={item.senderId === "current"} />
  );

  const ListHeader = () => (
    <View style={styles.listHeader}>
      <Avatar uri={user.images[0]} size="large" />
      <Text style={styles.matchedText}>You matched with {user.name}</Text>
      <Text style={styles.matchedSubtext}>
        {match.matchedAt.toLocaleDateString([], {
          month: "long",
          day: "numeric",
        })}
      </Text>
    </View>
  );

  useEffect(() => {
    Keyboard.addListener("keyboardDidShow", (e) => {
      console.log("keyboard shown", e.endCoordinates.height);
      translateY.value = e.endCoordinates.height + 20;
    });
    Keyboard.addListener("keyboardDidHide", (e) => {
      console.log("keyboard hide", e.endCoordinates.height + 20);
      translateY.value = e.endCoordinates.height;
    });
  }, []);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: withSpring(translateY.value, {
        duration: 100,
      }),
    };
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={28} color={colors.textPrimary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerProfile}
          onPress={() => navigation.navigate("Profile", { userId: user.id })}
        >
          <Avatar uri={user.images[0]} size="small" />
          <View style={styles.headerInfo}>
            <Text style={styles.headerName}>{user.name}</Text>
            <Text style={styles.headerStatus}>Online</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.moreButton}>
          <Ionicons
            name="ellipsis-vertical"
            size={24}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
        enabled={true}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={ListHeader}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: false })
          }
        />

        <ChatInput onSend={handleSend} />
        <Animated.View style={animatedStyle} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerProfile: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: spacing.sm,
  },
  headerInfo: {
    marginLeft: spacing.sm,
  },
  headerName: {
    ...typography.label,
    color: colors.textPrimary,
  },
  headerStatus: {
    ...typography.captionSmall,
    color: colors.success,
  },
  moreButton: {
    padding: spacing.xs,
  },
  content: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  listHeader: {
    alignItems: "center",
    paddingVertical: spacing.xl,
  },
  matchedText: {
    ...typography.body,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  matchedSubtext: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xs,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
