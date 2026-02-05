import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import supabase from "../supabase.js";
import fetch from "node-fetch"; // for fetching Google user info

const JWT_SECRET = process.env.JWT_SECRET;

class AuthController {
  static async register(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const { data: existingUser } = await supabase
        .from("users")
        .select("id")
        .eq("username", username)
        .maybeSingle();

      if (existingUser) {
        return res.status(409).json({ error: "Username already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const { data: user, error } = await supabase
        .from("users")
        .insert({
          username,
          password: hashedPassword,
          auth_provider: "local",
        })
        .select("id, username")
        .single();

      if (error) throw error;

      const token = jwt.sign(user, JWT_SECRET, { expiresIn: "24h" });

      res.status(201).json({ user, token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Registration failed" });
    }
  }

  static async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }

      const { data: user } = await supabase
        .from("users")
        .select("*")
        .eq("username", username)
        .single();

      if (!user || user.auth_provider !== "local") {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({
        user: { id: user.id, username: user.username },
        token,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Login failed" });
    }
  }

  static async googleLogin(req, res) {
    try {
      const { tokenId } = req.body; // Google ID token from frontend
      if (!tokenId) return res.status(400).json({ error: "Token is required" });

      // Verify token with Google
      const googleRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${tokenId}`
      );
      const googleUser = await googleRes.json();

      if (!googleUser.email) {
        return res.status(400).json({ error: "Invalid Google token" });
      }

      const email = googleUser.email;
      const username = googleUser.name || email.split("@")[0];

      // Check if user exists
      let { data: user, error } = await supabase
        .schema("coredevs")
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

      if (!user) {
        // Create user if doesn't exist
        const { data: newUser, error: insertError } = await supabase
          .schema("coredevs")
          .from("users")
          .insert([
            {
              username,
              email,
              auth_provider: "google",
              password: null
            }
          ])
          .select()
          .single();

        if (insertError) throw insertError;
        user = newUser;
      }

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.status(200).json({
        message: "Login with Google successful!",
        user: { id: user.id, username: user.username, email: user.email },
        token
      });

    } catch (err) {
      console.error("Google login error:", err);
      res.status(500).json({ error: "Google login failed" });
    }
  }
}

export default AuthController;
