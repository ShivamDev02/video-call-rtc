import React, { useState, useRef, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import io from "socket.io-client";

let socket; // Socket will be initialized in the VideoCall component with auth

// Navbar Component
const Navbar = () => (
  <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
    <Link to="/" className="text-xl font-bold">Video Call App</Link>
    <div className="space-x-4">
      <Link to="/login" className="hover:underline">Login</Link>
      <Link to="/signup" className="hover:underline">Signup</Link>
    </div>
  </nav>
);

// Home Page
const Home = () => (
  <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 p-4 relative overflow-hidden">
    {/* Background decorations */}
    <div className="absolute top-0 left-0 w-1/3 h-full bg-blue-300 opacity-50 transform -skew-x-12"></div>
    <div className="absolute top-1/4 right-0 w-1/4 h-3/4 bg-yellow-300 opacity-30 rounded-full"></div>
    <div className="absolute bottom-0 right-1/4 w-1/6 h-1/4 bg-green-300 opacity-40 rounded-t-full"></div>

    <Navbar />
    <div className="relative z-10 text-center mt-20">
      <h1 className="text-5xl font-bold mb-4">Welcome to Video Call App</h1>
      <p className="text-xl mb-6">Please login or signup to start your video calls.</p>
    </div>
  </div>
);

// Login Page
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/call");
      } else {
        alert("Login failed: " + (data.message || "Invalid credentials"));
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("An error occurred during login.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-blue-300 opacity-50 transform -skew-x-12"></div>
      <div className="absolute top-1/4 right-0 w-1/4 h-3/4 bg-yellow-300 opacity-30 rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-1/6 h-1/4 bg-green-300 opacity-40 rounded-t-full"></div>

      <Navbar />
      <div className="relative z-10 max-w-md mx-auto bg-white rounded-xl shadow-2xl p-6 mt-20">
        <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
        <p className="text-center mt-4">
          Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline">Signup</Link>
        </p>
      </div>
    </div>
  );
};

// Signup Page
const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/call");
      } else {
        alert("Signup failed: " + (data.message || "Error creating account"));
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("An error occurred during signup.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-blue-300 opacity-50 transform -skew-x-12"></div>
      <div className="absolute top-1/4 right-0 w-1/4 h-3/4 bg-yellow-300 opacity-30 rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-1/6 h-1/4 bg-green-300 opacity-40 rounded-t-full"></div>

      <Navbar />
      <div className="relative z-10 max-w-md mx-auto bg-white rounded-xl shadow-2xl p-6 mt-20">
        <h2 className="text-2xl font-semibold mb-4 text-center">Signup</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleSignup}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Signup
        </button>
        <p className="text-center mt-4">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

// VideoCall Component (renamed and modified original code with auth check)
const VideoCall = () => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isCallActive, setIsCallActive] = useState(true);
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [isMainVideoRemote, setIsMainVideoRemote] = useState(true);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const pcRef = useRef(null);

  // Auth check
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  // Initialize socket with JWT auth
  useEffect(() => {
    if (!socket && localStorage.getItem("token")) {
      socket = io("http://localhost:5000", {
        auth: {
          token: localStorage.getItem("token"),
        },
      });
    }
  }, []);

  // Setup WebRTC + Media
  useEffect(() => {
    if (isCallActive && !localStream && socket) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(async(stream) => {
          setLocalStream(stream);
          if (localVideoRef.current) localVideoRef.current.srcObject = stream;

          pcRef.current = new RTCPeerConnection();

          // add local tracks
          stream.getTracks().forEach((track) => {
            pcRef.current.addTrack(track, stream);
          });

          const remoteStreamInstance = new MediaStream();
          setRemoteStream(remoteStreamInstance);
          if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStreamInstance;

          pcRef.current.ontrack = (event) => {
            event.streams[0].getTracks().forEach((track) => {
              remoteStreamInstance.addTrack(track);
            });
          };


          
      
          pcRef.current.onicecandidate = (event) => {
            if (event.candidate) socket.emit("ice-candidate", event.candidate);
          };

          // create offer
          if (!pcRef.current.localDescription && pcRef.current.signalingState === "stable") {
  const offer = await pcRef.current.createOffer();
  await pcRef.current.setLocalDescription(offer);
  socket.emit("offer", offer);
}

    })
    .catch((err) => console.error("Media error:", err));
}
  }, [isCallActive, localStream]);

  // Handle signaling messages
  useEffect(() => {
    if (socket) {
      socket.on("offer", async (offer) => {
        if (!pcRef.current) {
          pcRef.current = new RTCPeerConnection();

          const remoteStreamInstance = new MediaStream();
          setRemoteStream(remoteStreamInstance);
          if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStreamInstance;

          pcRef.current.ontrack = (event) => {
            event.streams[0].getTracks().forEach((track) => {
              remoteStreamInstance.addTrack(track);
            });
          };

          pcRef.current.onicecandidate = (event) => {
            if (event.candidate) socket.emit("ice-candidate", event.candidate);
          };

          if (localStream) {
            localStream.getTracks().forEach((track) => {
              pcRef.current.addTrack(track, localStream);
            });
          }
        }

        await pcRef.current.setRemoteDescription(new RTCSessionDescription(offer));
        const answer = await pcRef.current.createAnswer();
        await pcRef.current.setLocalDescription(answer);
        socket.emit("answer", answer);
      });

      socket.on("answer", async (answer) => {
        await pcRef.current.setRemoteDescription(new RTCSessionDescription(answer));
      });

      socket.on("ice-candidate", async (candidate) => {
        try {
          await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (err) {
          console.error("Error adding ICE:", err);
        }
      });

      return () => {
        socket.off("offer");
        socket.off("answer");
        socket.off("ice-candidate");
      };
    }
  }, [localStream]);

  // Update video feeds when switching view
  useEffect(() => {
    if (localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = localStream;
    }
    if (remoteStream && remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [localStream, remoteStream, isMainVideoRemote]);

  // Controls
  const toggleMute = () => {
    if (localStream) localStream.getAudioTracks().forEach((t) => (t.enabled = !t.enabled));
    setIsMuted((m) => !m);
  };

  const toggleVideo = () => {
    if (localStream) localStream.getVideoTracks().forEach((t) => (t.enabled = !t.enabled));
    setIsVideoOff((v) => !v);
  };

  const endCall = () => {
    setIsCallActive(false);
    if (localStream) localStream.getTracks().forEach((t) => t.stop());
    pcRef.current?.close();
    setLocalStream(null);
    setRemoteStream(null);
    navigate("/"); // Redirect to home after ending call
  };

  const toggleMainVideo = () => setIsMainVideoRemote((r) => !r);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-blue-300 opacity-50 transform -skew-x-12"></div>
      <div className="absolute top-1/4 right-0 w-1/4 h-3/4 bg-yellow-300 opacity-30 rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-1/6 h-1/4 bg-green-300 opacity-40 rounded-t-full"></div>

      <Navbar /> {/* Added navbar to video call page for consistency */}

      {isCallActive ? (
        <div className="relative z-10 max-w-5xl mx-auto bg-white rounded-xl shadow-2xl p-6 border border-gray-200 mt-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Live Meeting</h2>
          </div>

          {/* Video Section */}
          <div className="relative bg-gray-200 rounded-lg overflow-hidden">
            {isMainVideoRemote ? (
              <>
                <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-96 object-cover" />
                <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded">Remote User</div>
              </>
            ) : (
              <>
                <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-96 object-cover" />
                <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded">You</div>
              </>
            )}

            {/* Mini Video (PiP) */}
            <div className="absolute bottom-4 right-4 w-32 h-24 bg-gray-300 rounded-lg overflow-hidden">
              {isMainVideoRemote ? (
                <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              ) : (
                <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
              )}
            </div>

            <button
              onClick={toggleMainVideo}
              className="absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Switch View
            </button>
          </div>

          {/* Controls */}
          <div className="flex justify-center space-x-4 mt-6">
            <button onClick={toggleMute} className={`p-3 rounded-full ${isMuted ? "bg-red-500" : "bg-gray-300"}`}>
              {isMuted ? "🔇" : "🎤"}
            </button>
            <button onClick={toggleVideo} className={`p-3 rounded-full ${isVideoOff ? "bg-red-500" : "bg-gray-300"}`}>
              {isVideoOff ? "🚫" : "📷"}
            </button>
            <button onClick={endCall} className="p-3 bg-red-500 rounded-full hover:bg-red-600">
              📞
            </button>
          </div>
        </div>
      ) : (
        <div className="relative z-10 text-center mt-20">
          <h1 className="text-5xl font-bold">Video Call Ended</h1>
          <Link to="/" className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-block">
            Back to Home
          </Link>
        </div>
      )}
    </div>
  );
};

// Main App with Routing
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/call" element={<VideoCall />} />
      </Routes>
    </Router>
  );
}

export default App;