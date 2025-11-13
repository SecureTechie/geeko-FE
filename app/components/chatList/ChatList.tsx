"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/nextjs";
import { UserChatsResponse } from "../../types";
import "./chatList.css";

const ChatList = () => {
  const { getToken } = useAuth();
  const { isPending, error, data } = useQuery<UserChatsResponse>({
    queryKey: ["userChats"],
    queryFn: async () => {
      const token = await getToken();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      return fetch(`${apiUrl}/api/userchats`, {
        credentials: "include",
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
  });

  error ?? console.log(error);
  data ?? console.log(data);
  return (
    <div className="chatList">
      <span className="title">DASHBOARD</span>
      <Link href="/dashboard">Create a new Chat</Link>
      <Link href="/">Explore GEEKO AI</Link>
      <Link href="/">Contact</Link>
      <hr />
      <span className="title">RECENT CHATS</span>
      <div className="list">
        {isPending
          ? <div className="loading">Loading chats...</div>
          : error
          ? <div className="error">⚠️ Failed to load chats</div>
          : data?.chats?.length === 0
          ? <div className="loading">No chats yet. Start a new one!</div>
          : data?.chats?.map((chat) => (
              <Link href={`/dashboard/chats/${chat._id}`} key={chat._id}>
                {chat.title}
              </Link>
            ))}
      </div>
      <hr />
      <div className="upgrade">
        <img src="/logo.png" alt="" />
        <div className="texts">
          <span>Upgrade to GEEKO AI Pro</span>
          <span>Get unlimited access to all features</span>
        </div>
      </div>
    </div>
  );
};

export default ChatList;
