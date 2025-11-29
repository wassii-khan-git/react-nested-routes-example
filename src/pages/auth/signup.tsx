import React from "react";

const Signup = () => {
  return (
    <div className="">
      <form action="" method="post">
        {/* Username */}
        <div>
          <label htmlFor="Username">Username:</label>
          <input type="text" id="Username" name="Username" required />
        </div>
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
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
