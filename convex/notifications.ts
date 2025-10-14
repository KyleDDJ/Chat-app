import { query } from "./_generated/server";
import { getAuthenticatedUser } from "./users";

export const getNotifications = query({
  handler: async (ctx) => {
    const currentUser = await getAuthenticatedUser(ctx);

    const notifications = await ctx.db
      .query("notifications")
      .withIndex("by_receiver", (q) => q.eq("receiverId", currentUser!._id))
      .order("desc")
      .collect();

    const notificationsWithInfo = await Promise.all(
      notifications.map(async (notification) => {
        const sender = await ctx.db.get(notification.senderId);
        if (!sender) return null;

        let post = null;
        let comment = null;
        let imageUrl = null;

        if (notification.postId) {
          const postData = await ctx.db.get(notification.postId);
          if (postData) {
            imageUrl = await ctx.storage.getUrl(postData.storageId);
            post = {
              _id: postData._id,
              caption: postData.caption,
              imageUrl: imageUrl || "",
              storageId: postData.storageId,
              likes: postData.likes,
              comments: postData.comments,
              _creationTime: postData._creationTime,
            };
          }
        }

        if (notification.type === "comment" && notification.commentId) {
          comment = await ctx.db.get(notification.commentId);
        }

        return {
          ...notification,
          sender: {
            _id: sender._id,
            username: sender.username,
            image: sender.image,
          },
          post,
          comment: comment?.content || null,
        };
      })
    );

    const validNotifications = notificationsWithInfo.filter((n) => n !== null);

    const now = Date.now();
    const fewDaysAgo = now - 24 * 60 * 60 * 1000;

    const todayNotifications = validNotifications.filter(
      (n) => n._creationTime >= fewDaysAgo
    );

    const oldNotifications = validNotifications.filter(
      (n) => n._creationTime < fewDaysAgo
    );

    return {
      today: todayNotifications,
      old: oldNotifications,
    };
  },
});
