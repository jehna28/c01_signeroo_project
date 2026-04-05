import { describe, test, expect, vi, beforeEach } from "vitest";
import ContactController from "./ContactController.js";
import nodemailer from "nodemailer";

vi.mock("nodemailer", () => ({
  default: {
    createTransport: vi.fn(),
  },
}));

const createMockRes = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

describe("ContactController", () => {
  let mockReq;
  let mockRes;
  let mockSendMail;

  beforeEach(() => {
    vi.clearAllMocks();
    mockRes = createMockRes();
    mockSendMail = vi.fn();
    nodemailer.createTransport.mockReturnValue({
      sendMail: mockSendMail,
    });
  });

  describe("sendEmail", () => {
    test("returns 200 upon successfully sending an email", async () => {
      mockReq = {
        body: {
          name: "successful test",
          email: "successful.test@gmail.com",
          message: "this email should be successful",
        },
      };
      mockSendMail.mockResolvedValue({});
      await ContactController.sendEmail(mockReq, mockRes);
      expect(mockSendMail).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: "Email sent successfully",
      });
    });

    test("returns 400 if a name is not provided", async () => {
      mockReq = {
        body: {
          email: "no.name@gmail.com",
          message: "this email should not send",
        },
      };
      await ContactController.sendEmail(mockReq, mockRes);
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: "Missing fields",
      });
      expect(mockSendMail).not.toHaveBeenCalled();
    });

    test("returns 400 if an email is not provided", async () => {
      mockReq = {
        body: {
          name: "no email",
          message: "this email should not send",
        },
      };
      await ContactController.sendEmail(mockReq, mockRes);
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: "Missing fields",
      });
      expect(mockSendMail).not.toHaveBeenCalled();
    });

    test("returns 400 if a message is not provided", async () => {
      mockReq = {
        body: {
          name: "no message",
          email: "no.message@gmail.com",
        },
      };
      await ContactController.sendEmail(mockReq, mockRes);
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: "Missing fields",
      });
      expect(mockSendMail).not.toHaveBeenCalled();
    });

    test("returns 500 if sendMail throws an error", async () => {
      mockReq = {
        body: {
          name: "sendMail error",
          email: "sendMail.error@gmail.com",
          message: "this email should not be sent",
        },
      };
      mockSendMail.mockRejectedValue(new Error("ESOCKET error"));
      await ContactController.sendEmail(mockReq, mockRes);
      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: "Failed to send email",
      });
    });
  });
});
