'use client'

import Link from 'next/link'
import { TypeAnimation } from 'react-type-animation'
import { useState } from 'react'
import { SignedIn, UserButton } from '@clerk/nextjs'
import './homepage.css'
import './rootLayout.css'

type TypingStatus = 'human1' | 'human2' | 'bot'

export default function Homepage() {
  const [typingStatus, setTypingStatus] = useState<TypingStatus>('human1')

  return (
    <div className="rootLayout">
      <header>
        <Link href="/" className="logo">
          <img src="/logo.png" alt="" />
          <span>GEEKO AI</span>
        </Link>
        <div className="user">
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>
      <main>
        <div className="homepage">
          <img src="/orbital.png" alt="" className="orbital" />
          <div className="left">
            <h1>GEEKO AI</h1>
            <h2>Your AI-Powered Technical Support Assistant</h2>
            <h3>
              Get instant technical support powered by AI. Solve hardware issues, 
              software problems, network connectivity, and mobile device troubles with 
              expert guidance available 24/7.
            </h3>
            <Link href="/dashboard">Get Started</Link>
          </div>
          <div className="right">
            <div className="imgContainer">
              <div className="bgContainer">
                <div className="bg"></div>
              </div>
              <img src="/bot.png" alt="" className="bot" />
              <div className="chat">
                <img
                  src={
                    typingStatus === 'human1'
                      ? '/human1.jpeg'
                      : typingStatus === 'human2'
                      ? '/human2.jpeg'
                      : 'bot.png'
                  }
                  alt=""
                />
                <TypeAnimation
                  sequence={[
                    'Human: My laptop won\'t turn on',
                    2000,
                    () => {
                      setTypingStatus('bot')
                    },
                    'GEEKO: Check your power cable and try a different outlet. Let it charge for 30 minutes before trying again.',
                    2000,
                    () => {
                      setTypingStatus('human2')
                    },
                    'Human: My phone is running very slow',
                    2000,
                    () => {
                      setTypingStatus('bot')
                    },
                    'GEEKO: Try restarting your phone and clearing some storage space. Close background apps to free up memory.',
                    2000,
                    () => {
                      setTypingStatus('human1')
                    },
                  ]}
                  wrapper="span"
                  repeat={Infinity}
                  cursor={true}
                  omitDeletionAnimation={true}
                />
              </div>
            </div>
          </div>
          <div className="terms">
            <img src="/logo.png" alt="" />
            <div className="links">
              <Link href="/">Terms of Service</Link>
              <span>|</span>
              <Link href="/">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}