import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const conversations = [
  {
    situation: "Boarding the Alaska Cruise",
    question: "Excuse me, where can I find my cabin?",
    answer: "Your cabin is on deck 5, room 502. Let me guide you.",
  },
  {
    situation: "Ordering Dinner on the Cruise",
    question: "Could I see the dinner menu, please?",
    answer: "Of course, here is the menu. Today’s special is grilled salmon.",
  },
  {
    situation: "Exploring Seattle",
    question: "How can I get to Pike Place Market from here?",
    answer: "You can walk about 10 minutes north, it’s very close.",
  },
  {
    situation: "At a Coffee Shop in Seattle",
    question: "I’d like a tall latte, please.",
    answer: "Sure! Would you like it hot or iced?",
  },
];

export default function App() {
  const [step, setStep] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const current = conversations[step];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 flex flex-col items-center justify-center p-6">
      <Card className="w-full max-w-xl p-6 shadow-xl rounded-2xl">
        <h1 className="text-2xl font-bold text-center mb-4">
          English Conversation Practice
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Theme: Alaska Cruise & Seattle Trip
        </p>

        <CardContent className="space-y-4">
          <h2 className="text-lg font-semibold">Situation:</h2>
          <p className="text-blue-800">{current.situation}</p>

          <h2 className="text-lg font-semibold">Your Line:</h2>
          <p className="text-green-700">{current.question}</p>

          {showAnswer && (
            <div>
              <h2 className="text-lg font-semibold">Response:</h2>
              <p className="text-gray-700">{current.answer}</p>
            </div>
          )}

          <div className="flex gap-4 justify-center mt-6">
            {!showAnswer ? (
              <Button onClick={() => setShowAnswer(true)}>Show Answer</Button>
            ) : (
              <Button
                onClick={() => {
                  setShowAnswer(false);
                  setStep((prev) => (prev + 1) % conversations.length);
                }}
              >
                Next Situation
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
