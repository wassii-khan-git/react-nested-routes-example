import React from "react";

const Login = () => {
  return (
    <div className="">
      <form action="" method="post">
        {/* Email */}
        <div>
          <label htmlFor="Email">Email:</label>
          <input type="text" id="email" name="email" required />
        </div>
        {/* Password */}
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required />
        </div>
        {/* Submit */}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
