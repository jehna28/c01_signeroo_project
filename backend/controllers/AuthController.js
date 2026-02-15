import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import supabase from "../supabase.js";
import fetch from "node-fetch";

const JWT_SECRET = process.env.JWT_SECRET;

class AuthController {

  // ================= REGISTER =================
  static async register(req, res) {
    try {
      const {
        username,
        password,
        email,
        firstname,
        lastname,
        region
      } = req.body;

      if (!username || !password || !email || !firstname || !lastname || !region) {
        return res.status(400).json({
          error: "All fields are required"
        });
      }

      // Check username exists
      const { data: existingUser } = await supabase
        .from("users")
        .select("id")
        .eq("username", username)
        .maybeSingle();

      if (existingUser) {
        return res.status(409).json({ error: "Username already exists" });
      }

      // Check email exists
      const { data: existingEmail } = await supabase
        .from("users")
        .select("id")
        .eq("email", email)
        .maybeSingle();

      if (existingEmail) {
        return res.status(409).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const { data: user, error } = await supabase
        .from("users")
        .insert({
          username,
          password: hashedPassword,
          email,
          firstname,
          lastname,
          region,
          auth_provider: "local"
        })
        .select("id, username, email, firstname, lastname, region")
        .single();

      if (error) throw error;

      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.status(201).json({ user, token });

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Registration failed" });
    }
  }

  // ================= LOCAL LOGIN =================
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
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          region: user.region
        },
        token,
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Login failed" });
    }
  }

  // ================= GOOGLE LOGIN =================
  static async googleLogin(req, res) {
    try {
      const { tokenId } = req.body;
      if (!tokenId) {
        return res.status(400).json({ error: "Token is required" });
      }

      // Verify token with Google
      const googleRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${tokenId}`
      );
      const googleUser = await googleRes.json();

      if (!googleUser.email) {
        return res.status(400).json({ error: "Invalid Google token" });
      }

      const email = googleUser.email;
      const firstname = googleUser.given_name || "";
      const lastname = googleUser.family_name || "";
      const username =
        googleUser.name?.replace(/\s+/g, "").toLowerCase() ||
        email.split("@")[0];

      // Check if user exists
      let { data: user } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .maybeSingle();

      // If not → create
      if (!user) {
        const { data: newUser, error } = await supabase
          .from("users")
          .insert({
            username,
            email,
            firstname,
            lastname,
            region: null,
            auth_provider: "google",
            password: null
          })
          .select()
          .single();

        if (error) throw error;
        user = newUser;
      }

      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.status(200).json({
        message: "Google login successful",
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          region: user.region
        },
        token
      });

    } catch (err) {
      console.error("Google login error:", err);
      res.status(500).json({ error: "Google login failed" });
    }
  }
}

export default AuthController;
