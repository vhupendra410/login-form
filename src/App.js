import React, { useState } from "react";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div>
      {isAuthenticated ? (
        <h1>User Profile</h1>
      ) : (
        <button onClick={() => setIsAuthenticated(true)}>Log In</button>
      )}
    </div>
  );
}

export default App;
