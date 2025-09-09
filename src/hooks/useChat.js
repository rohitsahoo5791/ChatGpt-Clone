import { useState, useCallback } from 'react';
import { getChatResponse } from '../utils/openai';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (userInput) => {
    if (!userInput.trim()) return;

    const userMessage = { 
      role: 'user', 
      content: userInput.trim(),
      timestamp: new Date()
    };
    
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setLoading(true);
    setError(null);

    try {
      const reply = await getChatResponse(newMessages);
      const assistantMessage = {
        role: 'assistant',
        content: reply,
        timestamp: new Date()
      };
      setMessages([...newMessages, assistantMessage]);
    } catch (err) {
      setError(err.message);
      console.error('Chat error:', err);
    } finally {
      setLoading(false);
    }
  }, [messages]);

  const regenerateResponse = useCallback(async () => {
    if (messages.length === 0 || loading) return;
    
    // Remove the last assistant message and regenerate
    const messagesWithoutLastResponse = messages.filter((msg, index) => {
      return !(index === messages.length - 1 && msg.role === 'assistant');
    });
    
    setMessages(messagesWithoutLastResponse);
    setLoading(true);
    setError(null);

    try {
      const reply = await getChatResponse(messagesWithoutLastResponse);
      const assistantMessage = {
        role: 'assistant',
        content: reply,
        timestamp: new Date()
      };
      setMessages([...messagesWithoutLastResponse, assistantMessage]);
    } catch (err) {
      setError(err.message);
      console.error('Chat error:', err);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { 
    messages, 
    sendMessage, 
    loading, 
    error, 
    clearChat,
    regenerateResponse 
  };
}
