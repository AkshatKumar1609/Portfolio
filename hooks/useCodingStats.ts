'use client';

import { useState, useEffect } from 'react';

export interface CodingStats {
  lc: { rating: string; badge: string; rank: string };
  cf: { rating: string; rank: string; maxRating: string };
  cc: { rating: string };
  loading: boolean;
}

export function useCodingStats(lcUsername: string, cfHandle: string): CodingStats {
  const [stats, setStats] = useState<CodingStats>({
    lc: { rating: '---', badge: '---', rank: '---' },
    cf: { rating: '---', rank: '---', maxRating: '---' },
    cc: { rating: '---' },
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      const results = await Promise.allSettled([
        // LeetCode — proxied through our API route to avoid CORS
        fetch(`/api/leetcode?username=${lcUsername}`, {
          signal: AbortSignal.timeout(10000),
        }).then(r => r.json()),
        // Codeforces official API
        fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`, {
          signal: AbortSignal.timeout(10000),
        }).then(r => r.json()),
        // CodeChef — proxied server-side
        fetch('/api/codechef', {
          signal: AbortSignal.timeout(10000),
        }).then(r => r.json()),
      ]);

      if (cancelled) return;

      const newStats: CodingStats = {
        lc: { rating: '---', badge: '---', rank: '---' },
        cf: { rating: '---', rank: '---', maxRating: '---' },
        cc: { rating: '---' },
        loading: false,
      };

      // Parse LeetCode — response is { rating: number }
      if (results[0].status === 'fulfilled') {
        const data = results[0].value;
        if (data?.rating != null && data.rating !== 'N/A') {
          newStats.lc.rating = Math.round(Number(data.rating)).toString();
        }
      }

      // Parse Codeforces
      if (results[1].status === 'fulfilled') {
        const data = results[1].value;
        if (data?.status === 'OK' && data.result?.[0]) {
          const user = data.result[0];
          newStats.cf.rating    = String(user.rating    ?? '---');
          newStats.cf.maxRating = String(user.maxRating ?? '---');
          newStats.cf.rank      = user.rank
            ? user.rank.charAt(0).toUpperCase() + user.rank.slice(1)
            : '---';
        }
      }

      // Parse CodeChef — response is { rating: string }
      if (results[2].status === 'fulfilled') {
        const data = results[2].value;
        if (data?.rating && data.rating !== 'N/A') {
          newStats.cc.rating = data.rating;
        }
      }

      setStats(newStats);
    }

    fetchAll();
    return () => { cancelled = true; };
  }, [lcUsername, cfHandle]);

  return stats;
}
