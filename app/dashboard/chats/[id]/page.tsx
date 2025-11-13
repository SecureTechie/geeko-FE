'use client'

import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useAuth } from '@clerk/nextjs'
import Markdown from 'react-markdown'
import { IKImage } from 'imagekitio-react'
import NewPrompt from '../../../components/newPrompt/NewPrompt'
import { ChatData } from '../../../types'
import './chatPage.css'

export default function ChatPage() {
  const params = useParams()
  const chatId = params.id as string
  const { getToken } = useAuth()

  const { isPending, error, data } = useQuery<ChatData>({
    queryKey: ['chat', chatId],
    queryFn: async () => {
      const token = await getToken();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      return fetch(`${apiUrl}/api/chats/${chatId}`, {
        credentials: 'include',
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      }).then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      });
    },
  })

  return (
    <div className="chatPage">
      <div className="wrapper">
        <div className="chat">
          {isPending
            ? <div className="loading">Loading conversation...</div>
            : error
            ? <div className="message" style={{ background: 'rgba(229, 85, 113, 0.2)', border: '1px solid rgba(229, 85, 113, 0.3)' }}>
                ⚠️ Something went wrong! Please try again.
              </div>
            : data?.history?.map((message, i) => (
                <>
                  {message.img && (
                    <IKImage
                      urlEndpoint={process.env.NEXT_PUBLIC_IMAGE_KIT_ENDPOINT}
                      path={message.img}
                      height="300"
                      width="400"
                      transformation={[{ height: "300", width: "400" }]}
                      loading="lazy"
                      lqip={{ active: true, quality: 20 }}
                      key={i}
                    />
                  )}
                  <div
                    className={
                      message.role === 'user' ? 'message user' : 'message'
                    }
                    key={i}
                  >
                    <Markdown>{message.parts[0].text}</Markdown>
                  </div>
                </>
              ))}

          {data && <NewPrompt data={data} />}
        </div>
      </div>
    </div>
  )
}