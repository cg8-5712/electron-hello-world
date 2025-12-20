import { useEffect, useState } from 'react';

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

function GitHub() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://api.github.com/users/cg8-5712')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No user data</div>;

  return (
    <div>
      <h1>GitHub Profile</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <img
          src={user.avatar_url}
          alt={user.login}
          style={{ width: 100, height: 100, borderRadius: '50%' }}
        />
        <div>
          <h2>{user.name || user.login}</h2>
          <p>{user.bio}</p>
        </div>
      </div>
      <ul>
        <li>Repos: {user.public_repos}</li>
        <li>Followers: {user.followers}</li>
        <li>Following: {user.following}</li>
      </ul>
      <a href={user.html_url} target="_blank" rel="noopener noreferrer">
        View on GitHub
      </a>
    </div>
  );
}

export default GitHub;
