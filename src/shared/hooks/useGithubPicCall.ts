async function useGithubPicCall(userProfile: string): Promise<string> {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(userProfile)}`,
        {
            headers: {
                Accepts:"application/vnd.github+json",
                    // "X-GitHub-Api-Version": "2026-03-10",
            }
        }
    );

    if (!response.ok) throw new Error('Profile not Found!');

    const data = await response.json();
    return data.avatar_url;
}

export default useGithubPicCall;
