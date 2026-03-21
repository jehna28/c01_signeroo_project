import {describe, test , expect, beforeEach, vi } from "vitest";
import ProfileController from "./ProfileController";
import supabase from '../supabase.js';
import bcrypt from "bcrypt";

const createMockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

vi.mock("bcrypt");
vi.mock('../supabase.js', () => ({
    default: {
        schema: vi.fn().mockReturnThis(),
        from: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        update: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn(),
    }
}));

describe("ProfileController", () => {
    let res, req, mockSupabase;

    beforeEach(() => {
        vi.clearAllMocks();
        req = {
            user: { id: 24 }
        };
        res = createMockRes();
        mockSupabase = supabase; 
    });

    describe("getProfileData", () => {
        test("returns 200 on fetching profile data", async () => {
            const mockData = {
                username: "anne",
                firstname: "Anne",
                lastname: "j",
                region: "CapeTown",
                email: "temp_24@example.com",
                profile_pic: "femaleProfile"
            }
            mockSupabase.single.mockResolvedValue({
                data: mockData,
                error: null
            });
            await ProfileController.getProfileData(req, res);
            expect(mockSupabase.select).toHaveBeenCalledWith('username, firstname, lastname, region, email, profile_pic');
            expect(mockSupabase.eq).toHaveBeenCalledWith('id', 24);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockData);
        });

        test("returns 500 on failure to fetch profile data", async () => {
            mockSupabase.single.mockResolvedValue({
                data: null,
                error: new Error("failure to fetch profile details from DB")
            });
            await ProfileController.getProfileData(req, res);
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Failed to fetch profile" });
        });
    });

    describe("updateProfileInfo", () => {
        test("returns 201 on updating profile_pic", async () => {
            req.body = { profile_pic : "defaultProfile" };
            const updatedData = [{ id: 24, profile_pic: "defaultProfile" }];
            mockSupabase.select.mockResolvedValue({
                data: updatedData,
                error: null
            });
            await ProfileController.updateProfileInfo(req, res);
            expect(mockSupabase.update).toHaveBeenCalledWith(req.body);
            expect(mockSupabase.eq).toHaveBeenCalledWith('id', req.user.id);
            expect(mockSupabase.select).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(updatedData);
        });

        test("returns 201 on updating other profile details", async () => {
            req.body = { firstname : "Ann", lastname: "Claire", region: "SA Region"};
            const updatedData = [{ id: 24, ...req.body }];
            mockSupabase.select.mockResolvedValue({
                data: updatedData,
                error: null
            });
            await ProfileController.updateProfileInfo(req, res);
            expect(mockSupabase.update).toHaveBeenCalledWith(req.body);
            expect(mockSupabase.eq).toHaveBeenCalledWith('id', req.user.id);
            expect(mockSupabase.select).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(updatedData);
        });

        test("returns 201 on handling the case with empty request body", async () => {
            req.body = {};
            const updatedData = [{ id: 24 }];
            mockSupabase.select.mockResolvedValue({
                data: updatedData,
                error: null
            });
            await ProfileController.updateProfileInfo(req, res);
            expect(mockSupabase.update).toHaveBeenCalledWith({});
            expect(mockSupabase.eq).toHaveBeenCalledWith('id', req.user.id);
            expect(mockSupabase.select).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(updatedData);
        });

        test("returns 500 on failure to update profile data", async () => {
            req.body = { 
                firstname: "anne", 
                lastname: "j", 
                region: "CapeTown", 
                profile_pic : "defaultProfile" 
            };
            mockSupabase.select.mockResolvedValue({
                data: null,
                error: new Error("failure to fetch profile details from DB")
            });
            await ProfileController.updateProfileInfo(req, res);
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Failed to save updated profile info" })
        });
    });
});