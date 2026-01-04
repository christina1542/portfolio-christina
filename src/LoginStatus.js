import React, { useState } from "react";

const LoginStatus = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div>
      <h2>Login Status</h2>

      {/* Short-circuiting */}
      {isLoggedIn && <p>You are logged in</p>}
    </div>
  );
};

export default LoginStatus;
