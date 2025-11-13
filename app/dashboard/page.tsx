"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { TypeAnimation } from "react-type-animation";
import { useAuth } from "@clerk/nextjs";
import "./dashboardPage.css";

export default function DashboardPage() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { getToken } = useAuth();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const mutation = useMutation({
    mutationFn: async (text: string) => {
      const token = await getToken();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      return fetch(`${apiUrl}/api/chats`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ text }),
      }).then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      });
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["userChats"] });
      router.push(`/dashboard/chats/${response.chatId}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = formData.get("text") as string;
    if (!text) return;
    mutation.mutate(text);
  };

  const handleOptionClick = (optionText: string) => {
    mutation.mutate(optionText as any);
  };

  return (
    <div className="dashboardPage">
      {/* Animated Background */}
      <img src="/orbital.png" alt="" className="orbital" />
      <div 
        className="meshGradient"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(33, 123, 254, 0.15), transparent 50%)`
        }}
      />
      
      {/* Hero Section */}
      <div className="heroSection">
        <div className="heroContent">
          <div className="logoAnimated">
            <img src="/logo.png" alt="Geeko AI" />
            <h1>GEEKO AI</h1>
          </div>
          <div className="welcomeText">
            <TypeAnimation
              sequence={[
                "Welcome back! Ready to create something amazing?",
                3000,
                "What can I help you build today?",
                3000,
                "Let's supercharge your productivity!",
                3000,
              ]}
              wrapper="h2"
              repeat={Infinity}
              cursor={true}
            />
          </div>
        </div>
      </div>

      {/* Bento Grid Features */}
      <div className="bentoGrid">
        <div 
          className="bentoCard large"
          onClick={() => handleOptionClick("Start a new conversation")}
        >
          <div className="cardGlow"></div>
          <div className="cardContent">
            <div className="iconWrapper">
              <img src="/chat.png" alt="Chat" />
            </div>
            <h3>Start New Chat</h3>
            <p>Begin a conversation and explore endless possibilities</p>
          </div>
        </div>

        <div 
          className="bentoCard medium"
          onClick={() => handleOptionClick("Analyze this image for me")}
        >
          <div className="cardGlow"></div>
          <div className="cardContent">
            <div className="iconWrapper">
              <img src="/image.png" alt="Image Analysis" />
            </div>
            <h3>Image Analysis</h3>
            <p>Upload and analyze images with AI</p>
          </div>
        </div>

        <div 
          className="bentoCard medium"
          onClick={() => handleOptionClick("Help me debug my code")}
        >
          <div className="cardGlow"></div>
          <div className="cardContent">
            <div className="iconWrapper">
              <img src="/code.png" alt="Code Help" />
            </div>
            <h3>Code Assistant</h3>
            <p>Get help with debugging and coding</p>
          </div>
        </div>

        <div className="bentoCard wide statsCard">
          <div className="cardGlow"></div>
          <div className="cardContent">
            <div className="statsGrid">
              <div className="statItem">
                <div className="statValue">∞</div>
                <div className="statLabel">Possibilities</div>
              </div>
              <div className="statItem">
                <div className="statValue">24/7</div>
                <div className="statLabel">Available</div>
              </div>
              <div className="statItem">
                <div className="statValue">AI</div>
                <div className="statLabel">Powered</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Search Form */}
      <div className="formContainer">
        <form onSubmit={handleSubmit}>
          <div className="inputWrapper">
            <input 
              type="text" 
              name="text" 
              placeholder="Ask me anything... ✨" 
              disabled={mutation.isPending}
            />
            <button type="submit" disabled={mutation.isPending}>
              <img src="/arrow.png" alt="Send" />
            </button>
          </div>
        </form>
      </div>

      {/* Floating Particles */}
      <div className="particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
    </div>
  );
}