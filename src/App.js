import "./App.css";
import io from "socket.io-client";
import { useState } from "react";
import Chat from "./Chat";

 const socket = io.connect("https://react-chat-app-backend-alae.onrender.com");
// const socket = io.connect("http://localhost:3001");


function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [mode, setMode] = useState(null); // 'join' or 'create'
  const [createdRoomId, setCreatedRoomId] = useState("");

  const joinRoom = () => {
    if (username !== "" && room !== "") {
      socket.emit("join_room", room);
      setShowChat(true);
      // localStorage.setItem("chat_username", username);
      // localStorage.setItem("chat_room", room);
    }
  };

  const createRoom = () => {
    if (username !== "" && room !== "") {
      // In a real app, you might check if room exists on backend
      setCreatedRoomId(room);
      socket.emit("join_room", room);
      setShowChat(true);
      // localStorage.setItem("chat_username", username);
      // localStorage.setItem("chat_room", room);
    }
  };

  // Restore user/room if available and emit join_room
  // useState(() => {
  //   const savedUser = localStorage.getItem("chat_username");
  //   const savedRoom = localStorage.getItem("chat_room");
  //   if (savedUser && savedRoom) {
  //     setUsername(savedUser);
  //     setRoom(savedRoom);
  //     setShowChat(true);
  //     socket.emit("join_room", savedRoom);
  //   }
  // }, []);

  const leaveRoom = () => {
    socket.emit("leave_room", room);
    setShowChat(false);
    setUsername("");
    setRoom("");
    setMode(null);
    setCreatedRoomId("");
    localStorage.removeItem("chat_username");
    localStorage.removeItem("chat_room");
  };

  return (
    <div className="App">
      {!showChat ? (
        <div className="joinChatContainer">
          {!mode && (
            <>
              <button style={{marginBottom: '10px'}} onClick={() => setMode('join')}>Join Room</button>
              <button onClick={() => setMode('create')}>Create Room</button>
            </>
          )}
          {mode === 'join' && (
            <>
              <h3>Join A Chat</h3>
              <input
                type="text"
                placeholder="Your Name..."
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                }}
              />
              <input
                type="text"
                placeholder="Room ID..."
                value={room}
                onChange={(event) => {
                  setRoom(event.target.value);
                }}
              />
              <button onClick={joinRoom}>Join Room</button>
              <button style={{marginTop: '10px'}} onClick={() => { setMode(null); setRoom(""); }}>Back</button>
            </>
          )}
          {mode === 'create' && (
            <>
              <h3>Create A Room</h3>
              <input
                type="text"
                placeholder="Your Name..."
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                }}
              />
              <input
                type="text"
                placeholder="Room ID..."
                value={room}
                onChange={(event) => {
                  setRoom(event.target.value);
                }}
              />
              <button onClick={createRoom}>Create & Join</button>
              {createdRoomId && (
                <div style={{marginTop: '10px'}}>
                  <span>Share this Room ID: <b>{createdRoomId}</b></span>
                </div>
              )}
              <button style={{marginTop: '10px'}} onClick={() => { setMode(null); setRoom(""); setCreatedRoomId(""); }}>Back</button>
            </>
          )}
        </div>
      ) : (
        <Chat socket={socket} username={username} room={room} onLeave={leaveRoom} />
      )}
    </div>
  );
}

export default App;
