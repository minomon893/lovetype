'use client';

import Link from 'next/link';

const DICTIONARY_DATA = [
  {
    type: 'Professor',
    name: 'プロセッサ・タイプ',
    thought: '「問題があるなら、原因を特定して対策を打とう。お互いが納得できる解決策さえ決まれば、もうこの話はクリアだよね！」',
    features: '「何が問題で、どうすれば改善できるか」を最優先で考えるタイプ。感情の起伏に慣れていないのは概ね事実ですが、感情を軽視しているわけではありません。'
  },
  {
    type: 'Harmonizer',
    name: 'ハーモナイザー・タイプ',
    thought: '「話し合いがヒートアップして、関係が壊れるのが一番怖い。私が一歩引いて丸く収まるなら、深く議論しなくてもいいよ。」',
    features: '空気の悪化や衝突に非常に敏感なタイプ。話し合いが始まると、「関係が壊れるかもしれない」という不安が先に来やすく、まず“安心できる空気”を取り戻そうとします。'
  },
  {
    type: 'Straight',
    name: 'ストレート・タイプ',
    thought: '「不満があるなら、遠回しに言わずに言葉で教えてほしいな。言ってくれさえすれば、こっちもまっすぐ向き合うからさ！」',
    features: '言葉をそのまま受け取る、裏表の少ないタイプ。「どっちでもいい」は本当に“どっちも好き”の意味だったりします。悪意がないからこそ、相手の深読みとの差が生まれやすかったりします。'
  },
  {
    type: 'Feeling',
    name: 'フィーリング・タイプ',
    thought: '「正しいか正しくないかじゃなくて、私の気持ちに寄り添ってほしい。心が繋がっている安心感さえあれば、理屈はいらないんだ。」',
    features: '言葉の正しさよりも、声のトーン・空気感・温度・愛情の気配を重視するタイプ。解決よりも、「ちゃんと好きでいてくれてる」という感覚が安心材料になります。'
  },
  {
    type: 'Mapping',
    name: 'マッピング・タイプ',
    thought: '「大切なパートナーだからこそ、お互いの価値観のズレを無くしたい。何ひとつ隠さず、すべてをオープンに分かり合おう。」',
    features: '誤解を避けるために、感情や経緯を細かく共有しようとするタイプ。“全部説明するから、ちゃんと分かり合いたい”という誠実さを持っています。情報不足や曖昧さに不安を感じやすいようです。'
  }
];

export default function DictionaryPage() {
  return (
    <main style={{ padding: '2rem', background: '#fdfbf7', fontFamily: "'游明朝', 'Yu Mincho', serif", color: '#5c544d' }}>
      <Link href="/" style={{ color: '#5c544d', textDecoration: 'none', fontWeight: 'bold' }}>← TOPに戻る</Link>
      <h1 style={{ textAlign: 'center', margin: '2rem 0' }}>話し合いタイプ辞典</h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {DICTIONARY_DATA.map((item) => (
          <div key={item.type} style={{ background: '#fff', padding: '2rem', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '1.5rem' }}>
              <img 
                src={`/images/${item.type.toLowerCase()}.jpg`} 
                style={{ width: '100px', height: 'auto', borderRadius: '10px', objectFit: 'contain' }} 
              />
              <h2 style={{ margin: 0 }}>{item.name}</h2>
            </div>
            
            <div className="balloon">{item.thought}</div>
            
            <p style={{ lineHeight: '1.8', marginTop: '1.5rem' }}>{item.features}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        .balloon {
          position: relative;
          background: #f0f0f0;
          padding: 1rem;
          border-radius: 15px;
          font-style: italic;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }
        .balloon::after {
          content: '';
          position: absolute;
          top: -10px;
          left: 30px;
          border-left: 10px solid transparent;
          border-right: 10px solid transparent;
          border-bottom: 10px solid #f0f0f0;
        }
      `}</style>
    </main>
  );
}