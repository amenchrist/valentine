'use client'

import { useState, useEffect, useRef } from 'react'
import { Button, Box, Typography } from '@mui/material'

export default function Home() {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const [accepted, setAccepted] = useState(false)
  const [confetti, setConfetti] = useState([]);

  const audioRef = useRef(null)

  const images = [
    '1.jpeg',
    '2.jpeg',
    '3.jpeg',
    '4.jpeg',
    '6.jpeg',
    '5.jpeg',
  ]

  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    if (!accepted) return

    const interval = setInterval(() => {
      setSlideIndex((i) => (i + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [accepted])

  function flee() {
    const maxX = window.innerWidth / 2 - 120
    const maxY = window.innerHeight / 2 - 120

    const x = Math.random() * maxX * (Math.random() > 0.5 ? 1 : -1)
    const y = Math.random() * maxY * (Math.random() > 0.5 ? 1 : -1)

    setNoPos({ x, y })
  }

  useEffect(() => {
    if (!accepted) return
    if (confetti.length > 0) return

    const pieces = Array.from({ length: 160 }).map(() => ({
      left: Math.random() * 100,
      drift: (Math.random() - 0.5) * 200,
      delay: Math.random() * 1,
      duration: 6 + Math.random() * 4,
    }))

    setConfetti(pieces)
  }, [accepted, confetti])

  function fadeInAudio(audio, target = 0.6, duration = 2000) {
    if (!audio) return

    audio.volume = 0
    audio.play()

    const steps = 30
    const stepTime = duration / steps
    const volumeStep = target / steps

    let currentStep = 0

    const interval = setInterval(() => {
      currentStep++
      audio.volume = Math.min(volumeStep * currentStep, target)

      if (currentStep >= steps) {
        clearInterval(interval)
      }
    }, stepTime)
  }

  return (
    <Box className="container">
      {accepted && (
        <>
          <div className="confetti">
            {confetti.map((c, i) => (
              <span
                key={i}
                style={{
                  left: `${c.left}vw`,
                  '--drift': `${c.drift}px`,
                  '--delay': `${c.delay}s`,
                  '--duration': `${c.duration}s`,
                }}
              />
            ))}
          </div>

          <Box className="love-popup">
            <div className="slideshow">
              {images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className={i === slideIndex ? 'active' : ''}
                  alt="love"
                  height={'500px'}
                />
              ))}
            </div>
            <Typography>
              With you, everything feels warmer, softer, brighter, happier,
              and so so much more... yes I'll be your valentine and thank you for being mine 💖
            </Typography>
            <audio ref={audioRef} src="Infinity-chorus.mp3" loop />
          </Box>
        </>
        
        
      )}

      {!accepted && (
        <div className="heart">

          
          <div className="content">
            <Typography className="name" sx={{fontSize:'100px', fontFamily: 'var(--font-primary)', }} mb={1}>
              LISA
            </Typography>
            <Typography variant="h6" mb={2}>
              Will you be my valentine?
            </Typography>

            <Box className="buttons">
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  setAccepted(true)

                  setTimeout(() => {
                    fadeInAudio(audioRef.current)
                  }, 300)
                }}
              >
                Yes 🥰
              </Button>

              <Button
                variant="contained"
                color="secondary"
                className="no"
                onMouseEnter={flee}
                style={{
                  transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                }}
              >
                No 😒
              </Button>
            </Box>
          </div>
        </div>
      )}
    </Box>
  )
}
