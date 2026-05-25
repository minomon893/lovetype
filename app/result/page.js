'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { toPng } from 'html-to-image';

const TYPE_DETAILS = {
  Professor: { 
    color: '#3b82f6', 
    name: 'プロセッサ・タイプ',
    thought: '「だ、大丈夫。順番に整理すれば、ちゃんと分かるから…！」',
    features: 'ちゃんと整理したいタイプ。「んー…つまり、どうしたらいいの？」が口ぐせの、考えるのが得意な子。感情が嫌いなわけじゃないけど、混乱したままだとソワソワする。だから、問題を整理したり、原因を探したり、次どうするかを考えることで安心するタイプ。でも実は、人の感情に飲み込まれやすいからこそ、冷静でいようとしてるのかも。' 
  },
  Harmonizer: { 
    color: '#22c55e', 
    name: 'ハーモナイザー・タイプ',
    thought: '「え、えっと…！みんな仲良しが一番だよぉ…！」',
    features: '空気を守りたいタイプ。ピリッとした空気に、誰より先に気づいちゃう。「大丈夫かな…」「怒ってないかな…」って、無意識に周りを気にしてる。だから、人を安心させたり、場を和ませたりするのがすごく上手。でもその分、自分の気持ちを後回しにしちゃうことも。' 
  },
  Straight: { 
    color: '#ef4444', 
    name: 'ストレート・タイプ',
    thought: '「え？思ったことあるなら普通に言えばよくね？」',
    features: 'そのまま言ってほしいタイプ。「察して！」より「ちゃんと言って！」派。裏読みとか駆け引きより、ストレートな言葉の方が安心できる。だから、自分もわりと本音で話すし、思ったことをそのまま言いやすい。ちょっと大雑把に見えることもあるけど、実はかなり誠実。' 
  },
  Feeling: { 
    color: '#eab308', 
    name: 'フィーリング・タイプ',
    thought: '「えへへ、ちゃんと気持ちがつながってる感じすると安心するぅ…」',
    features: '心の温度を大事にするタイプ。言葉そのものより、どんな気持ちで言ってるかを感じ取るのが得意。だから、冷たい空気や、心が離れた感じにすごく敏感。正しい答えより、「大丈夫だよ」っていう安心感がほしい。一緒にいてホッとできる時間を誰よりも大切にしてる。' 
  },
  Mapping: { 
    color: '#a855f7', 
    name: 'マッピング・タイプ',
    thought: '「その言葉、どういう意味で使ったのか、もう少し聞いてもいい…？」',
    features: 'ちゃんと分かり合いたいタイプ。「どうしてそう思ったの？」「本当はどんな気持ちだったの？」って、相手のことを深く知りたくなる子。曖昧なまま流れるより、ちゃんと言葉にして理解したい。小さなニュアンスの違いにも気づきやすくて、つい考え込みすぎちゃうことも。でもそれは、誤解したまま終わりたくないっていう誠実さ。' 
  }
};

export default function ResultPage() {
  const [result, setResult] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hoverInfo, setHoverInfo] = useState({ text: null, color: '#5c544d' });
  const cardRef = useRef(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('diagnosisResult') || '{"A":0,"B":0,"C":0,"D":0,"E":0}');
    const types = ['Professor', 'Harmonizer', 'Straight', 'Feeling', 'Mapping'];
    let max = 0;
    let typeIndex = 0;
    ['A', 'B', 'C', 'D', 'E'].forEach((k, i) => {
      if (data[k] > max) { max = data[k]; typeIndex = i; }
    });
    setResult({ scores: data, topType: types[typeIndex] });
    setTimeout(() => setIsOpen(true), 500);
  }, []);

  const handleShare = async () => {
    if (cardRef.current) {
      const dataUrl = await toPng(cardRef.current, { backgroundColor: '#fdfbf7' });
      const link = document.createElement('a');
      link.download = 'my-diagnosis-result.png';
      link.href = dataUrl;
      link.click();
      const text = `私の診断結果は「${TYPE_DETAILS[result.topType].name}」でした！\n#恋愛話し合いタイプ診断\n\n診断はこちらから👇\nhttps://your-app-url.com`;
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
      alert("診断画像を保存しました！");
    }
  };

  if (!result) return <div style={{textAlign:'center', marginTop:'20%'}}>診断結果を読み込み中...</div>;

  return (
    <main style={{ padding: '1.5rem', textAlign: 'center', background: '#fdfbf7', minHeight: '100vh', fontFamily: "'游明朝', 'Yu Mincho', serif", color: '#5c544d' }}>
      <Link href="/" style={{ position: 'absolute', top: '20px', left: '20px', textDecoration: 'none', color: '#5c544d', fontWeight: 'bold', zIndex: 10 }}>← TOPに戻る</Link>

      <div className={`curtain-container ${isOpen ? 'open' : ''}`}>
        <div className="curtain left"></div>
        <div className="curtain right"></div>
      </div>

      <div ref={cardRef} style={{ background: '#fdfbf7', padding: '0.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', color: '#443355', marginBottom: '1rem' }}><span style={{ borderBottom: '2px solid #ff6b6b' }}>{TYPE_DETAILS[result.topType].name}</span></h1>
        
        <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
          <img src={`/images/${result.topType.toLowerCase()}.jpg`} alt={result.topType} style={{ width: '100%', maxWidth: '280px', maxHeight: '250px', objectFit: 'contain' }} />
        </div>

        <div className="balloon">{TYPE_DETAILS[result.topType].thought}</div>

        <div style={{ position: 'relative', height: '35px', margin: '1.5rem auto', maxWidth: '400px', borderRadius: '20px', overflow: 'hidden', display: 'flex', border: '2px solid #eee' }}>
          {['A', 'B', 'C', 'D', 'E'].map((k, i) => {
            const typeKeys = ['Professor', 'Harmonizer', 'Straight', 'Feeling', 'Mapping'];
            const typeName = typeKeys[i];
            const percentage = Math.round((result.scores[k] / 10) * 100);
            const width = (result.scores[k] / 10) * 100;
            return (
              <div 
                key={k} 
                style={{ 
                  width: `${width}%`, 
                  background: TYPE_DETAILS[typeName].color, 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 'bold',
                  overflow: 'hidden'
                }} 
                onMouseEnter={() => setHoverInfo({ text: `${TYPE_DETAILS[typeName].name}: ${percentage}%`, color: TYPE_DETAILS[typeName].color })}
                onMouseLeave={() => setHoverInfo({ text: null, color: '#5c544d' })}
                onClick={() => setHoverInfo({ text: `${TYPE_DETAILS[typeName].name}: ${percentage}%`, color: TYPE_DETAILS[typeName].color })}
              >
                {width > 12 ? `${percentage}%` : ''}
              </div>
            );
          })}
        </div>
        {hoverInfo.text && <p style={{ fontWeight: 'bold', color: hoverInfo.color, marginBottom: '1rem' }}>{hoverInfo.text}</p>}

        <div style={{ maxWidth: '450px', margin: '0 auto', textAlign: 'left', padding: '1.5rem', background: 'rgba(255,255,255,0.5)', borderRadius: '20px' }}>
          <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>{TYPE_DETAILS[result.topType].features}</p>
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', alignItems: 'center' }}>
        <button onClick={handleShare} className="button" style={{ border: 'none', cursor: 'pointer', background: '#443355', color: '#fff' }}>画像を保存して共有</button>
        <Link href="/match" className="button-sub" style={{ textDecoration: 'none' }}>相性を見る</Link>
        <Link href="/dictionary" className="button-sub" style={{ textDecoration: 'none' }}>各タイプの説明を見る</Link>
      </div>

      <style jsx>{`
        .curtain-container { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 100; }
        .curtain { position: absolute; top: 0; width: 50%; height: 100%; background: #991b1b; transition: 2s ease-in-out; }
        .left { left: 0; } .right { right: 0; }
        .curtain-container.open .left { transform: translateX(-100%); }
        .curtain-container.open .right { transform: translateX(100%); }
        .button { padding: 0.8rem 1.8rem; border-radius: 50px; font-weight: bold; transition: 0.3s; }
        .button:hover { transform: scale(1.05); }
        .button-sub { padding: 0.6rem 1.2rem; background: transparent; border: 1px solid #ccc; border-radius: 50px; cursor: pointer; color: #888; transition: 0.3s; font-size: 0.9rem; }
        .button-sub:hover { border-color: #888; background: #f0f0f0; }
        .balloon { position: relative; background: #f0f0f0; padding: 1.2rem; border-radius: 20px; max-width: 400px; margin: 0.5rem auto; font-style: italic; color: #5c544d; font-size: 0.9rem; }
        .balloon::after { content: ''; position: absolute; top: -10px; left: 50%; border-left: 10px solid transparent; border-right: 10px solid transparent; border-bottom: 10px solid #f0f0f0; margin-left: -10px; }
      `}</style>
    </main>
  );
}