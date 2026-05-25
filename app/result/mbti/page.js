'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';

console.log("Supabase URL Check:", process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log("Supabase Key Check:", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "設定されています" : "空です");

// Supabaseクライアントの初期化
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

const MBTI_GROUPS = [
  { name: 'SJ (水色)', types: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'], color: '#bae6fd' },
  { name: 'SP (黄色)', types: ['ISTP', 'ISFP', 'ESTP', 'ESFP'], color: '#fef08a' },
  { name: 'NT (薄紫)', types: ['INTJ', 'INTP', 'ENTJ', 'ENTP'], color: '#e9d5ff' },
  { name: 'NF (黄緑)', types: ['INFJ', 'INFP', 'ENFJ', 'ENFP'], color: '#dcfce7' },
];

export default function MbtiDistributionPage() {
  const [votes, setVotes] = useState([]);
  const [showGraph, setShowGraph] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('hasVoted') === 'true') {
      setShowGraph(true);
    }
    fetchVotes();
    const channel = supabase
      .channel('realtime mbti_votes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'mbti_votes' }, fetchVotes)
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  async function fetchVotes() {
    const { data, error } = await supabase.from('mbti_votes').select('mbti_type');
    if (error) {
      console.error("SELECT権限エラー（ポリシー設定を確認してください）:", error);
      return;
    }
    const total = data.length || 1;
    const counts = data.reduce((acc, curr) => { 
      acc[curr.mbti_type] = (acc[curr.mbti_type] || 0) + 1; 
      return acc; 
    }, {});
    const sorted = Object.entries(counts)
      .map(([type, count]) => ({ type, count, percent: (count / total) * 100 }))
      .sort((a, b) => b.count - a.count);
    setVotes(sorted);
  }

  async function handleVote(type) {
    const { error } = await supabase.from('mbti_votes').insert([{ mbti_type: type }]);
    if (!error) {
      localStorage.setItem('hasVoted', 'true');
      setShowGraph(true);
    } else {
      console.error("INSERT権限エラー詳細:", error);
      alert("投票に失敗しました。Supabaseのポリシー設定で 'anon' ロールに対して INSERT と SELECT の許可が設定されているか確認してください。");
    }
  }

  const resetVote = () => {
    localStorage.removeItem('hasVoted');
    setShowGraph(false);
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto', fontFamily: "'游明朝', 'Yu Mincho', serif", color: '#5c544d' }}>
      <Link href="/result" style={{ textDecoration: 'none', color: '#5c544d', fontWeight: 'bold' }}>← 戻る</Link>
      {!showGraph ? (
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '2rem' }}>あなたのMBTIは何ですか？</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '2rem' }}>
            {MBTI_GROUPS.map((group) => (
              <div key={group.name} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {group.types.map((type) => (
                  <button key={type} type="button" onClick={() => handleVote(type)} 
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid #dcd7d1', background: group.color, cursor: 'pointer', fontWeight: 'bold' }}>
                    {type}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <button onClick={() => setShowGraph(true)} style={{ background: 'none', border: 'none', color: '#888', textDecoration: 'underline', cursor: 'pointer' }}>結果だけ見る</button>
        </div>
      ) : (
        <div style={{ marginTop: '2rem' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>📊 MBTI分布（リアルタイム）</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {votes.map((item, index) => (
              <div key={item.type} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '60px', fontWeight: 'bold' }}>{index + 1}位: {item.type}</span>
                <div style={{ flex: 1, height: '20px', background: '#eee', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.percent}%`, height: '100%', background: '#ff6b6b' }} />
                </div>
                <span style={{ width: '50px', fontSize: '0.9rem' }}>{Math.round(item.percent)}%</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <button onClick={resetVote} style={{ background: 'none', border: 'none', color: '#ff6b6b', textDecoration: 'underline', cursor: 'pointer' }}>投票をやり直す</button>
          </div>
        </div>
      )}
    </main>
  );
}