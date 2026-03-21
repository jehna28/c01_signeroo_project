import supabase from "../supabase.js";
import bcrypt from "bcrypt";

class ProfileController {
    static async getProfileData(req, res) {
        try {
            const userId = req.user.id;
            const { data, error } = await supabase
                .schema('coredevs')
                .from('users')
                .select('username, firstname, lastname, region, email, profile_pic')
                .eq('id', userId)
                .single();

            if (error) throw error;
            res.json(data);
        } catch (err) {
            console.error("Fetch Profile info error:", err);
            res.status(500).json({ error: "Failed to fetch profile" })
        }
    }
    static async updateProfileInfo(req, res) {
        try {
            const userId = req.user.id; // from JWT middleware
            let updateDataObj = {...req.body}
            if (updateDataObj.password) {
                const hashedPassword = await bcrypt.hash(updateDataObj.password, 10);
                updateDataObj.password = hashedPassword;
            }
            const { data, error } = await supabase
                .schema('coredevs')
                .from('users')
                .update(updateDataObj)
                .eq('id', userId)
                .select('*');

            if (error) throw error;
            res.status(201).json(data);
        } catch (err) {
            console.error("Error while saving updated profile info:", err);
            res.status(500).json({ error: "Failed to save updated profile info" });
        }
    }
}
export default ProfileController;