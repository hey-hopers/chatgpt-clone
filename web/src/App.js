import './App.css';
import './styles/reset.css';
import { useEffect, useRef, useState } from 'react';

import { makeRequest } from './api/api'
import SideMenu from './components/SideMenu/Sidemenu'
import ChatMessage from './components/ChatMessage/ChatMessage'

const initialChatLog = [{
  user: "gpt",
  message: "Como posso te ajudar hoje?"
}];

function App() {

  const [input, setInput] = useState("")
  const [chatLog, setChatLog] = useState(initialChatLog)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const chatLogRef = useRef(null)

  useEffect(() => {
    chatLogRef.current?.scrollTo({
      top: chatLogRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [chatLog, isLoading]);

  function handleNewChat() {
    setChatLog(initialChatLog);
    setInput("");
    setError("");
  }


  async function handleSubmit(e) {
    e.preventDefault();

    const prompt = input.trim();

    if (!prompt || isLoading) {
      return;
    }

    setError("");
    setInput("");
    setIsLoading(true);
    setChatLog((currentChatLog) => [...currentChatLog, {
      user: 'me',
      message: prompt
    }])

    try {
      const response = await makeRequest({ prompt })

      setChatLog((currentChatLog) => [...currentChatLog, {
        user: 'gpt',
        message: response.data
      }])
    } catch (requestError) {
      const fallbackMessage = 'Nao consegui responder agora. Confira o servidor e tente novamente.';
      const serverMessage = requestError.response?.data?.error?.message || requestError.response?.data?.error;
      setError(typeof serverMessage === 'string' ? serverMessage : fallbackMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className='App'>

      <SideMenu onNewChat={handleNewChat}></SideMenu>

      <section className='chatbox'>

          <div className='chat-log' ref={chatLogRef}>
            {chatLog.map((message, index)=>(
              <ChatMessage key={index} message={message} />
            ))}
            {isLoading && (
              <ChatMessage message={{ user: 'gpt', message: 'Pensando...' }} isLoading />
            )}
          </div>

          <div className='chat-input-holder'>
            {error && <p className='chat-error'>{error}</p>}
            <form onSubmit={handleSubmit}>
              <input
                className='chat-input-textarea'
                placeholder='Digite sua mensagem...'
                value={input}
                disabled={isLoading}
                onChange={e => setInput(e.target.value)}
              />
              <button className='send-button' type='submit' disabled={!input.trim() || isLoading}>
                Enviar
              </button>
            </form>
          </div>
      </section>

    </div>
  );
}

export default App;
