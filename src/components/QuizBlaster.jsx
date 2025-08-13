import React, { useState, useEffect } from 'react';
import { Brain, Clock, Trophy, RotateCcw, Zap, Target } from 'lucide-react';

const QuizBlaster = () => {
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameStarted, setGameStarted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const quizCategories = {
    webdev: {
      name: "Web Development",
      color: "linear-gradient(135deg, #06b6d4, #2563eb)",
      icon: <Brain style={{ width: '24px', height: '24px' }} />,
      questions: [
        {
          question: "Which HTML element is used for the largest heading?",
          options: ["<h6>", "<h1>", "<header>", "<title>"],
          correct: 1
        },
        {
          question: "What does CSS stand for?",
          options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
          correct: 2
        },
        {
          question: "Which JavaScript method is used to add an element to the end of an array?",
          options: ["push()", "pop()", "shift()", "unshift()"],
          correct: 0
        },
        {
          question: "What is the default display value for a <div> element?",
          options: ["inline", "block", "inline-block", "flex"],
          correct: 1
        },
        {
          question: "Which HTTP status code indicates a successful request?",
          options: ["404", "500", "200", "302"],
          correct: 2
        },
        {
          question: "What does the 'box-sizing: border-box' property do?",
          options: ["Adds a border to the element", "Includes padding and border in width/height", "Creates a shadow box", "Makes the element transparent"],
          correct: 1
        },
        {
          question: "Which React hook is used for managing component state?",
          options: ["useEffect", "useState", "useContext", "useCallback"],
          correct: 1
        },
        {
          question: "What is the purpose of the 'alt' attribute in an <img> tag?",
          options: ["Alternative image source", "Image alignment", "Image description for accessibility", "Image animation"],
          correct: 2
        }
      ]
    },
    science: {
      name: "Science & Nature",
      color: "linear-gradient(135deg, #10b981, #3b82f6)",
      icon: <Brain style={{ width: '24px', height: '24px' }} />,
      questions: [
        {
          question: "What is the chemical symbol for gold?",
          options: ["Go", "Gd", "Au", "Ag"],
          correct: 2
        },
        {
          question: "How many bones are in an adult human body?",
          options: ["206", "208", "204", "210"],
          correct: 0
        },
        {
          question: "What planet is known as the Red Planet?",
          options: ["Venus", "Jupiter", "Mars", "Saturn"],
          correct: 2
        },
        {
          question: "What gas makes up about 78% of Earth's atmosphere?",
          options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
          correct: 2
        },
        {
          question: "What is the fastest land animal?",
          options: ["Lion", "Cheetah", "Leopard", "Tiger"],
          correct: 1
        }
      ]
    },
    history: {
      name: "World History",
      color: "linear-gradient(135deg, #f59e0b, #ef4444)",
      icon: <Trophy style={{ width: '24px', height: '24px' }} />,
      questions: [
        {
          question: "In which year did World War II end?",
          options: ["1944", "1945", "1946", "1943"],
          correct: 1
        },
        {
          question: "Who was the first person to walk on the moon?",
          options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
          correct: 1
        },
        {
          question: "Which ancient wonder was located in Alexandria?",
          options: ["Colossus of Rhodes", "Hanging Gardens", "Lighthouse", "Statue of Zeus"],
          correct: 2
        },
        {
          question: "The Berlin Wall fell in which year?",
          options: ["1987", "1988", "1989", "1990"],
          correct: 2
        },
        {
          question: "Who painted the ceiling of the Sistine Chapel?",
          options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
          correct: 2
        }
      ]
    },
    geography: {
      name: "Geography",
      color: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
      icon: <Target style={{ width: '24px', height: '24px' }} />,
      questions: [
        {
          question: "What is the capital of Australia?",
          options: ["Sydney", "Melbourne", "Canberra", "Perth"],
          correct: 2
        },
        {
          question: "Which is the longest river in the world?",
          options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
          correct: 1
        },
        {
          question: "How many continents are there?",
          options: ["5", "6", "7", "8"],
          correct: 2
        },
        {
          question: "Which country has the most natural lakes?",
          options: ["Russia", "Canada", "Finland", "Sweden"],
          correct: 1
        },
        {
          question: "Mount Everest is located in which mountain range?",
          options: ["Alps", "Andes", "Rockies", "Himalayas"],
          correct: 3
        }
      ]
    }
  };

  useEffect(() => {
    let timer;
    if (gameStarted && timeLeft > 0 && !showResult) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && !showResult) {
      handleTimeUp();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameStarted, showResult]);

  const startQuiz = (category) => {
    setCurrentQuiz(quizCategories[category]);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setTimeLeft(15);
    setGameStarted(true);
    setStreak(0);
  };

  const handleAnswerSelect = (answerIndex) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answerIndex);
    
    setTimeout(() => {
      const isCorrect = answerIndex === currentQuiz.questions[currentQuestion].correct;
      if (isCorrect) {
        setScore(score + 1);
        setStreak(streak + 1);
        if (streak + 1 > bestStreak) {
          setBestStreak(streak + 1);
        }
      } else {
        setStreak(0);
      }
      
      if (currentQuestion + 1 < currentQuiz.questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setTimeLeft(15);
      } else {
        setShowResult(true);
        setGameStarted(false);
      }
    }, 1500);
  };

  const handleTimeUp = () => {
    setStreak(0);
    if (currentQuestion + 1 < currentQuiz.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setTimeLeft(15);
    } else {
      setShowResult(true);
      setGameStarted(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setGameStarted(false);
    setShowResult(false);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setTimeLeft(15);
    setStreak(0);
  };

  const getScoreMessage = () => {
    const percentage = (score / currentQuiz.questions.length) * 100;
    if (percentage >= 80) return { text: "Outstanding! 🎉", color: "#10b981" };
    if (percentage >= 60) return { text: "Great Job! 👏", color: "#3b82f6" };
    if (percentage >= 40) return { text: "Good Effort! 👍", color: "#f59e0b" };
    return { text: "Keep Practicing! 💪", color: "#f97316" };
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e1b4b, #581c87, #be185d)',
      padding: '20px 10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      width: '100vw',
      boxSizing: 'border-box',
      margin: '0',
      overflow: 'hidden'
    },
    homeContainer: {
      width: '100%',
      margin: '0',
      textAlign: 'center',
      padding: '0 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: {
      fontSize: 'clamp(2.5rem, 8vw, 4rem)',
      fontWeight: 'bold',
      background: 'linear-gradient(to right, #fbbf24, #ec4899)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
      marginBottom: '16px',
      lineHeight: '1.1'
    },
    subtitle: {
      fontSize: 'clamp(1rem, 3vw, 1.25rem)',
      color: '#d1d5db',
      marginBottom: '32px',
      maxWidth: '600px',
      margin: '0 auto 32px auto'
    },
    bestStreakBadge: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '16px',
      marginBottom: '32px',
      display: 'inline-block'
    },
    categoryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '20px',
      width: '100%',
      maxWidth: '1400px',
      margin: '0 auto',
      justifyContent: 'center'
    },
    categoryCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      padding: '32px 24px',
      borderRadius: '24px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      color: 'white',
      width: '100%',
      minHeight: '200px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    },
    categoryIcon: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '16px'
    },
    categoryTitle: {
      fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
      fontWeight: 'bold',
      marginBottom: '8px',
      textAlign: 'center'
    },
    categorySubtitle: {
      color: 'rgba(255, 255, 255, 0.8)',
      marginBottom: '16px'
    },
    startButton: {
      background: 'rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '8px',
      transition: 'all 0.3s ease'
    },
    gameContainer: {
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto'
    },
    gameHeader: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '24px',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    headerTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    categoryBadge: {
      padding: '12px',
      borderRadius: '12px'
    },
    categoryInfo: {
      color: 'white'
    },
    headerRight: {
      textAlign: 'right'
    },
    timer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: 'white',
      marginBottom: '8px'
    },
    timerText: {
      fontSize: '1.5rem',
      fontWeight: 'bold'
    },
    streak: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      color: '#fbbf24',
      fontWeight: '600'
    },
    progressBar: {
      width: '100%',
      background: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '9999px',
      height: '8px',
      marginBottom: '16px',
      overflow: 'hidden'
    },
    progressFill: {
      height: '8px',
      borderRadius: '9999px',
      transition: 'width 0.5s ease'
    },
    headerBottom: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '0.875rem',
      color: '#d1d5db'
    },
    questionCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    questionText: {
      fontSize: 'clamp(1.125rem, 4vw, 1.5rem)',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '32px',
      textAlign: 'center',
      lineHeight: '1.6'
    },
    optionsGrid: {
      display: 'grid',
      gap: '16px'
    },
    option: {
      padding: '16px',
      borderRadius: '12px',
      fontSize: 'clamp(1rem, 3vw, 1.125rem)',
      fontWeight: '600',
      transition: 'all 0.2s ease',
      cursor: 'pointer',
      border: '2px solid',
      display: 'flex',
      alignItems: 'center',
      textAlign: 'left',
      width: '100%'
    },
    optionDefault: {
      background: 'rgba(255, 255, 255, 0.1)',
      color: 'white',
      borderColor: 'rgba(255, 255, 255, 0.2)'
    },
    optionCorrect: {
      background: '#10b981',
      color: 'white',
      borderColor: '#059669',
      boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)'
    },
    optionIncorrect: {
      background: '#ef4444',
      color: 'white',
      borderColor: '#dc2626',
      boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
    },
    optionDisabled: {
      background: '#6b7280',
      color: '#9ca3af',
      borderColor: '#6b7280',
      cursor: 'not-allowed'
    },
    feedbackContainer: {
      marginTop: '24px',
      textAlign: 'center'
    },
    feedback: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 24px',
      borderRadius: '12px',
      fontWeight: '600',
      border: '1px solid'
    },
    feedbackCorrect: {
      background: 'rgba(16, 185, 129, 0.2)',
      color: '#34d399',
      borderColor: 'rgba(16, 185, 129, 0.4)'
    },
    feedbackIncorrect: {
      background: 'rgba(239, 68, 68, 0.2)',
      color: '#f87171',
      borderColor: 'rgba(239, 68, 68, 0.4)'
    },
    resultContainer: {
      maxWidth: '512px',
      margin: '0 auto',
      textAlign: 'center'
    },
    resultCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '24px',
      padding: '32px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    resultTitle: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '16px'
    },
    resultScore: {
      fontSize: '3.75rem',
      fontWeight: 'bold',
      marginBottom: '8px'
    },
    resultMessage: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '24px'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      marginBottom: '32px'
    },
    statCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      padding: '16px'
    },
    statLabel: {
      color: '#d1d5db',
      fontSize: '0.875rem'
    },
    statValue: {
      color: 'white',
      fontSize: '1.25rem',
      fontWeight: 'bold'
    },
    buttonGroup: {
      display: 'flex',
      gap: '16px',
      justifyContent: 'center'
    },
    button: {
      padding: '12px 32px',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    buttonPrimary: {
      background: 'linear-gradient(to right, #8b5cf6, #ec4899)',
      color: 'white'
    },
    buttonSecondary: {
      background: 'rgba(255, 255, 255, 0.2)',
      color: 'white'
    }
  };

  if (!currentQuiz) {
    return (
      <div style={styles.container}>
        <div style={styles.homeContainer}>
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Zap style={{ width: '64px', height: '64px', color: '#fbbf24', marginRight: '16px' }} />
              <h1 style={styles.title}>Quiz Blaster</h1>
            </div>
            <p style={styles.subtitle}>Test your knowledge across different categories!</p>
            {bestStreak > 0 && (
              <div style={styles.bestStreakBadge}>
                <p style={{ color: '#fbbf24', fontWeight: '600', margin: 0 }}>🏆 Best Streak: {bestStreak} questions!</p>
              </div>
            )}
          </div>
          
          <div style={styles.categoryGrid}>
            {Object.entries(quizCategories).map(([key, category]) => (
              <div
                key={key}
                onClick={() => startQuiz(key)}
                style={{
                  ...styles.categoryCard,
                  ':hover': { transform: 'scale(1.05)' }
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 35px 60px -12px rgba(0, 0, 0, 0.7)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5)';
                }}
              >
                <div style={styles.categoryIcon}>
                  {category.icon}
                </div>
                <h3 style={styles.categoryTitle}>{category.name}</h3>
                <p style={styles.categorySubtitle}>{category.questions.length} Questions</p>
                <div style={styles.startButton}>
                  <span>Start Quiz →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const scoreMsg = getScoreMessage();
    return (
      <div style={styles.container}>
        <div style={styles.resultContainer}>
          <div style={styles.resultCard}>
            <Trophy style={{ width: '80px', height: '80px', color: '#fbbf24', margin: '0 auto 24px' }} />
            <h2 style={styles.resultTitle}>Quiz Complete!</h2>
            <div style={{ marginBottom: '24px' }}>
              <div style={{ ...styles.resultScore, color: scoreMsg.color }}>
                {score}/{currentQuiz.questions.length}
              </div>
              <p style={{ ...styles.resultMessage, color: scoreMsg.color }}>{scoreMsg.text}</p>
            </div>
            
            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Accuracy</p>
                <p style={styles.statValue}>
                  {Math.round((score / currentQuiz.questions.length) * 100)}%
                </p>
              </div>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Best Streak</p>
                <p style={styles.statValue}>{bestStreak}</p>
              </div>
            </div>

            <div style={styles.buttonGroup}>
              <button
                onClick={resetQuiz}
                style={{ ...styles.button, ...styles.buttonPrimary }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                <RotateCcw style={{ width: '20px', height: '20px' }} />
                New Quiz
              </button>
              <button
                onClick={() => startQuiz(Object.keys(quizCategories).find(key => quizCategories[key] === currentQuiz))}
                style={{ ...styles.button, ...styles.buttonSecondary }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = currentQuiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;

  return (
    <div style={styles.container}>
      <div style={styles.gameContainer}>
        {/* Header */}
        <div style={styles.gameHeader}>
          <div style={styles.headerTop}>
            <div style={styles.headerLeft}>
              <div style={{ ...styles.categoryBadge, background: currentQuiz.color }}>
                {currentQuiz.icon}
              </div>
              <div style={styles.categoryInfo}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>{currentQuiz.name}</h2>
                <p style={{ color: '#d1d5db', margin: 0 }}>Question {currentQuestion + 1} of {currentQuiz.questions.length}</p>
              </div>
            </div>
            <div style={styles.headerRight}>
              <div style={styles.timer}>
                <Clock style={{ width: '20px', height: '20px' }} />
                <span style={{
                  ...styles.timerText,
                  color: timeLeft <= 5 ? '#f87171' : 'white',
                  animation: timeLeft <= 5 ? 'pulse 1s infinite' : 'none'
                }}>
                  {timeLeft}s
                </span>
              </div>
              {streak > 0 && (
                <div style={styles.streak}>
                  <Zap style={{ width: '16px', height: '16px' }} />
                  <span>{streak} streak!</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Progress Bar */}
          <div style={styles.progressBar}>
            <div 
              style={{
                ...styles.progressFill,
                background: currentQuiz.color,
                width: `${progress}%`
              }}
            ></div>
          </div>
          
          <div style={styles.headerBottom}>
            <span>Score: {score}</span>
            <span>Best Streak: {bestStreak}</span>
          </div>
        </div>

        {/* Question */}
        <div style={styles.questionCard}>
          <h3 style={styles.questionText}>
            {question.question}
          </h3>
          
          <div style={styles.optionsGrid}>
            {question.options.map((option, index) => {
              let optionStyle = { ...styles.option, ...styles.optionDefault };
              
              if (selectedAnswer !== null) {
                if (index === question.correct) {
                  optionStyle = { ...styles.option, ...styles.optionCorrect };
                } else if (index === selectedAnswer && selectedAnswer !== question.correct) {
                  optionStyle = { ...styles.option, ...styles.optionIncorrect };
                } else {
                  optionStyle = { ...styles.option, ...styles.optionDisabled };
                }
              }
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={selectedAnswer !== null}
                  style={optionStyle}
                  onMouseEnter={(e) => {
                    if (selectedAnswer === null) {
                      e.target.style.transform = 'scale(1.02)';
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedAnswer === null) {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    }
                  }}
                >
                  <span style={{ marginRight: '12px', fontWeight: 'bold' }}>{String.fromCharCode(65 + index)}.</span>
                  {option}
                </button>
              );
            })}
          </div>
          
          {selectedAnswer !== null && (
            <div style={styles.feedbackContainer}>
              <div style={{
                ...styles.feedback,
                ...(selectedAnswer === question.correct ? styles.feedbackCorrect : styles.feedbackIncorrect)
              }}>
                {selectedAnswer === question.correct ? '✓ Correct!' : '✗ Wrong Answer'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizBlaster;