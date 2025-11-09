import "./App.css";
import ToDoContainer from "./components/toDOContainer/ToDoContainer.jsx";

function App() {
  return (
    <>
      {/* Background Video */}
      <video autoPlay muted loop className="video-background">
        <source src="/Todo list video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* To-Do Container */}
      <div className="container">
        <ToDoContainer />
      </div>
    </>
  );
}

export default App;

