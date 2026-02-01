import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import supabase from "../supabase.js";

const JWT_SECRET = process.env.JWT_SECRET;

class AuthController {

  // Create user
  static async register(req, res) {
    try {
      const { username, password } = req.body;

      // Validate input
      if (!username || !password) {
        return res.status(400).json({ 
          error: "Username and password are required" 
        });
      }

      // Check if user already exists
      const { data: existingUser } = await supabase
        .schema('coredevs')
        .from('users')
        .select('*')
        .eq('username', username)
        .single();

      if (existingUser) {
        return res.status(409).json({ 
          error: "Username already exists!" 
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create new user
      const { data: user, error } = await supabase
        .schema('coredevs')
        .from('users')
        .insert([
          { username, password: hashedPassword }
        ])
        .select()
        .single();

      if (error) throw error;

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.status(201).json({
        message: "User created successfully!",
        user: { id: user.id, username: user.username },
        token
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ 
        error: "Internal server error" 
      });
    }
  }

  static async login(req, res) {
    try {
      const { username, password } = req.body;

      // Validate input
      if (!username || !password) {
        return res.status(400).json({ 
          error: "Username and password are required" 
        });
      }

      // Find user
      const { data: user, error } = await supabase
        .schema('coredevs')
        .from('users')
        .select('*')
        .eq('username', username)
        .single();

      if (error || !user) {
        return res.status(401).json({ 
          error: "Invalid username or password" 
        });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ 
          error: "Invalid username or password" 
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.status(200).json({
        message: "Login successful!",
        user: { id: user.id, username: user.username },
        token
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ 
        error: "Internal server error" 
      });
    }
  }
}

export default AuthController;
