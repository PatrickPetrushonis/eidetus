import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';

import { PageSection } from '../components/PageSection';
import { AFFINITIES, getAffinity } from '../data/affinities';
import { QUIZ_NOTE, QUIZ_QUESTIONS, scoreQuiz } from '../data/quiz';
import type { QuizResult } from '../data/quiz';
import { scrollToTop } from '../utils/scrollToTop';

const unanswered = (): (number | null)[] => QUIZ_QUESTIONS.map(() => null);

// The affinity quiz: six questions, then a result of one dominant affinity with a secondary
// influence, or a hybrid of two.
const Quiz = () => {
  const [choices, setChoices] = useState<(number | null)[]>(unanswered);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [missing, setMissing] = useState(false);
  const resultHeading = useRef<HTMLHeadingElement>(null);

  // The result heading takes focus when the result shows.
  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const answers = choices.flatMap((choice) => (choice === null ? [] : [choice]));
    if (answers.length < QUIZ_QUESTIONS.length) {
      setMissing(true);
      return;
    }
    setMissing(false);
    setResult(scoreQuiz(answers));
    scrollToTop();
  };

  const handleRetake = () => {
    setChoices(unanswered());
    setResult(null);
    scrollToTop();
  };

  if (result) {
    const primary = getAffinity(result.primary);
    const secondary = getAffinity(result.secondary);
    return (
      <div className="content content--page">
        <PageSection>
          <div className="card quiz-result">
            <p className="quiz-result__label">{result.hybrid ? 'Your result: a hybrid' : 'Your affinity'}</p>
            <h1 ref={resultHeading} tabIndex={-1}>
              {result.hybrid ? `${primary.name} and ${secondary.name}` : primary.name}
            </h1>
            {result.hybrid ? (
              <>
                <p>
                  <Link to={`/affinities/${primary.slug}`}>{primary.name}</Link>: {primary.result.label}.{' '}
                  {primary.result.text}
                </p>
                <p>
                  <Link to={`/affinities/${secondary.slug}`}>{secondary.name}</Link>:{' '}
                  {secondary.result.label}. {secondary.result.text}
                </p>
                <p>Read both entries: you carry real weight in each.</p>
              </>
            ) : (
              <>
                <p>
                  {primary.result.label}. {primary.result.text}
                </p>
                <p>
                  Secondary influence:{' '}
                  <Link to={`/affinities/${secondary.slug}`}>{secondary.name}</Link>,{' '}
                  {secondary.result.label.toLowerCase()}.
                </p>
                <p>
                  <Link to={`/affinities/${primary.slug}`}>Read about {primary.name}</Link>
                </p>
              </>
            )}
            <table className="quiz-scores">
              <caption>Your scores</caption>
              <thead>
                <tr>
                  <th scope="col">Affinity</th>
                  <th scope="col">Points</th>
                </tr>
              </thead>
              <tbody>
                {AFFINITIES.map((affinity) => (
                  <tr key={affinity.slug}>
                    <th scope="row">{affinity.name}</th>
                    <td>{result.totals[affinity.slug]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="quiz__actions">
              <button className="button button--primary" type="button" onClick={handleRetake}>
                Retake the quiz
              </button>
            </p>
            <p className="quiz-result__note">{QUIZ_NOTE}</p>
          </div>
        </PageSection>
      </div>
    );
  }

  return (
    <div className="content content--page">
      <PageSection>
        <div className="card quiz">
          <h1>Affinity Quiz</h1>
          <p className="page-lead">
            Discover your Psyphernetic affinity by answering six questions based on instinct, not
            overthinking. Every answer scores points toward its own affinity and toward its
            calendar-adjacent neighbors, the same adjacency the Psypher Calendar runs on.
          </p>
          <p className="page-lead">
            How scoring works: each answer gives its affinity 3 points, the affinity one lunar
            month before it 2 points, and the affinity one lunar month after it 1 point. If your
            top two affinities are within 2 points of each other, you are a hybrid of both. A gap of
            3 or more gives one dominant affinity, with the runner-up as your secondary influence.
            Equal totals rank in calendar order.
          </p>
          <p className="page-lead">{QUIZ_NOTE}</p>
        </div>

        <form className="card quiz" onSubmit={handleSubmit} noValidate>
          {QUIZ_QUESTIONS.map((question, questionIndex) => (
            <div className="tile quiz__question" key={question.prompt}>
              <fieldset className="quiz__fieldset">
                <legend className="quiz__prompt">
                  Question {questionIndex + 1}: {question.prompt}
                </legend>
                {question.options.map((option, optionIndex) => (
                  <label className="quiz__option" key={option.text}>
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={choices[questionIndex] === optionIndex}
                      onChange={() =>
                        setChoices(
                          choices.map((choice, index) => (index === questionIndex ? optionIndex : choice)),
                        )
                      }
                    />
                    <span>{option.text}</span>
                  </label>
                ))}
              </fieldset>
            </div>
          ))}
          {missing && (
            <p className="quiz__error" role="alert">
              Answer all six questions to see your result.
            </p>
          )}
          <p className="quiz__actions">
            <button className="button button--primary" type="submit">
              See my affinity
            </button>
          </p>
        </form>
      </PageSection>
    </div>
  );
};

export default Quiz;
