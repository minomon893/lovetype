'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const types = ['Professor', 'Harmonizer', 'Straight', 'Feeling', 'Mapping'];
const typeNames = { Professor: 'プロセッサ', Harmonizer: 'ハーモナイザー', Straight: 'ストレート', Feeling: 'フィーリング', Mapping: 'マッピング' };

const matchData = {
  "Mapping-Mapping": { score: 70, name: "合わせ鏡", desc: "情報量が多く、互いの解像度は最高。ただ、一度ズレると「正しさ」のぶつかり合いになり、泥沼化するリスクも。" },
  "Mapping-Professor": { score: 45, name: "設計図と歯車", desc: "マッピングタイプが「指示」まで言語化できればスムーズ。だがそうなった過程まで共有できないとマッピングタイプは寂しくなるかも。" },
  "Mapping-Harmonizer": { score: 30, name: "分析者と避難民", desc: "マッピングタイプの丁寧さが「追及」に変換されやすい。ハーモナイザータイプに安心感を与えながら少しずつ開示する工夫が必要。" },
  "Mapping-Straight": { score: 55, name: "深海と水面", desc: "言葉の裏を読みすぎる側と、読まない側。ストレートタイプが相手からの質問攻めに理解を示すことで、マッピングタイプも少しずつ「この人には深読み不要」と割り切れるようになるかも。" },
  "Mapping-Feeling": { score: 50, name: "思考と感情", desc: "「理論で裏付けたいマッピングタイプと、感覚を重視するフィーリングタイプ。互いの「納得の基準」が異なることを前提にすると、会話が噛み合いやすい。" },
  "Professor-Professor": { score: 90, name: "最短ルート", desc: "無駄のない息の合った二人。意見が食い違うと「正しさ」を巡って議論が止まらなくなることも。相手の考えもまた一つの正解だと認めることが、お互いの思考を生かす土壌に。" },
  "Professor-Harmonizer": { score: 60, name: "保護者と子供", desc: "プロセッサタイプの現実的で隙のない解決案にハーモナイザータイプも納得。かと思いきや、あとから心が追い付いてないことに気付きがちなので要注意。" },
  "Professor-Straight": { score: 85, name: "マニュアル思考", desc: "事実のみで会話が進む。効率的だが、情緒的な繋がりや互いの内面への理解が生まれにくいが案外気にしないのがこの二人。" },
  "Professor-Feeling": { score: 25, name: "ロボットと人間", desc: "「解決してほしいんじゃない、寄り添って」の典型的な衝突が起きやすい。互いの目的が違うと知ることが最初で最大の関門かも。" },
  "Harmonizer-Harmonizer": { score: 80, name: "静かな湖畔", desc: "波風は立たないが、根本的な問題が先送りになりがち。ある日突然、ダムが決壊するように破局することも。相手を信じて話してみる勇気がだいじ。" },
  "Harmonizer-Straight": { score: 50, name: "天然と気遣い", desc: "ストレートタイプの何気ない言葉にハーモナイザータイプが傷つきそれを隠すことで溝が深まる可能性あり。隠さなくていいと思える信用をストレートタイプが勝ち取れるかが肝。" },
  "Harmonizer-Feeling": { score: 75, name: "ぬくもり空間", desc: "雰囲気や感覚を重視する傾向が一致しているため、心地よい関係を築ける二人。遠慮しすぎかもと思っても、焦って関係を進めるより、自然に仲が深まるの待てばきっと上手くいく。" },
  "Straight-Straight": { score: 95, name: "透明な世界", desc: "裏表がなく、非常にシンプル。喧嘩になってもすぐ忘れる。深い会話は少なめだけれど、嫌いなわけじゃない。けどたまにでいい。" },
  "Straight-Feeling": { score: 65, name: "陽だまり", desc: "ストレートの明るさに、フィーリング側が救われる。細かい言葉のトス回しは苦手。ストレートタイプが必要に応じて補足説明を意識するとフィーリングタイプはより安心。" },
  "Feeling-Feeling": { score: 85, name: "共鳴と心酔", desc: "理屈抜きの愛を感じ合える。ただし、双方が感情的になると収拾がつかなくなる可能性も。冷静な視点が必要な時に意識的に距離を置くことも一つの手。" }
};

export default function MatchPage() {
  const [leftType, setLeftType] = useState('Professor');
  const [rightType, setRightType] = useState('Professor');
  const [result, setResult] = useState(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('diagnosisResult');
    if (saved) {
      const data = JSON.parse(saved);
      const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);
      const typeMap = { A: 'Professor', B: 'Harmonizer', C: 'Straight', D: 'Feeling', E: 'Mapping' };
      setLeftType(typeMap[sorted[0][0]]);
    }
  }, []);

  const handleMatch = () => {
    const sortedKey = [leftType, rightType].sort().join('-');
    const found = matchData[sortedKey] || matchData[[rightType, leftType].join('-')];
    setResult(found);
    setIsRevealed(true);
  };

  return (
    <main style={{ padding: '2rem 1.5rem', textAlign: 'center', background: '#fdfbf7', minHeight: '100vh', fontFamily: "'游明朝', 'Yu Mincho', serif", boxSizing: 'border-box' }}>
      <Link href="/" style={{ position: 'fixed', top: '20px', left: '20px', color: '#5c544d', fontWeight: 'bold' }}>← TOPに戻る</Link>
      
      <h1 style={{ marginBottom: '2rem' }}>相性診断</h1>

      {!isRevealed ? (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', margin: '2rem 0', flexWrap: 'wrap' }}>
          {[ {type: leftType, set: setLeftType}, {type: rightType, set: setRightType} ].map((item, idx) => (
            <div key={idx} className="char-box">
              <div className="scroll-inner">
                {types.map(t => (
                  <div key={t} className={`card ${item.type === t ? 'selected' : ''}`} onClick={() => item.set(t)}>
                    <img src={`/images/${t.toLowerCase()}.jpg`} alt={t} />
                    <span className="type-label">{typeNames[t]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '30px', margin: '3rem 0' }}>
           <img src={`/images/${leftType.toLowerCase()}.jpg`} style={{ width: '150px', height: 'auto' }} />
           <span style={{ fontSize: '2rem', color: '#888' }}>×</span>
           <img src={`/images/${rightType.toLowerCase()}.jpg`} style={{ width: '150px', height: 'auto' }} />
        </div>
      )}

      {!isRevealed && <button onClick={handleMatch} className="match-btn">相性を見る</button>}

      {isRevealed && result && (
        <div className="result-effect" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.2rem', color: '#888' }}>{result.name}</h2>
          <h2 style={{ fontSize: '5rem', color: '#ff6b6b', margin: '0.5rem 0' }}>{result.score}%</h2>
          <p style={{ lineHeight: '1.8' }}>{result.desc}</p>
          <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Link href="/dictionary" className="dict-link">各タイプの説明を見る</Link>
            <button onClick={() => { setIsRevealed(false); setResult(null); }} className="reset-btn">別の相性を試す</button>
          </div>
        </div>
      )}

      {!isRevealed && (
        <div style={{ marginTop: '4rem', padding: '1.5rem', background: '#fcfcfc', borderRadius: '15px', color: '#aaa', fontSize: '0.8rem', maxWidth: '500px', margin: '4rem auto 0' }}>
          <p style={{ fontWeight: 'bold', marginBottom: '1rem' }}>
            ⚠️ 相性％を見る前のお約束
          </p>
          <p style={{ lineHeight: '1.8', fontSize: '0.95rem' }}>
            この数値は、ふたりの関係を決定するものではありません。<br />
            人は誰しも全てのタイプの側面を持っており、<br />
            これはあくまで話し合いにおけるOS（初期設定）の傾向です。<br />
            ％が低い場合も、お互いの工夫や理解を深める<br />
            チャンスだと捉えてみてくださいね。
          </p>
        </div>
      )}

      <style jsx>{`
        .char-box { width: 140px; height: 240px; border: 2px solid #e0ddd8; border-radius: 20px; overflow: hidden; background: #fff; text-align: left; }
        .scroll-inner { height: 100%; overflow-y: auto; padding: 10px; }
        .card { display: flex; flex-direction: column; align-items: center; padding: 8px 5px; cursor: pointer; border-radius: 12px; gap: 4px; margin-bottom: 8px; }
        .card.selected { background: #fff1f1; border: 1px solid #ffcccc; }
        .card img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
        .type-label { font-size: 0.7rem; white-space: nowrap; }
        .match-btn { padding: 1rem 3rem; background: #443355; color: white; border: none; border-radius: 50px; font-weight: bold; cursor: pointer; }
        .result-effect { animation: pop 0.6s ease-out; }
        @keyframes pop { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
        .dict-link { color: #5c544d; text-decoration: underline; font-size: 0.9rem; }
        .reset-btn { color: #888; background: none; border: none; cursor: pointer; font-size: 0.9rem; }
      `}</style>
    </main>
  );
}