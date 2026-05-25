import { useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

import "./styles/app.css";

function App() {

  const [allChats, setAllChats] = useState([[]]);

  const [currentChat, setCurrentChat] =
    useState(0);

  return (

    <div className="app-layout">

      <Sidebar
        allChats={allChats}
        currentChat={currentChat}
        setCurrentChat={setCurrentChat}
        setAllChats={setAllChats}
      />

      <ChatWindow
        allChats={allChats}
        setAllChats={setAllChats}
        currentChat={currentChat}
      />

    </div>
  );
}

export default App;