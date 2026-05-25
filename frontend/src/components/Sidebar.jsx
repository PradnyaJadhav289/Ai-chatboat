import { FaPlus } from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar({

  allChats,
  currentChat,
  setCurrentChat,
  setAllChats

}) {

  const createNewChat = () => {

    setAllChats([
      ...allChats,
      []
    ]);

    setCurrentChat(allChats.length);
  };

  return (

    <div className="sidebar">

      <div className="logo">
        🤖 AI Chatbot
      </div>

      <button
        className="new-chat-btn"
        onClick={createNewChat}
      >

        <FaPlus />
        New Chat

      </button>

      <div className="history-list">

        {
          allChats.map((chat, index) => (

            <div
              key={index}

              className={
                currentChat === index
                  ? "history-item active"
                  : "history-item"
              }

              onClick={() =>
                setCurrentChat(index)
              }
            >

              Chat {index + 1}

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Sidebar;