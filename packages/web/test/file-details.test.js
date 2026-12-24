import assert from 'node:assert/strict';
import test from 'node:test';
import { findFileRowForOpen, getLastCommitInfo } from '../src/file-details.js';

test('getLastCommitInfo prefers the commit author over the committer', () => {
    const info = getLastCommitInfo({
        commit: {
            author: { name: 'Alice Author', date: '2026-12-19T10:00:00Z' },
            committer: { name: 'GitHub Committer', date: '2026-12-19T11:00:00Z' },
            message: 'fix: show author\n\nMore details'
        }
    });

    assert.deepEqual(info, {
        date: '2026-12-19T10:00:00Z',
        author: 'Alice Author',
        message: 'fix: show author'
    });
});

test('getLastCommitInfo falls back to the committer when the author is missing', () => {
    const info = getLastCommitInfo({
        commit: {
            committer: { name: 'GitHub Committer', date: '2026-12-19T11:00:00Z' },
            message: 'chore: fallback'
        }
    });

    assert.deepEqual(info, {
        date: '2026-12-19T11:00:00Z',
        author: 'GitHub Committer',
        message: 'chore: fallback'
    });
});

test('findFileRowForOpen returns only file rows and ignores the copy button', () => {
    const fileRow = { dataset: { type: 'blob' } };
    const folderRow = { dataset: { type: 'tree' } };
    const targetFor = (row, isCopy = false) => ({
        closest: (selector) => {
            if (selector === '.sub-copy') return isCopy ? {} : null;
            if (selector === '.tree-line') return row || null;
            return null;
        }
    });

    assert.equal(findFileRowForOpen({ target: targetFor(fileRow) }), fileRow);
    assert.equal(findFileRowForOpen({ target: targetFor(folderRow) }), null);
    assert.equal(findFileRowForOpen({ target: targetFor(fileRow, true) }), null);
});
