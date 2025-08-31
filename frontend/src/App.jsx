import React, { useState, useRef, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000"); // signaling server

function App() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isCallActive, setIsCallActive] = useState(true);
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [isMainVideoRemote, setIsMainVideoRemote] = useState(true);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const pcRef = useRef(null);

  // Setup WebRTC + Media
  useEffect(() => {
    if (isCallActive && !localStream) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          setLocalStream(stream);
          if (localVideoRef.current) localVideoRef.current.srcObject = stream;

          pcRef.current = new RTCPeerConnection();

          // add local tracks
          stream.getTracks().forEach((track) => {
            pcRef.current.addTrack(track, stream);
          });

          const remoteStream = new MediaStream();
          setRemoteStream(remoteStream);
          if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;

          pcRef.current.ontrack = (event) => {
            event.streams[0].getTracks().forEach((track) => {
              remoteStream.addTrack(track);
            });
          };

          pcRef.current.onicecandidate = (event) => {
            if (event.candidate) socket.emit("ice-candidate", event.candidate);
          };

          // create offer
          pcRef.current.createOffer().then((offer) => {
            pcRef.current.setLocalDescription(offer);
            socket.emit("offer", offer);
          });
        })
        .catch((err) => console.error("Media error:", err));
    }
  }, [isCallActive]);

  // Handle signaling messages
  useEffect(() => {
    socket.on("offer", async (offer) => {
      if (!pcRef.current) {
        pcRef.current = new RTCPeerConnection();

        const remoteStream = new MediaStream();
        setRemoteStream(remoteStream);
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;

        pcRef.current.ontrack = (event) => {
          event.streams[0].getTracks().forEach((track) => {
            remoteStream.addTrack(track);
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
  }, [localStream]);

  // video feeds when switching view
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
  };

  const toggleMainVideo = () => setIsMainVideoRemote((r) => !r);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-blue-300 opacity-50 transform -skew-x-12"></div>
      <div className="absolute top-1/4 right-0 w-1/4 h-3/4 bg-yellow-300 opacity-30 rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-1/6 h-1/4 bg-green-300 opacity-40 rounded-t-full"></div>

      {isCallActive ? (
        <div className="relative z-10 max-w-5xl mx-auto bg-white rounded-xl shadow-2xl p-6 border border-gray-200">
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
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold">Video Call App</h1>
          <button
            onClick={() => setIsCallActive(true)}
            className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Start Video Call
          </button>
        </div>
      )}
    </div>
  );
}

export default App;