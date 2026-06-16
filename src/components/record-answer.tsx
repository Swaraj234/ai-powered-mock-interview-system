/* eslint-disable @typescript-eslint/no-unused-vars */
import { useAuth } from "@clerk/clerk-react";
import {
  CircleStop,
  Loader,
  Mic,
  RefreshCw,
  Save,
  Video,
  VideoOff,
  WebcamIcon,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import useSpeechToText, { ResultType } from "react-hook-speech-to-text";
import { useParams } from "react-router-dom";
import WebCam from "react-webcam";
import * as faceapi from "face-api.js";
import { TooltipButton } from "./tooltip-button";
import { toast } from "sonner";
import { chatSession } from "@/scripts";
import { SaveModal } from "./save-modal";
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "@/config/firebase.config";

interface RecordAnswerProps {
  question: { question: string; answer: string };
  isWebCam: boolean;
  setIsWebCam: (value: boolean) => void;
}

interface AIResponse {
  ratings: number;
  technical_feedback: string;

  confidence_score: number;
  eye_contact: string;
  attention_level: string;
  speech_speed: string;

  recommendation: string;
}

export const RecordAnswer = ({
  question,
  isWebCam,
  setIsWebCam,
}: RecordAnswerProps) => {
  const {
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false,
  });

  const [userAnswer, setUserAnswer] = useState("");
  const [aiResult, setAiResult] = useState<AIResponse | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const webcamRef = useRef<WebCam>(null);
  const [emotion, setEmotion] = useState<string | null>(null);

  const { userId } = useAuth();
  const { interviewId } = useParams();

  /* ---------------- LOAD FACE MODELS ---------------- */

  const loadModels = async () => {
    await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
    await faceapi.nets.faceExpressionNet.loadFromUri("/models");
  };

  useEffect(() => {
    loadModels();
  }, []);

  /* ---------------- EMOTION DETECTION ---------------- */

  const detectEmotion = async () => {
    try {
      const video = webcamRef.current?.video;
      if (!video) return;

      const detection = await faceapi
        .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (!detection) {
        setEmotion("no-face");
        return;
      }

      const expressions = detection.expressions;

      const dominantEmotion = Object.entries(expressions).reduce((a, b) =>
        a[1] > b[1] ? a : b
      )[0];

      setEmotion(dominantEmotion);
    } catch (error) {
      console.log("Face detection error:", error);
    }
  };

  useEffect(() => {
    if (!isWebCam) return;

    const interval = setInterval(() => {
      detectEmotion();
    }, 2000);

    return () => clearInterval(interval);
  }, [isWebCam]);

  /* ---------------- SPEECH HANDLING ---------------- */

  const recordUserAnswer = async () => {
    if (isRecording) {
      stopSpeechToText();

      if (userAnswer.trim().length < 30) {
        toast.error("Answer too short", {
          description: "Your answer should be at least 30 characters",
        });
        return;
      }

      setIsAiGenerating(true);

      const ai = await generateResult(
        question.question,
        question.answer,
        userAnswer
      );

      setAiResult(ai);
      setOpen(true);
      setIsAiGenerating(false);
    } else {
      startSpeechToText();
    }
  };

  const recordNewAnswer = () => {
    setUserAnswer("");
    setAiResult(null);
    stopSpeechToText();
    startSpeechToText();
  };

  /* ---------------- AI RESPONSE PARSER ---------------- */

  const cleanJsonResponse = (responseText: string) => {
    let cleanText = responseText.trim();
    cleanText = cleanText.replace(/```json|```|`/gi, "");
    return JSON.parse(cleanText);
  };

  /* ---------------- AI GENERATION ---------------- */

  const generateResult = async (
    qst: string,
    qstAns: string,
    userAns: string
  ): Promise<AIResponse> => {

    const prompt = `
Return ONLY valid JSON.

{
 "ratings": number,
 "technical_feedback": string,
 "confidence_score": number,
 "eye_contact": string,
 "attention_level": string,
 "speech_speed": string,
 "recommendation": string
}

Question: "${qst}"
Correct Answer: "${qstAns}"
User Answer: "${userAns}"
Detected Emotion: "${emotion}"

Rules:
- ratings between 1 and 10
- confidence_score between 0 and 100
- eye_contact must be: Good / Moderate / Poor
- attention_level must be: High / Medium / Low
- speech_speed must be: Slow / Normal / Fast
- recommendation must give advice to improve interview performance
`;

    try {
      const aiResult = await chatSession.sendMessage(prompt);
      return cleanJsonResponse(aiResult.response.text());
    } catch (error) {
      console.error(error);

      toast.error("AI Error", {
        description: "Failed to generate feedback",
      });

      return {
        ratings: 0,
        technical_feedback: "Unable to evaluate answer",
        confidence_score: 0,
        eye_contact: "Unknown",
        attention_level: "Unknown",
        speech_speed: "Unknown",
        recommendation: "Unable to generate recommendation",
      };
    }
  };

  /* ---------------- SAVE TO FIRESTORE ---------------- */

  const saveUserAnswer = async () => {
    if (!aiResult) {
      toast.error("Nothing to save");
      return;
    }

    setLoading(true);

    try {
      const q = query(
        collection(db, "userAnswers"),
        where("userId", "==", userId),
        where("question", "==", question.question)
      );

      const snap = await getDocs(q);

      if (!snap.empty) {
        toast.info("Already Answered", {
          description: "You already answered this question",
        });
        return;
      }

      await addDoc(collection(db, "userAnswers"), {
        mockIdRef: interviewId,
        question: question.question,
        correct_ans: question.answer,
        user_ans: userAnswer,

        rating: aiResult.ratings,
        technical_feedback: aiResult.technical_feedback,

        confidence_score: aiResult.confidence_score,
        eye_contact: aiResult.eye_contact,
        attention_level: aiResult.attention_level,
        speech_speed: aiResult.speech_speed,

        recommendation: aiResult.recommendation,

        emotion: emotion,
        userId,
        createdAt: serverTimestamp(),
      });

      toast.success("Saved successfully");

      setOpen(false);
      setUserAnswer("");
      setAiResult(null);
    } catch (error) {
      console.error(error);
      toast.error("Save failed");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- TRANSCRIPT HANDLING ---------------- */

  useEffect(() => {
    if (!results.length) return;

    const combined = results
      .filter((r): r is ResultType => typeof r !== "string")
      .map((r) => r.transcript)
      .join(" ");

    setUserAnswer(combined);
  }, [results]);

  /* ---------------- UI ---------------- */

  return (
    <div className="w-full flex flex-col items-center gap-8 mt-4">
      <SaveModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={saveUserAnswer}
        loading={loading}
      />

      <div className="w-full h-[400px] md:w-96 flex items-center justify-center border bg-gray-50 rounded-md">
        {isWebCam ? (
          <WebCam
            ref={webcamRef}
            onUserMedia={() => setIsWebCam(true)}
            onUserMediaError={() => setIsWebCam(false)}
            className="w-full h-full object-cover rounded-md"
          />
        ) : (
          <WebcamIcon className="w-24 h-24 text-muted-foreground" />
        )}
      </div>

      {emotion && (
        <p className="text-sm text-gray-600">
          <strong className="capitalize">
          </strong>
        </p>
      )}

      <div className="flex justify-center gap-3">
        <TooltipButton
          content={isWebCam ? "Turn Off" : "Turn On"}
          icon={isWebCam ? <VideoOff /> : <Video />}
          onClick={() => setIsWebCam(!isWebCam)}
        />

        <TooltipButton
          content={isRecording ? "Stop Recording" : "Start Recording"}
          icon={isRecording ? <CircleStop /> : <Mic />}
          onClick={recordUserAnswer}
        />

        <TooltipButton
          content="Record Again"
          icon={<RefreshCw />}
          onClick={recordNewAnswer}
        />

        <TooltipButton
          content="Save Result"
          icon={
            isAiGenerating ? <Loader className="animate-spin" /> : <Save />
          }
          onClick={() => setOpen(true)}
          disabled={!aiResult}
        />
      </div>

      <div className="w-full mt-4 p-4 border rounded-md bg-gray-50">
        <h2 className="text-lg font-semibold">Your Answer</h2>

        <p className="text-sm mt-2 text-gray-700">
          {userAnswer || "Start recording to see your answer here"}
        </p>

        {interimResult && (
          <p className="text-sm text-gray-500 mt-2">
            <strong>Listening:</strong> {interimResult}
          </p>
        )}
      </div>
    </div>
  );
};