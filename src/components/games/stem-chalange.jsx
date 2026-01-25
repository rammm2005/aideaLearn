'use client'

import { useState } from 'react'

export default function StemChallenge() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answered, setAnswered] = useState(false)

  const questions = [
    {
      id: 1,
      title: 'Persamaan Linear Dasar',
      question: 'Jika x + 5 = 12, berapa nilai x?',
      image: '🔢',
      answers: [
        { text: '5', correct: false },
        { text: '7', correct: true },
        { text: '10', correct: false },
        { text: '17', correct: false }
      ],
      explanation: 'Untuk mencari x, kita harus mengurangi 5 dari kedua sisi: x + 5 - 5 = 12 - 5, sehingga x = 7'
    },
    {
      id: 2,
      title: 'Sains - Siklus Air',
      question: 'Proses di mana air berubah dari cairan menjadi uap disebut?',
      image: '💧',
      answers: [
        { text: 'Kondensasi', correct: false },
        { text: 'Evaporasi', correct: true },
        { text: 'Pembekuan', correct: false },
        { text: 'Sublimasi', correct: false }
      ],
      explanation: 'Evaporasi adalah proses ketika air cairan menerima panas dan berubah menjadi uap air atau gas.'
    },
    {
      id: 3,
      title: 'Biologi - Fotosintesis',
      question: 'Organisme apa yang dapat melakukan fotosintesis?',
      image: '🌿',
      answers: [
        { text: 'Hewan', correct: false },
        { text: 'Jamur', correct: false },
        { text: 'Tumbuhan hijau', correct: true },
        { text: 'Bakteri', correct: false }
      ],
      explanation: 'Tumbuhan hijau memiliki klorofil yang memungkinkan mereka mengubah cahaya matahari menjadi energi kimia.'
    },
    {
      id: 4,
      title: 'Teknologi - Kecepatan Internet',
      question: 'Satuan kecepatan internet adalah?',
      image: '⚡',
      answers: [
        { text: 'KM/Jam', correct: false },
        { text: 'Mbps (Megabit per detik)', correct: true },
        { text: 'Watt', correct: false },
        { text: 'Ampere', correct: false }
      ],
      explanation: 'Mbps atau Megabit per detik adalah satuan standar untuk mengukur kecepatan transfer data internet.'
    },
    {
      id: 5,
      title: 'Fisika - Gravitasi',
      question: 'Siapa yang menemukan hukum gravitasi universal?',
      image: '🌌',
      answers: [
        { text: 'Albert Einstein', correct: false },
        { text: 'Isaac Newton', correct: true },
        { text: 'Galileo Galilei', correct: false },
        { text: 'Stephen Hawking', correct: false }
      ],
      explanation: 'Isaac Newton menemukan hukum gravitasi universal pada abad ke-17, menjelaskan bagaimana benda-benda tarik-menarik.'
    }
  ]

  const handleAnswer = (index) => {
    setSelectedAnswer(index)
    setAnswered(true)

    if (questions[currentQuestion].answers[index].correct) {
      setScore(score + 20)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setCompleted(true)
    }
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setCompleted(false)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  const question = questions[currentQuestion]
  const isCorrect = answered && questions[currentQuestion].answers[selectedAnswer].correct

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '2px solid rgba(0, 212, 255, 0.3)'
        }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem' }}>🔬 Arena Tantangan STEM</h1>
          <div style={{
            background: 'rgba(0, 212, 255, 0.1)',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '1rem',
            fontWeight: '600'
          }}>
            Skor: {score}/{questions.length * 20}
          </div>
        </div>

        {!completed ? (
          <>
            {/* Progress */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                Pertanyaan {currentQuestion + 1} dari {questions.length}
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: 'rgba(0, 212, 255, 0.2)',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #00d4ff, #0099cc)',
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>

            {/* Question Card */}
            <div style={{
              background: 'rgba(0, 212, 255, 0.05)',
              padding: '2rem',
              borderRadius: '12px',
              marginBottom: '2rem',
              border: '1px solid rgba(0, 212, 255, 0.2)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                {question.image}
              </div>
              <div style={{
                background: 'rgba(0, 212, 255, 0.1)',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                marginBottom: '1rem',
                fontSize: '0.9rem',
                color: '#00d4ff',
                fontWeight: '600',
                display: 'inline-block'
              }}>
                {question.title}
              </div>
              <h2 style={{ marginTop: '1rem', marginBottom: '1.5rem', fontSize: '1.4rem' }}>
                {question.question}
              </h2>
            </div>

            {/* Answers Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              {question.answers.map((answer, index) => {
                let buttonStyle = {
                  background: 'rgba(0, 212, 255, 0.1)',
                  border: '2px solid rgba(0, 212, 255, 0.3)',
                  color: 'inherit',
                  padding: '1rem',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  cursor: answered ? 'default' : 'pointer',
                  textAlign: 'left',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                }

                if (answered) {
                  if (index === selectedAnswer) {
                    if (answer.correct) {
                      buttonStyle.background = 'rgba(34, 197, 94, 0.2)'
                      buttonStyle.borderColor = '#22c55e'
                      buttonStyle.color = '#22c55e'
                    } else {
                      buttonStyle.background = 'rgba(239, 68, 68, 0.2)'
                      buttonStyle.borderColor = '#ef4444'
                      buttonStyle.color = '#ef4444'
                    }
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => !answered && handleAnswer(index)}
                    style={buttonStyle}
                    onMouseEnter={(e) => {
                      if (!answered) {
                        e.target.style.background = 'rgba(0, 212, 255, 0.2)'
                        e.target.style.borderColor = '#00d4ff'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!answered && index !== selectedAnswer) {
                        e.target.style.background = 'rgba(0, 212, 255, 0.1)'
                        e.target.style.borderColor = 'rgba(0, 212, 255, 0.3)'
                      }
                    }}
                    disabled={answered}
                  >
                    {String.fromCharCode(65 + index)}. {answer.text}
                  </button>
                )
              })}
            </div>

            {/* Feedback */}
            {answered && (
              <div style={{
                background: isCorrect
                  ? 'rgba(34, 197, 94, 0.1)'
                  : 'rgba(239, 68, 68, 0.1)',
                border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`,
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <div style={{
                  color: isCorrect ? '#22c55e' : '#ef4444',
                  fontWeight: '600',
                  marginBottom: '0.5rem'
                }}>
                  {isCorrect ? '✓ Jawaban Benar!' : '✗ Jawaban Salah'}
                </div>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>
                  {question.explanation}
                </p>
              </div>
            )}

            {/* Next Button */}
            {answered && (
              <button
                onClick={handleNext}
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #0099cc)',
                  color: 'white',
                  border: 'none',
                  padding: '0.8rem 2rem',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'opacity 0.3s ease',
                  width: '100%'
                }}
                onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                {currentQuestion === questions.length - 1 ? 'Selesai' : 'Pertanyaan Berikutnya'}
              </button>
            )}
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
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                {score === questions.length * 20 ? '🏆' : '⭐'}
              </div>
              <h2 style={{ color: '#00d4ff', marginBottom: '1rem' }}>
                {score === questions.length * 20 ? 'Sempurna!' : 'Luar Biasa!'}
              </h2>
              <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                Skor Anda: <strong style={{ color: '#00d4ff' }}>{score}/{questions.length * 20}</strong>
              </p>
              <div style={{ marginBottom: '2rem', fontSize: '1rem' }}>
                {score === questions.length * 20
                  ? 'Anda ahli dalam STEM! Lanjutkan pembelajaran untuk tantangan yang lebih sulit.'
                  : score >= (questions.length * 20) * 0.7
                    ? 'Kinerja yang bagus! Terus tingkatkan pengetahuan STEM Anda.'
                    : 'Masih ada ruang untuk belajar. Coba lagi!'}
              </div>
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
                  Coba Lagi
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
      </div>
    </div>
  )
}
