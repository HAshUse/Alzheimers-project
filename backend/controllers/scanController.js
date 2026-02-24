import Scan from "../models/Scan.js";

export const uploadScan = async (req, res) => {
  try {
    const stages = [
      "Non Dementia",
      "Very Mild Dementia",
      "Mild Dementia",
      "Moderate Dementia"
    ];

    const stage = stages[Math.floor(Math.random() * stages.length)];
    const confidence = (Math.random() * 20 + 80).toFixed(2);

    const scan = await Scan.create({
      userId: req.user.id,
      image: req.file.path,
      stage,
      confidence
    });

    res.json(scan);
  } catch (error) {
    res.status(500).json({ message: "Scan upload failed" });
  }
};