export const domains = {
  "AI Video": "Generate footage and shape camera motion",
  "AI Image": "Create and refine still images",
  "AI Audio": "Produce voiceovers and clean up dialogue",
  "AI Training & Technical": "Annotate, evaluate, and automate media workflows"
} as const;

export const tools = [
  {name: "Kling AI", description: "Realistic cinematic videos", category: "AI Video", brand: ["klingai.com", "kling"], design: ["orbit", "#8ce2ff", -36, 28, "26%"]},
  {name: "Runway", description: "AI filmmaking and VFX", category: "AI Video", brand: ["runwayml.com", "runway"], design: ["rays", "#c8b3ff", 18, 30, "13%"]},
  {name: "Seedance", description: "Cinematic motion and storytelling", category: "AI Video", brand: ["dreamina.capcut.com", "bytedance"], design: ["waves", "#ffadcb", -21, 38, "33%"]},
  {name: "Google Flow", description: "AI filmmaking", category: "AI Video", brand: ["labs.google", "google"], design: ["facets", "#91b8ff", 21, 36, "24%"]},
  {name: "Higgsfield", description: "Commercials and camera movements", category: "AI Video", brand: ["higgsfield.ai", ""], design: ["grid", "#d5f68b", -14, 65, "14% 30%"]},
  {name: "Adobe Firefly", description: "Professional creative production", category: "AI Video", brand: ["firefly.adobe.com", "adobe"], design: ["rays", "#ffa68f", -18, 54, "25%"]},
  {name: "ChatGPT Images", description: "Image generation and editing", category: "AI Image", brand: ["chatgpt.com", "openai"], design: ["grid", "#9cebd1", 38, 25, "31%"]},
  {name: "Nano Banana", description: "Image editing and visual consistency", category: "AI Image", brand: ["gemini.google.com", "googlegemini"], design: ["orbit", "#fae286", 27, 62, "35% 18%"]},
  {name: "ElevenLabs", description: "Voice-over and dubbing", category: "AI Audio", brand: ["elevenlabs.io", "elevenlabs"], design: ["waves", "#ccd2f0", 3, 55, "14%"]},
  {name: "Adobe Podcast", description: "Speech enhancement", category: "AI Audio", brand: ["podcast.adobe.com", "adobe"], design: ["waves", "#cbabff", 31, 70, "40%"]},
  {name: "CVAT", description: "Video annotation", category: "AI Training & Technical", brand: ["cvat.ai", ""], design: ["orbit", "#ffc46f", -47, 32, "25%"]},
  {name: "Label Studio", description: "Multimodal annotation", category: "AI Training & Technical", brand: ["labelstud.io", ""], design: ["facets", "#f6a8e1", -17, 67, "17% 28%"]},
  {name: "Labelbox", description: "Data labeling", category: "AI Training & Technical", brand: ["labelbox.com", ""], design: ["grid", "#9daeff", 0, 45, "12%"]},
  {name: "Roboflow", description: "Computer vision", category: "AI Training & Technical", brand: ["roboflow.com", "roboflow"], design: ["rays", "#cf99fb", 45, 69, "24% 36%"]},
  {name: "Encord", description: "Video segmentation", category: "AI Training & Technical", brand: ["encord.com", ""], design: ["facets", "#8fefe3", 0, 45, "18%"]},
  {name: "OpenCV", description: "Video analysis", category: "AI Training & Technical", brand: ["opencv.org", "opencv"], design: ["orbit", "#a6ef97", -8, 73, "48%"]},
  {name: "FFmpeg", description: "Multimedia processing", category: "AI Training & Technical", brand: ["ffmpeg.org", "ffmpeg"], design: ["grid", "#a4e195", -42, 36, "7% 24%"]},
  {name: "Hugging Face", description: "AI model experimentation", category: "AI Training & Technical", brand: ["huggingface.co", "huggingface"], design: ["rays", "#ffcf82", 0, 45, "38%"]},
  {name: "ComfyUI", description: "AI workflow development", category: "AI Training & Technical", brand: ["comfy.org", "comfyui"], design: ["facets", "#ffb192", 39, 61, "9%"]},
  {name: "Python", description: "Automation", category: "AI Training & Technical", brand: ["python.org", "python"], design: ["waves", "#93c9ff", -38, 67, "29% 14%"]},
] as const;
