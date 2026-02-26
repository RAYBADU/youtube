import React from "react";
import Nav from "./components/Nav";
import Sidebar from "./Sidebar";
import Page from "./Page";
import YoutubeLogo from "./assets/yt-logo.jpg";

const App = () => {
  return (
    <div className="min-h-screen bg-black/900">
      <Nav />
      <Sidebar />
      <Page />
    </div>
  );
};

export default App;
