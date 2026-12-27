import { useMemo, useState } from 'react';
import { Flag, Heart, MessageCircle, MessageSquare, Plus, Search, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';

export default function Community() {
  const { currentUser } = useAuth();
  const { posts, createPost, toggleLikePost, addComment, deletePost, reportPost } = useData();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [newPost, setNewPost] = useState({ type: 'Question', title: '', content: '' });
  const [commentText, setCommentText] = useState({});
  const [deleteId, setDeleteId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q)
    );
  }, [posts, search]);

  const handlePublish = (e) => {
    e.preventDefault();
    createPost(newPost, currentUser);
    addToast('Post published to Campus Community');
    setNewPost({ type: 'Question', title: '', content: '' });
    setComposerOpen(false);
  };

  const handleComment = (e, postId) => {
    e.preventDefault();
    const txt = (commentText[postId] || '').trim();
    if (!txt) return;
    addComment(postId, currentUser, txt);
    setCommentText((prev) => ({ ...prev, [postId]: '' }));
    addToast('Comment added');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Campus Community</h1>
          <p className="text-sm text-[#858398]">Ask questions, share ideas, and celebrate wins</p>
        </div>
        <button onClick={() => setComposerOpen((o) => !o)} className="cx-btn-primary">
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          New Post
        </button>
      </div>

      {composerOpen && (
        <form onSubmit={handlePublish} className="cx-card p-6 space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <select
              value={newPost.type}
              onChange={(e) => setNewPost({ ...newPost, type: e.target.value })}
              className="cx-input"
            >
              <option value="Question">Question</option>
              <option value="Idea">Idea</option>
              <option value="Achievement">Achievement</option>
            </select>
            <input
              type="text"
              required
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              placeholder="Post headline..."
              className="cx-input sm:col-span-2"
            />
          </div>
          <textarea
            rows={3}
            required
            value={newPost.content}
            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
            placeholder="Write your question, idea, or milestone..."
            className="cx-input"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setComposerOpen(false)} className="cx-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="cx-btn-primary">
              Publish Post
            </button>
          </div>
        </form>
      )}

      <div className="relative">
        <Search className="w-4 h-4 text-[#858398] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search discussions..."
          className="cx-input pl-10"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No discussions found"
          description="Start a new thread or clear your search query."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((post) => {
            const liked = post.likes.includes(currentUser.id);
            const isOwn = post.authorId === currentUser.id;
            return (
              <article key={post.id} className="cx-card p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
                        {post.type}
                      </span>
                      <span className="text-xs text-[#858398]">
                        {post.authorName} • {post.authorBranch}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold">{post.title}</h2>
                  </div>

                  <div className="flex items-center gap-1">
                    {isOwn && (
                      <button
                        onClick={() => setDeleteId(post.id)}
                        className="p-1.5 rounded-lg text-[#858398] hover:text-rose-600"
                        aria-label="Delete post"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    )}
                    {!isOwn && (
                      <button
                        onClick={() => {
                          reportPost(post.id, currentUser.id, 'Flagged by student for review');
                          addToast('Post reported to moderators', 'info');
                        }}
                        className="p-1.5 rounded-lg text-[#858398] hover:text-amber-600"
                        aria-label="Report post"
                      >
                        <Flag className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#858398] leading-relaxed">{post.content}</p>

                <div className="flex items-center gap-4 pt-2 border-t border-[#25233A]/10 dark:border-white/10 text-xs text-[#858398]">
                  <button
                    onClick={() => toggleLikePost(post.id, currentUser.id)}
                    className={`inline-flex items-center gap-1.5 ${
                      liked ? 'text-[#8064E9] font-medium' : 'hover:text-[#25233A] dark:hover:text-white'
                    }`}
                  >
                    <Heart className="w-4 h-4" strokeWidth={1.5} fill={liked ? 'currentColor' : 'none'} />
                    <span>{post.likes.length}</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    <span>{post.comments.length} comments</span>
                  </span>
                </div>

                {/* Comments */}
                {post.comments.length > 0 && (
                  <div className="space-y-2 pt-2">
                    {post.comments.map((c) => (
                      <div
                        key={c.id}
                        className="p-3 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] text-xs"
                      >
                        <span className="font-semibold">{c.authorName}: </span>
                        <span className="text-[#858398]">{c.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={(e) => handleComment(e, post.id)} className="flex gap-2">
                  <input
                    type="text"
                    value={commentText[post.id] || ''}
                    onChange={(e) =>
                      setCommentText((prev) => ({ ...prev, [post.id]: e.target.value }))
                    }
                    placeholder="Write a reply..."
                    className="cx-input py-2 text-xs"
                  />
                  <button type="submit" className="cx-btn-secondary py-2 px-3 text-xs shrink-0">
                    Reply
                  </button>
                </form>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          deletePost(deleteId);
          addToast('Post deleted', 'info');
        }}
        title="Delete post"
        message="Are you sure you want to remove this discussion post?"
        confirmLabel="Delete"
        danger
      />
    </div>
  );
}
