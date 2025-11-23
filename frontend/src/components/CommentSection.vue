<template>
  <div class="comment-section">
    <h3 class="title">💬 Discussion</h3>

    <div class="input-area">
      <input
        v-model="newComment"
        type="text"
        class="comment-input"
        placeholder="Share your thoughts or ask a question..."
      />
      <button @click="postComment" class="post-btn">Post</button>
    </div>

    <div class="comments-list">
      <div v-for="(comment, index) in comments" :key="index" class="comment">
        <div class="comment-avatar">{{ comment.author }}</div>
        <div class="comment-content">
          <div class="comment-author">{{ comment.author }}</div>
          <div class="comment-time">{{ comment.time }}</div>
          <div class="comment-text">{{ comment.text }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CommentSection",
  data() {
    return {
      newComment: "",
      comments: []
    };
  },
  methods: {
    postComment() {
      if (!this.newComment.trim()) return;

      this.comments.unshift({
        author: "You",
        time: "Just now",
        text: this.newComment.trim()
      });

      this.newComment = "";
    }
  }
};
</script>

<style scoped>
.comment-section {
  margin-top: 20px;
  padding: 16px;
  border-radius: 12px;
  background: var(--bg-secondary);
}

.title {
  margin-bottom: 12px;
  font-size: 18px;
  font-weight: bold;
}

.input-area {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.comment-input {
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
}

.post-btn {
  padding: 10px 16px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.comment {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #e5e7eb;
}

.comment-avatar {
  width: 36px;
  height: 36px;
  background: #4f46e5;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 14px;
  font-weight: bold;
}

.comment-author {
  font-weight: bold;
}

.comment-time {
  font-size: 12px;
  color: #6b7280;
}

.comment-text {
  margin-top: 4px;
}
</style>