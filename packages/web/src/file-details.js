export function getLastCommitInfo(commitObj) {
    const commit = commitObj?.commit;
    if (!commit) return null;

    const date = commit.author?.date || commit.committer?.date || '';
    const author = commit.author?.name || commit.committer?.name || '';
    const message = String(commit.message || '').split('\n')[0];

    return { date, author, message };
}

export function findFileRowForOpen(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function' || target.closest('.sub-copy')) return null;

    const row = target.closest('.tree-line');
    return row?.dataset.type === 'blob' ? row : null;
}
