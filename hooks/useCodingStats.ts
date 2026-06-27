'use client';

import { useState, useEffect } from 'react';

export interface CodingStats {
  lc: { rating: string; badge: string; rank: string };
  cf: { rating: string; rank: string; maxRating: string };
  loading: boolean;
}

export function useCodingStats(lcUsername: string, cfHandle: string): CodingStats {
  const [stats, setStats] = useState<CodingStats>({
    lc: { rating: '---', badge: '---', rank: '---' },
    cf: { rating: '---', rank: '---', maxRating: '---' },
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      const results = await Promise.allSettled([
        // LeetCode contest rating via alfa-leetcode-api
        fetch(`https://alfa-leetcode-api.onrender.com/${lcUsername}/contest`, {
          signal: AbortSignal.timeout(15000),
        }).then(r => r.json()),
        // Codeforces official API
        fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`, {
          signal: AbortSignal.timeout(10000),
        }).then(r => r.json()),
      ]);

      if (cancelled) return;

      const newStats: CodingStats = {
        lc: { rating: '---', badge: '---', rank: '---' },
        cf: { rating: '---', rank: '---', maxRating: '---' },
        loading: false,
      };

      // Parse LeetCode contest rating
      if (results[0].status === 'fulfilled') {
        const data = results[0].value;
        if (data && !data.errors && data.contestRating != null) {
          newStats.lc.rating = Math.round(data.contestRating).toString();
          newStats.lc.badge  = data.contestBadges?.name ?? '---';
          newStats.lc.rank   = data.contestGlobalRanking
            ? `#${data.contestGlobalRanking.toLocaleString()}`
            : '---';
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

      setStats(newStats);
    }

    fetchAll();
    return () => { cancelled = true; };
  }, [lcUsername, cfHandle]);

  return stats;
}
