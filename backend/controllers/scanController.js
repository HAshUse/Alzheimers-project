import Scan from "../models/Scan.js";
import Groq from "groq-sdk";
import fs from "fs";

export const uploadScan = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // Convert image to base64 data URL
    const imagePath = req.file.path;
    const base64Image = fs.readFileSync(imagePath, { encoding: "base64" });
    const mimeType = req.file.mimetype;
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this brain MRI scan and determine the patient's Alzheimer's disease stage. The stages are 'Non Dementia', 'Very Mild Dementia', 'Mild Dementia', or 'Moderate Dementia'. Also estimate a confidence percentage from 0 to 100. Return ONLY a JSON object with 'stage' and 'confidence' as numbers (e.g. 85.50). Do not use markdown blocks or quotes. Example format: {\"stage\": \"Mild Dementia\", \"confidence\": 92.10}",
            },
            {
              type: "image_url",
              image_url: {
                url: dataUrl,
              },
            },
          ],
        },
      ],
    });

    const aiRes = response.choices[0].message.content.trim();
    let stage, confidence;

    const VALID_STAGES = [
      "Non Dementia",
      "Very Mild Dementia",
      "Mild Dementia",
      "Moderate Dementia",
    ];

    try {
      const parsed = JSON.parse(aiRes);
      stage = parsed.stage;
      confidence = parsed.confidence;

      // If stage is missing or not one of the known stages → Unable to Determine
      if (!stage || !VALID_STAGES.includes(stage)) {
        stage = "Unable to Determine";
        confidence = 0.00;
      } else {
        if (typeof confidence === "string") {
          confidence = parseFloat(confidence.replace("%", ""));
        }
        confidence = isNaN(confidence) ? 0.00 : confidence;
      }
    } catch (e) {
      console.error("Failed to parse LLM response:", aiRes);
      stage = "Unable to Determine";
      confidence = 0.00;
    }

    const scan = await Scan.create({
      userId: req.user.id,
      image: req.file.path,
      stage,
      confidence: confidence.toFixed(2)
    });

    res.json(scan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Scan upload failed" });
  }
};