'use client'

import { useState } from 'react'
import Alert from '../alert/custom-alert'

export default function LiteracyAdventure() {
  const [currentScene, setCurrentScene] = useState(0)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [alertOpen, setAlertOpen] = useState(false)
  const [alertMessage, setAlertMessage] = useState('')
  const [alertType, setAlertType] = useState('info')

  const scenes = [
    {
      title: 'Petualangan di Hutan Cerita',
      text: 'Kamu memasuki hutan misterius yang penuh dengan buku-buku ajaib. Di depanmu ada tiga jalan berbeda. Jalan mana yang akan kamu pilih?',
      choices: [
        {
          text: 'Jalan ke kiri menuju Istana Penulis',
          correct: true,
          feedback: 'Bagus! Kamu memilih jalan yang penuh dengan petualangan penuh warna.'
        },
        {
          text: 'Jalan ke tengah menuju Gua Gelap',
          correct: false,
          feedback: 'Hmm, jalan ini gelap dan menyeramkan. Coba pilihan lain!'
        },
        {
          text: 'Jalan ke kanan menuju Danau Tenang',
          correct: false,
          feedback: 'Danau ini indah tapi membosankan. Coba pilihan yang lebih menarik!'
        }
      ]
    },
    {
      title: 'Istana Penulis',
      text: 'Kamu tiba di istana yang indah. Seorang penulis misterius mengajukan pertanyaan: "Apa itu tema dalam sebuah cerita?"',
      choices: [
        {
          text: 'Ide atau pesan utama yang ingin disampaikan penulis',
          correct: true,
          feedback: 'Sempurna! Kamu memahami elemen penting dalam cerita.'
        },
        {
          text: 'Nama karakter utama dalam cerita',
          correct: false,
          feedback: 'Itu adalah nama karakter, bukan tema. Coba lagi!'
        },
        {
          text: 'Waktu dan tempat cerita terjadi',
          correct: false,
          feedback: 'Itu adalah setting, bukan tema. Coba pilihan lain!'
        }
      ]
    },
    {
      title: 'Ruang Buku Legendaris',
      text: 'Kamu memasuki ruang penuh buku-buku terkenal. Penulis Terkenal memberikan tantangan membaca: "Berapa banyak karakter utama yang biasanya ada dalam cerita heroik klasik?"',
      choices: [
        {
          text: '1 - Karakter utama yang bertindak sendiri',
          correct: true,
          feedback: 'Benar! Biasanya cerita heroik berfokus pada satu tokoh utama.'
        },
        {
          text: '5 - Tim yang bekerja bersama',
          correct: false,
          feedback: 'Itu lebih cocok untuk cerita kelompok, bukan cerita heroik klasik.'
        },
        {
          text: '10 - Semakin banyak karakter semakin baik',
          correct: false,
          feedback: 'Terlalu banyak karakter malah membuat cerita membingungkan!'
        }
      ]
    },
    {
      title: 'Perpustakaan Akhir',
      text: 'Kamu mencapai perpustakaan terakhir dan menemukan buku emas! Pertanyaan final: "Apa manfaat utama membaca cerita?"',
      choices: [
        {
          text: 'Mengembangkan imajinasi dan empati terhadap karakter',
          correct: true,
          feedback: 'Luar biasa! Kamu telah menyelesaikan petualangan Literasi dengan sukses!'
        },
        {
          text: 'Hanya untuk menghabiskan waktu saja',
          correct: false,
          feedback: 'Membaca punya manfaat lebih besar dari itu!'
        },
        {
          text: 'Tidak ada manfaatnya',
          correct: false,
          feedback: 'Membaca sangat bermanfaat untuk perkembangan kita!'
        }
      ]
    }
  ]

  const handleChoice = (choice) => {
    if (choice.correct) {
      setScore(score + 25)
    }

    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1)
    } else {
      setCompleted(true)
    }
  }

  const resetGame = () => {
    setCurrentScene(0)
    setScore(0)
    setCompleted(false)
  }

  const scene = scenes[currentScene]

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '2px solid rgba(0, 212, 255, 0.3)'
        }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem' }}>📚 Petualangan Literasi</h1>
          <div style={{
            background: 'rgba(0, 212, 255, 0.1)',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '1rem',
            fontWeight: '600'
          }}>
            Skor: {score}/{scenes.length * 25}
          </div>
        </div>

        {!completed ? (
          <>
            {/* Progress */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                Adegan {currentScene + 1} dari {scenes.length}
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: 'rgba(0, 212, 255, 0.2)',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${((currentScene + 1) / scenes.length) * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #00d4ff, #0099cc)',
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>

            {/* Scene Content */}
            <div style={{
              background: 'rgba(0, 212, 255, 0.05)',
              padding: '2rem',
              borderRadius: '12px',
              marginBottom: '2rem',
              border: '1px solid rgba(0, 212, 255, 0.2)'
            }}>
              <h2 style={{ marginTop: 0, color: '#00d4ff' }}>{scene.title}</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                {scene.text}
              </p>
            </div>

            {/* Choices */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {scene.choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => {
                    handleChoice(choice)
                    setAlertMessage(choice.feedback)
                    setAlertType(choice.correct ? 'success' : 'warning')
                    setAlertOpen(true)

                    setTimeout(() => setAlertOpen(false), 2500)
                  }}
                  style={{
                    background: 'rgba(0, 212, 255, 0.1)',
                    border: '2px solid rgba(0, 212, 255, 0.3)',
                    color: 'inherit',
                    padding: '1rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(0, 212, 255, 0.2)'
                    e.target.style.borderColor = '#00d4ff'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(0, 212, 255, 0.1)'
                    e.target.style.borderColor = 'rgba(0, 212, 255, 0.3)'
                  }}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Completion Screen */}
            <div style={{
              textAlign: 'center',
              padding: '3rem 2rem',
              background: 'rgba(0, 212, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(0, 212, 255, 0.2)'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Petualangan Selesai!</h2>
              <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Selamat! Kamu telah menyelesaikan Petualangan Literasi dengan skor{' '}
                <strong style={{ color: '#00d4ff' }}>{score}/{scenes.length * 25}</strong>
              </p>
              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                <button
                  onClick={resetGame}
                  style={{
                    background: 'linear-gradient(135deg, #00d4ff, #0099cc)',
                    color: 'white',
                    border: 'none',
                    padding: '0.8rem 2rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}
                >
                  Mainkan Lagi
                </button>
                <a
                  href="/"
                  style={{
                    background: 'rgba(0, 212, 255, 0.1)',
                    color: '#00d4ff',
                    border: '2px solid #00d4ff',
                    padding: '0.8rem 2rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#00d4ff'
                    e.target.style.color = '#0a0e27'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(0, 212, 255, 0.1)'
                    e.target.style.color = '#00d4ff'
                  }}
                >
                  Kembali ke Beranda
                </a>
              </div>
            </div>
          </>
        )}
        <Alert
          open={alertOpen}
          message={alertMessage}
          type={alertType}
          onClose={() => setAlertOpen(false)}
        />
      </div>
    </div>
  )
}
