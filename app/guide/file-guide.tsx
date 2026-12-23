'use client'

import { useEffect, useState } from "react"
import { ArrowDownToLine, ArrowUpRight, Check, Plus } from "lucide-react"
import Image from "next/image"
import styles from "./file-guide.module.css"

const guides = [
  {
    id: "file-upload", title: "音源・資料の送り方",
    steps: [
      { title: "ご予約日を確認", alt: "スタジオご利用日の下にある「利用日を切り替える」", height: 122, box: [1,47,98,46],
        text: "ご予約が複数ある場合は、音源を送るご利用日を選択してください。" },
      { title: "ファイルを選択", alt: "雲の矢印が付いた「ファイルを選択」欄", height: 197, box: [2,23,96,73],
        text: "「音源・資料を送る」から、伴奏音源や歌詞などのファイルを選択してください。" },
      { title: "内容を確認して送信", alt: "確認画面で「修正する」の右にある「送信する」ボタン", height: 190, box: [25,64,74,30],
        text: "「送信内容を確認」→「送信する」の順に押してください。" },
    ],
    note: <>歌ってみたの収録では、<strong>歌声の入っていない伴奏音源</strong>をご用意ください。</>,
  },
  {
    id: "file-download", title: "完成した音源・動画の受け取り方",
    steps: [
      { title: "マイページを開く", alt: "納品日時の下に保存期限が表示されます", height: 143, box: [1,40,75,30],
        text: "納品のお知らせが届いたら、マイページの「ファイルを受け取る」をご確認ください。" },
      { title: "再生して確認", alt: "音源の場合はプレーヤー左側の三角が再生ボタン", height: 100, box: [2,51,17,48],
        text: "再生ボタンから、対応する形式の音源や動画を確認できます。" },
      { title: "ダウンロードして保存", alt: "ファイル名の右端にある下向き矢印のボタン", height: 70, box: [80,10,17,80],
        text: <>ファイル名の右側にある<ArrowDownToLine aria-hidden className="inline-block size-4 text-[#304f71]" />ダウンロードボタンから、ご自身の端末に保存してください。<br />複数のファイルは「すべてダウンロード」でまとめて保存できます。必要なものだけ保存するときは「選択する」を押してください。</> },
    ],
    note: <>保存期間は原則<strong>30日間</strong>です。表示された期限までにダウンロードしてください。</>,
  },
]

export function FileGuide() {
  const [open, setOpen] = useState("")
  useEffect(() => {
    function follow() {
      const id = location.hash.slice(1)
      setOpen(guides.some(g => g.id === id) ? id : "")
    }
    follow()
    window.addEventListener("hashchange", follow)
    return () => window.removeEventListener("hashchange", follow)
  }, [])
  useEffect(() => {
    if (!open || location.hash !== "#" + open) return
    // Align after history restoration and the previous panel's collapse.
    let frame: number
    function align() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (location.hash === "#" + open) document.getElementById(open)?.scrollIntoView({ behavior: "instant" })
        })
      })
    }
    align()
    window.addEventListener("pageshow", align)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pageshow", align)
    }
  }, [open])
  return (
    <section className={styles.guide} aria-labelledby="file-guide">
      <h3 id="file-guide" className="text-lg font-bold sm:text-2xl">音源・資料の送付とお受け取り</h3>
      <p className="mt-2 mb-6">ご予約確定後は、マイページから音源・資料の送付や、完成した音源・動画のお受け取りができます。</p>
      {guides.map(({id,title,steps,note}, k) => (
        <div key={id} id={id} className={styles.group}>
          <h4>
            <button type="button" aria-expanded={open === id} aria-controls={id+"-steps"}
              onClick={e => {
                const top = e.currentTarget.getBoundingClientRect().top
                if (location.hash === "#" + open) history.replaceState(history.state, "", location.pathname + location.search)
                setOpen(open === id ? "" : id)
                const button = e.currentTarget
                if (open && open !== id) requestAnimationFrame(() => {
                  if (button.getBoundingClientRect().top < 90) window.scrollBy(0,button.getBoundingClientRect().top-top)
                })
              }}>
              <small>0{k+1}</small>{title}<Plus aria-hidden size={20} />
            </button>
          </h4>
          <div id={id+"-steps"} hidden={open !== id}>
            {open === id && <>
              <ol>
                {steps.map(({title,alt,height,box:[x,y,w,h],text},i) => (
                  <li key={title}>
                    <small>STEP 0{i+1}</small>
                    <h5 className="mt-1 mb-3 text-[17px] font-bold">{title}</h5>
                    <figure>
                      <div className="relative w-full">
                        <Image unoptimized src={`/file-guide/${3*k+i}.webp`} width={692} height={height*2} alt={alt} className="w-full h-auto" />
                        <span aria-hidden className={styles.ring} style={{left:x+"%",top:y+"%",width:w+"%",height:h+"%"}}>
                          {!(k === 1 && i === 0) && <svg className={styles.finger} viewBox="0 0 24 26" fill="white" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M8 15V3a2 2 0 0 1 4 0v8a2 2 0 0 1 4 0v1a2 2 0 0 1 4 1q3 0 2 5l-2 6H9L2 14q0-3 3-2Z"/></svg>}
                        </span>
                      </div>
                    </figure>
                    <p className="mt-3">{text}</p>
                  </li>
                ))}
              </ol>
              {!k && <p className="mt-5 flex gap-2"><Check aria-hidden className="mt-1 size-4 shrink-0 text-[#276e5e]" />「スタジオに送信しました。」と表示されたら完了です。</p>}
              <p className={styles.note}>{note}</p>
            </>}
          </div>
        </div>
      ))}
      <a href="https://reserve.united-studio.com/account/files" className={styles.link}>マイページを開く <ArrowUpRight size={18} aria-hidden /></a>
    </section>
  )
}
