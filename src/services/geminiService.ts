import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const analyzeAttendance = async (attendanceData: any) => {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Quyidagi davomat ma'lumotlarini tahlil qil va MTT direktori uchun 3 ta muhim tavsiya ber (o'zbek tilida): ${JSON.stringify(attendanceData)}`,
  });
  
  const response = await model;
  return response.text;
};

export const analyzePayments = async (paymentData: any) => {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Quyidagi to'lov ma'lumotlarini tahlil qil va qarzdorlikni kamaytirish bo'yicha 3 ta strategik maslahat ber (o'zbek tilida): ${JSON.stringify(paymentData)}`,
  });
  
  const response = await model;
  return response.text;
};
