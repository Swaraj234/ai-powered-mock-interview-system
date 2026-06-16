import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { toast } from "sonner";

import { Interview } from "@/types";
import { CustomBreadCrumb } from "./custom-bread-crumb";
import { Headings } from "./headings";
import { Button } from "./ui/button";
import { Loader, Trash2 } from "lucide-react";
import { Separator } from "./ui/separator";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

import { chatSession } from "@/scripts";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/config/firebase.config";

interface FormMockInterviewProps {
  initialData: Interview | null;
}

/* -------------------- FORM SCHEMA -------------------- */

const formSchema = z.object({
  position: z.string().min(1, "Position is required"),
  description: z.string().min(10, "Description is required"),
  experience: z.coerce.number().min(0),
  techStack: z.string().min(1),
});

type FormData = z.infer<typeof formSchema>;

/* -------------------- COMPONENT -------------------- */

export const FormMockInterview = ({ initialData }: FormMockInterviewProps) => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {},
  });

  const { isValid, isSubmitting } = form.formState;
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { userId } = useAuth();

  /* -------------------- SAFE AI RESPONSE PARSER -------------------- */

  const cleanAiResponse = (responseText: string) => {
  if (!responseText || responseText.trim().length === 0) {
    throw new Error("Empty AI response");
  }

  let cleanText = responseText.trim();
  cleanText = cleanText.replace(/```json|```|`/gi, "");

  console.log("RAW GEMINI RESPONSE:", cleanText);

  // ❗ Detect incomplete output
  if (!cleanText.endsWith("]")) {
    throw new Error("Incomplete JSON response from AI");
  }

  const parsed = JSON.parse(cleanText);

  if (!Array.isArray(parsed)) {
    throw new Error("AI response is not an array");
  }

  return parsed;
};


  /* -------------------- AI GENERATION -------------------- */

  const generateAiResponse = async (data: FormData, retry = 1): Promise<any[]> => {
  const prompt = `
Return ONLY a valid JSON array.
No markdown. No explanation.

Generate EXACTLY 5 interview questions.

[
  { "question": "string", "answer": "string" }
]

Job Position: ${data.position}
Job Description: ${data.description}
Experience: ${data.experience}
Tech Stack: ${data.techStack}

Rules:
- Keep answers concise
- Do not cut output
- End response with ]
`;

  try {
    const aiResult = await chatSession.sendMessage(prompt);
    return cleanAiResponse(aiResult.response.text());
  } catch (error) {
    if (retry > 0) {
      console.warn("Retrying Gemini response...");
      return generateAiResponse(data, retry - 1);
    }
    throw error;
  }
};


  /* -------------------- SUBMIT HANDLER -------------------- */

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);

      const aiQuestions = await generateAiResponse(data);

      if (initialData) {
        await updateDoc(doc(db, "interviews", initialData.id), {
          ...data,
          questions: aiQuestions,
          updatedAt: serverTimestamp(),
        });
        toast("Updated!", { description: "Changes saved successfully" });
      } else {
        await addDoc(collection(db, "interviews"), {
          ...data,
          userId,
          questions: aiQuestions,
          createdAt: serverTimestamp(),
        });
        toast("Created!", { description: "Mock interview created" });
      }

      navigate("/generate", { replace: true });
    } catch (error) {
      console.error(error);
      toast.error("AI Error", {
        description: "Failed to generate interview questions. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- PREFILL FORM -------------------- */

  useEffect(() => {
    if (initialData) {
      form.reset({
        position: initialData.position,
        description: initialData.description,
        experience: initialData.experience,
        techStack: initialData.techStack,
      });
    }
  }, [initialData, form]);

  /* -------------------- UI -------------------- */

  return (
    <div className="w-full flex-col space-y-4">
      <CustomBreadCrumb
        breadCrumbPage={initialData ? initialData.position : "Create"}
        breadCrumpItems={[{ label: "Mock Interviews", link: "/generate" }]}
      />

      <div className="mt-4 flex items-center justify-between">
        <Headings
          title={initialData ? initialData.position : "Create a new mock interview"}
          isSubHeading
        />
        {initialData && (
          <Button size="icon" variant="ghost">
            <Trash2 className="text-red-500" />
          </Button>
        )}
      </div>

      <Separator />

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full p-8 rounded-lg flex flex-col gap-6 shadow-md"
        >
          <FormField
            control={form.control}
            name="position"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job Position</FormLabel>
                <FormControl>
                  <Input {...field} disabled={loading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job Description</FormLabel>
                <FormControl>
                  <Textarea {...field} disabled={loading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="experience"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Experience (Years)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={loading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="techStack"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tech Stack</FormLabel>
                <FormControl>
                  <Textarea {...field} disabled={loading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end gap-4">
            <Button type="reset" variant="outline" disabled={loading}>
              Reset
            </Button>
            <Button type="submit" disabled={!isValid || loading}>
              {loading ? <Loader className="animate-spin" /> : "Submit"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};
