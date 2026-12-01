import { useState } from 'react'
import './App.css'

const cards = [
  {
    title: '在学什么',
    body: '人工智能工程技术专业。这学期在学深度学习，刚用 PyTorch 跑完 Transformer 的翻译模型。',
  },
  {
    title: '这周做了什么',
    body: '用 React + Vite 写了这个页面，换成自己的内容，构建成静态文件，推到 GitHub Pages 上线。',
  },
  {
    title: '接下来想做什么',
    body: '把模型推理接进页面，做一个能真正对话的小工具，而不是只放一张静态名片。',
  },
]

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="page">
      <header className="hero">
        <p className="tag">Week 7 · Static Site</p>
        <h1>你好，我是 yuxin</h1>
        <p className="lead">
          人工智能工程技术专业学生。这个页面是我用 React + Vite 写的，构建之后发布到 GitHub Pages——
          你现在看到的每一个字，都是本地写完再传上去的。
        </p>
        <div className="actions">
          <a className="btn" href="https://github.com/yxl070617" target="_blank" rel="noreferrer">
            我的 GitHub
          </a>
          <button className="btn ghost" type="button" onClick={() => setCount((c) => c + 1)}>
            点我一下：{count}
          </button>
        </div>
      </header>

      <section className="cards">
        {cards.map((c) => (
          <article className="card" key={c.title}>
            <h2>{c.title}</h2>
            <p>{c.body}</p>
          </article>
        ))}
      </section>

      <footer className="foot">
        <span>2026 · 深度学习课程第 7 周作业</span>
        <span>React 19 + Vite 8</span>
      </footer>
    </div>
  )
}

export default App
