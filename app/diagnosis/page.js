'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const questions = [
  { text: "初対面で安心するのは", options: ["話が分かりやすい人", "柔らかい雰囲気の人", "裏表なさそうな人", "感情表現が豊かな人", "会話の解像度が高い人"] },
  { text: "「孤独」に近い感覚は", options: ["話が通じないこと", "居場所がないこと", "本音を言えないこと", "思いやりがないこと", "理解されないこと"] },
  { text: "パートナーに「なんでもない」と言われたら", options: ["[いや絶対なんかあるでしょ」", "「怒らせたかも…」", "「話したくないならいいや」", "「何かしてあげれることはないかな」", "「なんで言ってくれないんだろう」"] },
  { text: "人と話していて、一番引っかかるのは", options: ["何が言いたいか分からない", "愚痴や噂話ばかり", "本音を言ってくれない", "礼儀がなってない", "昔の発言と矛盾している"] },
  { text: "映画で大事なのは", options: ["テーマやメッセージ性", "観た後の意見交換", "映像のクオリティ", "映画を観るという実体験", "伏線が回収されたか"] },
  { text: "誰かと一緒にゲームするとき意識してるのは", options: ["勝ち筋", "皆が楽しめてるか", "特にない", "その場のノリ", "ルールの理解度"] },
  { text: "白い部屋に一つだけ置くなら", options: ["机", "ソファ", "カーテン", "照明", "時計"] },
  { text: "プレゼントをあげるなら", options: ["誰がもらっても嬉しいもの", "相手っぽさを感じたもの", "普段手が出しにくい値段のもの", "相手が欲しいと言っていたもの", "相手の役に立ちそうなもの"] },
  { text: "Googleレビューで高評価するなら", options: ["高評価で割引がつくヘアサロン", "店員さんの対応が温かなカフェ", "料理が美味しい定食屋", "楽しかったアミューズメントパーク", "お買い得商品の多いスーパー"] },
  { text: "お昼ご飯に食べるなら", options: ["いつもの", "知り合いのオススメ", "その時食べたいもの", "流行りの気になるもの", "食べたことないもの"] }
];

export default function DiagnosisPage() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState({ A: 0, B: 0, C: 0, D: 0, E: 0 });
  const router = useRouter();

  const handleAnswer = (key) => {
    const newScores = { ...scores, [key]: scores[key] + 1 };
    setScores(newScores);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      localStorage.setItem('diagnosisResult', JSON.stringify(newScores));
      router.push('/result');
    }
  };

  const keys = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at top left, #fffcf5, #f3f9f9)',
      padding: '2rem 1rem',
      boxSizing: 'border-box',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <main style={{ 
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center',
        fontFamily: "'游明朝', 'Yu Mincho', serif", 
        color: '#4a4540'
      }}>
        <Link href="/" style={{ 
          position: 'fixed', top: '20px', left: '20px', textDecoration: 'none', 
          color: '#8c857e', fontSize: '0.9rem', fontWeight: 'bold'
        }}>
          ← TOPに戻る
        </Link>

        <div style={{ fontSize: '0.8rem', letterSpacing: '0.1rem', color: '#b5afa9', marginBottom: '2rem' }}>
          質問 {current + 1} / {questions.length}
        </div>

        <h2 style={{ fontSize: '1.4rem', marginBottom: '3rem', lineHeight: '1.6', color: '#3d3833', padding: '0 1rem' }}>
          {questions[current].text}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
          {questions[current].options.map((opt, idx) => (
            <button 
              key={idx} 
              onClick={() => handleAnswer(keys[idx])}
              className="option-button"
            >
              {opt}
            </button>
          ))}
        </div>

        <style jsx>{`
          .option-button {
            width: 100%;
            padding: 1.2rem 1rem;
            font-size: 1rem;
            cursor: pointer;
            border-radius: 12px;
            border: 1px solid #e5e0db;
            background: rgba(255, 255, 255, 0.8);
            transition: all 0.3s ease;
            color: #5c544d;
            box-shadow: 0 2px 4px rgba(0,0,0,0.02);
            box-sizing: border-box; /* サイズ崩れ防止 */
          }
          .option-button:hover {
            background: #fff;
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(184, 176, 169, 0.2);
            border-color: #d1cbc5;
          }
        `}</style>
      </main>
    </div>
  );
}