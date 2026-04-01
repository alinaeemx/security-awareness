"use client"

import { useState, useEffect, useCallback } from "react"
import { useLocale } from "@/lib/locale-context"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { ClipboardCheck, ChevronRight, ChevronLeft, RotateCcw, Trophy, CheckCircle2, XCircle, Sparkles } from "lucide-react"

const QUIZ_SIZE = 7

const toLocaleNumber = (n: number, locale: string) =>
  locale === "ar" ? n.toLocaleString("ar-EG") : String(n)

interface Question {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface AnswerState {
  selectedIndex: number | null
  isSubmitted: boolean
}

export function QuizSection() {
  const { t, locale } = useLocale()
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [randomQuestions, setRandomQuestions] = useState<Question[]>([])
  const [questionIndices, setQuestionIndices] = useState<number[]>([])
  const [answers, setAnswers] = useState<AnswerState[]>([])
  const [showExplanation, setShowExplanation] = useState(false)

  // Update questions when locale changes (preserving same indices)
  useEffect(() => {
    if (quizStarted && questionIndices.length > 0) {
      const updatedQuestions = questionIndices.map(
        (idx) => t.quiz.questions[idx] as Question
      )
      setRandomQuestions(updatedQuestions)
    }
  }, [locale, t.quiz.questions, quizStarted, questionIndices])

  const shuffleAndSelectQuestions = useCallback(() => {
    const allQuestions = t.quiz.questions as readonly Question[]
    const indices = Array.from({ length: allQuestions.length }, (_, i) => i)
    const shuffledIndices = indices.sort(() => Math.random() - 0.5).slice(0, QUIZ_SIZE)
    setQuestionIndices(shuffledIndices)
    return shuffledIndices.map((idx) => allQuestions[idx])
  }, [t.quiz.questions])

  const startQuiz = () => {
    const selected = shuffleAndSelectQuestions()
    setRandomQuestions(selected)
    setAnswers(selected.map(() => ({ selectedIndex: null, isSubmitted: false })))
    setQuizStarted(true)
    setQuizCompleted(false)
    setCurrentQuestionIndex(0)
    setShowExplanation(false)
  }

  const restartQuiz = () => {
    setQuizStarted(false)
    setQuizCompleted(false)
    setCurrentQuestionIndex(0)
    setRandomQuestions([])
    setQuestionIndices([])
    setAnswers([])
    setShowExplanation(false)
  }

  const selectAnswer = (optionIndex: number) => {
    if (answers[currentQuestionIndex].isSubmitted) return
    
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = {
      selectedIndex: optionIndex,
      isSubmitted: false,
    }
    setAnswers(newAnswers)
  }

  const submitAnswer = () => {
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = {
      ...newAnswers[currentQuestionIndex],
      isSubmitted: true,
    }
    setAnswers(newAnswers)
    setShowExplanation(true)
  }

  const nextQuestion = () => {
    setShowExplanation(false)
    if (currentQuestionIndex < randomQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setQuizCompleted(true)
    }
  }

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setShowExplanation(answers[currentQuestionIndex - 1]?.isSubmitted || false)
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      if (answer.selectedIndex === randomQuestions[index]?.correctIndex) {
        return score + 1
      }
      return score
    }, 0)
  }

  const getScoreMessage = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 85) return t.quiz.scoreMessage.excellent
    if (percentage >= 70) return t.quiz.scoreMessage.good
    if (percentage >= 50) return t.quiz.scoreMessage.average
    return t.quiz.scoreMessage.poor
  }

  const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 85) return "text-green-600"
    if (percentage >= 70) return "text-blue-600"
    if (percentage >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  const currentQuestion = randomQuestions[currentQuestionIndex]
  const currentAnswer = answers[currentQuestionIndex]
  const progress = quizStarted ? ((currentQuestionIndex + 1) / randomQuestions.length) * 100 : 0

  return (
    <section id="quiz" className="bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <ClipboardCheck className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.quiz.title}
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
            {t.quiz.subtitle}
          </p>
        </div>

        {/* Quiz Content */}
        {!quizStarted && !quizCompleted && (
          <Card className="mx-auto max-w-xl">
            <CardContent className="flex flex-col items-center gap-6 py-12">
              <div className="rounded-full bg-primary/10 p-6">
                <Sparkles className="h-12 w-12 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-muted-foreground">
                  {locale === "ar"
                    ? `سيتم اختيار ${toLocaleNumber(QUIZ_SIZE, locale)} أسئلة عشوائية من مجموعة الأسئلة لاختبار معرفتك.`
                    : `${toLocaleNumber(QUIZ_SIZE, locale)} random questions will be selected from the question pool to test your knowledge.`
                  }
                </p>
              </div>
              <Button size="lg" onClick={startQuiz} className="gap-2">
                {t.quiz.startButton}
                {locale === "ar" ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </CardContent>
          </Card>
        )}

        {quizStarted && !quizCompleted && currentQuestion && (
          <Card>
            <CardHeader>
              <div className="mb-4 space-y-2">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>
                    {t.quiz.questionOf
                      .replace("{current}", toLocaleNumber(currentQuestionIndex + 1, locale))
                      .replace("{total}", toLocaleNumber(randomQuestions.length, locale))}
                  </span>
                  <span>{toLocaleNumber(Math.round(progress), locale)}%</span>
                </div>
                <div className={cn(locale === "ar" && "scale-x-[-1]")}>
                  <Progress value={progress} className="h-2" />
                </div>
              </div>
              <CardTitle className="text-xl leading-relaxed">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = currentAnswer?.selectedIndex === index
                const isCorrect = index === currentQuestion.correctIndex
                const isSubmitted = currentAnswer?.isSubmitted

                let buttonClass = "w-full justify-start text-start h-auto py-4 px-4"
                
                if (isSubmitted) {
                  if (isCorrect) {
                    buttonClass += " bg-green-100 border-green-500 text-green-800 hover:bg-green-100"
                  } else if (isSelected && !isCorrect) {
                    buttonClass += " bg-red-100 border-red-500 text-red-800 hover:bg-red-100"
                  }
                } else if (isSelected) {
                  buttonClass += " border-primary bg-primary/5"
                }

                return (
                  <Button
                    key={index}
                    variant="outline"
                    className={cn(buttonClass)}
                    onClick={() => selectAnswer(index)}
                    disabled={isSubmitted}
                  >
                    <span className="flex items-center gap-3">
                      <span className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-medium",
                        isSubmitted && isCorrect && "bg-green-500 border-green-500 text-white",
                        isSubmitted && isSelected && !isCorrect && "bg-red-500 border-red-500 text-white",
                        !isSubmitted && isSelected && "bg-primary border-primary text-primary-foreground"
                      )}>
                        {isSubmitted && isCorrect && <CheckCircle2 className="h-4 w-4" />}
                        {isSubmitted && isSelected && !isCorrect && <XCircle className="h-4 w-4" />}
                        {(!isSubmitted || (!isCorrect && !isSelected)) && (
                          locale === "ar"
                            ? ["أ", "ب", "ج", "د"][index]
                            : String.fromCharCode(65 + index)
                        )}
                      </span>
                      <span>{option}</span>
                    </span>
                  </Button>
                )
              })}

              {/* Explanation */}
              {showExplanation && currentAnswer?.isSubmitted && (
                <div className={cn(
                  "mt-4 rounded-lg p-4",
                  currentAnswer.selectedIndex === currentQuestion.correctIndex
                    ? "bg-green-50 border border-green-200"
                    : "bg-amber-50 border border-amber-200"
                )}>
                  <p className={cn(
                    "font-semibold mb-1",
                    currentAnswer.selectedIndex === currentQuestion.correctIndex
                      ? "text-green-700"
                      : "text-amber-700"
                  )}>
                    {currentAnswer.selectedIndex === currentQuestion.correctIndex
                      ? t.quiz.correctAnswer
                      : t.quiz.wrongAnswer}
                  </p>
                  {currentAnswer.selectedIndex !== currentQuestion.correctIndex && (
                    <p className="text-sm text-amber-700 mb-2">
                      {t.quiz.theCorrectAnswer} <strong>{currentQuestion.options[currentQuestion.correctIndex]}</strong>
                    </p>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between gap-3">
              <Button
                variant="outline"
                onClick={previousQuestion}
                disabled={currentQuestionIndex === 0}
                className="gap-1"
              >
                {locale === "ar" ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                {t.quiz.previousButton}
              </Button>
              <div className="flex gap-2">
                {!currentAnswer?.isSubmitted && (
                  <Button
                    onClick={submitAnswer}
                    disabled={currentAnswer?.selectedIndex === null}
                  >
                    {t.quiz.submitButton}
                  </Button>
                )}
                {currentAnswer?.isSubmitted && (
                  <Button onClick={nextQuestion} className="gap-1">
                    {currentQuestionIndex < randomQuestions.length - 1
                      ? t.quiz.nextButton
                      : t.quiz.submitButton}
                    {locale === "ar" ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            </CardFooter>
          </Card>
        )}

        {quizCompleted && (
          <Card className="mx-auto max-w-xl">
            <CardContent className="flex flex-col items-center gap-6 py-12">
              <div className="rounded-full bg-primary/10 p-6">
                <Trophy className="h-12 w-12 text-primary" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">{t.quiz.score}</h3>
                <p className={cn("text-5xl font-bold", getScoreColor(calculateScore(), randomQuestions.length))}>
                  {toLocaleNumber(calculateScore(), locale)} / {toLocaleNumber(randomQuestions.length, locale)}
                </p>
                <p className="text-muted-foreground mt-4 max-w-sm">
                  {getScoreMessage(calculateScore(), randomQuestions.length)}
                </p>
              </div>
              <Button size="lg" onClick={restartQuiz} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                {t.quiz.restartButton}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
