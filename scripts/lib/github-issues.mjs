// The GitHub API calls a scheduled check needs to keep one issue up to date.
// (scripts/zoom-ci/report.mjs has its own copy of these.)

/**
 * @param {object} options
 * @param {boolean} [options.dryRun] Print what would be changed instead.
 * @param {string} options.repo Such as owner/name.
 * @param {string | undefined} options.token
 */
export const createGitHub = ({ dryRun = false, repo, token }) => {
  const api = async (method, path, body) => {
    if (dryRun && method !== 'GET') {
      console.log(
        `[dry run] ${method} ${path}\n${body?.body ?? JSON.stringify(body, null, 2)}`,
      );
      return null;
    }
    const response = await fetch(
      `https://api.github.com/repos/${repo}${path}`,
      {
        body: body ? JSON.stringify(body) : undefined,
        headers: {
          Accept: 'application/vnd.github+json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          'X-GitHub-Api-Version': '2022-11-28',
        },
        method,
      },
    );
    if (!response.ok) {
      const error = new Error(
        `${method} ${path}: ${response.status} ${await response.text()}`,
      );
      error.status = response.status;
      throw error;
    }
    return response.status === 204 ? null : response.json();
  };

  return {
    closeIssue: (number) =>
      api('PATCH', `/issues/${number}`, {
        state: 'closed',
        state_reason: 'completed',
      }),
    comment: (number, body) =>
      api('POST', `/issues/${number}/comments`, { body }),
    createIssue: (issue) => api('POST', '/issues', issue),
    ensureLabel: async (label) => {
      try {
        await api('POST', '/labels', label);
      } catch (error) {
        // 422: it exists already.
        if (error.status !== 422) throw error;
      }
    },
    findOpenIssue: async (label) => {
      const issues = await api(
        'GET',
        `/issues?labels=${encodeURIComponent(label)}&state=open&per_page=10`,
      );
      return issues.find((issue) => !issue.pull_request) ?? null;
    },
    updateIssue: (number, changes) =>
      api('PATCH', `/issues/${number}`, changes),
  };
};
